---
name: tecdoc-duckdb
description: Write and debug SQL against a local DuckDB database built from TecDoc TAF data packages (tables t200, t203, t204, t207, t209, t210, t211, t231, t232, t400, t410, brands, reference tables t012/t020/t030/t050/t100/t110/t120/t320, plus company tables go_references, go_brands, ktype_countcar). Use this skill whenever the user mentions TecDoc, TAF, DLNr, KType, OE or OEM numbers, article numbers, GTIN/EAN lookups, vehicle-to-parts fitment, cross-references between auto-parts suppliers, vehicles-on-the-road counts, tecdoc.duckdb, the *_input_files folders, or the Talend jobs that produce Part-Ktype.txt and the other output_files CSVs — and also for any parts query, supplier comparison, catalogue coverage report, or monthly reload. Consult it before writing SQL against these tables, because column meanings, join keys and the filters that decide correctness (lnk_target_type 2 and 16, lang_no, delete_flag, ref_norm, criteria 20 and 21) are not guessable from the schema.
---

# TecDoc local database

TecDoc is the automotive aftermarket's parts catalogue, published by TecAlliance.
It says which parts exist, who makes them, what OE numbers they replace, and which
vehicles they fit. Subscribers receive the full data as monthly file packages;
this skill covers a DuckDB database built from those files. It answers what the
TecDoc REST API answers, plus analytical questions the API cannot answer at all,
and it replaces a set of Talend ETL jobs that produced the same outputs as CSVs.

## Read this first: the five ideas that explain everything

**1. Every supplier table is keyed by `(brand_no, art_no)`.**
`brand_no` (DLNr in TecDoc's own documentation) identifies the *parts supplier* —
Bosch, PSH, Hella. `art_no` is that supplier's own part number. Together they are
the primary key of the aftermarket world, and every join between supplier tables
uses both. Joining on `art_no` alone is a bug: suppliers reuse part numbers.

**2. `brand_no` and `man_no` are different things.**
`brand_no` = parts supplier (aftermarket). `man_no` = vehicle manufacturer
(BMW, Toyota), used in `t203` to say whose number a reference is and in `t110`
for who makes a model series. Confusing them returns nothing.

**3. Human-readable strings live in separate text pools.**
Supplier tables store numbers. `term_no → t030.term` covers articles, product
types and criteria. Vehicles and manufacturers use a different pool:
`c_term_no → t012.term`. Both need a language filter — see the warning below.

**4. Vehicles are KTypes, and there are two target types in play.**
`t400.lnk_target_no` is the vehicle, but only meaningful together with
`lnk_target_type`: **2 = passenger car, 16 = commercial vehicle**. Most analysis
wants `= 2`; the company's own pipeline uses `IN (2, 16)`. Omitting the filter
mixes engines and axles into car results. Ask which the user wants rather than
assuming.

**5. Fitment year ranges are criteria, not vehicle data.**
The build-date range for a specific fitment lives in `t410` under
`crit_no = 20` (from) and `21` (to), with `9999` as a catch-all — not in `t120`.
`t120.mod_y_from`/`mod_y_to` are the *vehicle's* production years, a different
thing.

## Language numbers: verify, never assume

`lang_no = 4` has been observed returning English product names, and the
company's Talend jobs use `SprachNr = 043` for manufacturer display names. These
may be different languages, or the same text in different pools. Always check
before hardcoding:

```sql
SELECT lang_no, iso_code FROM t020 ORDER BY lang_no;
SELECT term FROM t030 WHERE lang_no = 4 LIMIT 5;
```

Hebrew, if present, appears as `he` or legacy `iw`. Supplier free text lives in
tables 035 and 206, usually English and German only.

## Table index

Column definitions, with byte positions in the source files, are in
`references/tables.md`. Read it before writing SQL against an unfamiliar table.

| Table | Rows | What it holds |
|---|---|---|
| `brands` | 1,378 | supplier number → name, city, data release |
| `t200` | 9.8 M | one row per article |
| `t203` | 206 M | OE and cross-reference numbers |
| `t204` | 237 K | supersessions: old part → replacement |
| `t207` | 3.5 M | trade numbers |
| `t209` | 6.3 M | GTIN / EAN barcodes |
| `t210` | 40 M | article attributes (criteria) |
| `t211` | 10 M | article → generic article (product type) |
| `t231` / `t232` | 16 M / 15 M | image metadata, image → article |
| `t400` | 359 M | article → vehicle fitment |
| `t410` | 286 M | conditions on a fitment, incl. year range |
| `t012` / `t030` | — | text pools (`c_term_no` / `term_no`) |
| `t020` | — | language numbers |
| `t050` / `t051` / `t052` | — | criterion names, key tables, key values |
| `t100` / `t110` / `t120` | — | manufacturers, model series, KTypes |
| `t320` | — | generic articles (product types) |

Company-specific tables (`go_references`, `go_brands`, `ktype_countcar`,
`article_genart`) are described in `references/company-pipeline.md`.

## Join map

```
brands ──brand_no──┐
                   │
t200 ──(brand_no, art_no)──┬── t203  (+ man_no → t100)
                           ├── t204, t207, t209, t210, t232
                           ├── t211 ── gen_art_no ── t320 ── term_no ── t030
                           └── t400 ── lnk_target_no ── t120   [type 2 / 16]
                                 └ t410 (same key + seq_no, crit_no)
t120 ── k_mod_no ── t110 ── man_no ── t100
t120/t110/t100 ── c_term_no ── t012
t210/t410 ── crit_no ── t050 ── term_no ── t030
                 └ type 'K' → t052 by (tab_no, key) ── term_no ── t030
```

## Gotchas that cause wrong answers

**OE numbers have no canonical format.** The same number appears as
`1 120 905 005` and `1120905005`. Compare on a normalised value. A precomputed
`t203.ref_norm` column (`regexp_replace(upper(ref_no),'[^A-Z0-9]','','g')`) is
the right approach — check whether it exists before using it, and create it once
rather than normalising 206 M rows per query. Note the company's Talend jobs
strip only `-`, space, `/` and `.`, which is slightly narrower.

**`delete_flag = 1` means withdrawn.** Filter it out of user-facing results.

**One input maps to many rows.** An OE number matches several articles; an
article carries several GTINs and thousands of fitments. Aggregate deliberately.

**Not every supplier ships every table.** 1,378 brands have `t200`, ~1,347 have
`t209`, ~1,319 have `t207`. Use `LEFT JOIN` for optional tables.

**Duplicate supplier entries exist.** The same company can appear under two
`brand_no` values (27 and 441 are both S.I.D.A.T.). Check before counting
suppliers.

**`brands.name` holds legal names, not trade names.** PSH is
`POS SERVICE HOLLAND BV`; searching for "PSH" returns nothing. When a name
search fails, find the supplier through its parts:
`SELECT DISTINCT brand_no FROM t200 WHERE art_no ILIKE '<pattern>%'`.

**Some suppliers encode the OE number in their article number.** PSH builds
`445.505.120.000`, `.004`, `.280` from OE `445.505.120`. When an exact OE match
fails, a prefix match on `art_no` may be the right lookup.

**Volume.** `t400` and `t410` are hundreds of millions of rows. Filter on
`brand_no` or `lnk_target_no` early; never put `regexp_replace` on a large column
inside a join condition.

## Known values

| Thing | Value |
|---|---|
| PSH (POS SERVICE HOLLAND BV) | brand_no 28 |
| WAI Europe b.v. | brand_no 4627 |
| S.I.D.A.T. (duplicated) | brand_no 27 and 441 |
| Passenger car linkage | `lnk_target_type = 2` |
| Commercial vehicle linkage | `lnk_target_type = 16` |
| Fitment year from / to | `t410.crit_no` 20 / 21 (9999 = catch-all) |
| Israeli fleet in `ktype_countcar` | ~4.32 M vehicles over 5,337 KTypes |

## Writing queries

`references/queries.md` is a cookbook: article lookup, bulk OE → GTIN, cross
reference with confidence scoring, recursive supersessions, coverage, gap
analysis, fitment conditions, criteria resolution. Start from the closest entry.

What makes answers useful here, learned from real use:

- **Rank and cap, don't dump.** The previous ETL returned everything and the
  analyst couldn't work with it. Scoring results and returning the top few per
  part was the change that made the output usable.
- **Show confidence.** When a result is inferred rather than stated by TecDoc,
  say so in a column so the user can filter on it.
- **Keep unmatched inputs visible.** `LEFT JOIN` from the user's input list;
  knowing what was *not* found is part of the answer.
- **Create the helper views once** (`v_article`, `v_vehicle`, `v_term`,
  `v_cterm`); they hide the text joins.

## Cross-referencing: the hard problem

"Which other suppliers make the equivalent of this part?" has no direct answer.
The method is to bridge through shared OE numbers. It produces false positives,
because `t203` also contains internal codes and competitor numbers. Three signals
separate real matches from noise:

1. **Shared OE count.** Real equivalents share several numbers; coincidences
   share one. Require `>= 2`.
2. **Vehicle overlap.** Two parts fitting disjoint sets of cars are not the same
   part, however similar the numbers. Strongest signal.
3. **Product type agreement.** `t211.gen_art_no` must match.

Weaker but useful: bridge numbers under 7 characters are usually internal codes,
and a reference whose `man_no` is a real vehicle maker (`t100.pc = 1`) is better
evidence than one pointing at another supplier.

## The company pipeline

This database replaces a chain of Talend jobs. If the user mentions Talend,
`Part-Ktype.txt`, `400_DLNR_ALL_REF.csv`, `check_new_items`, GAL-OR files, or
vehicles-on-the-road counts, read `references/company-pipeline.md`. It documents
each job, its SQL equivalent, the company Excel inputs and their quirks.

Division of labour worth preserving: **Talend keeps file movement** (SFTP
download, unzip, sort into folders, fetch photos); **DuckDB takes the
transformations**. Files in, queries out.

## Loading and refreshing

`references/loading.md` covers the TAF format, the monthly refresh and the
operational traps. Key facts: every package is a **full snapshot**, so a reload
replaces a supplier's rows rather than merging; records are fixed-width and may
be truncated when trailing fields are blank; DuckDB allows **one writer**, so an
open DBeaver connection blocks any load.

# The company pipeline: Talend jobs, Excel inputs, SQL equivalents

The database replaces a chain of Talend ETL jobs that read the TAF files
directly and wrote CSVs into `M:\TECDOC_DATA\output_files\`. This file documents
what each job did, what replaces it, and the company-specific inputs that are
not part of TecDoc at all.

## The orchestration chain

`parts_KType_full_proccess` runs 14 sub-jobs in sequence, each dying on child
error:

```
D_TAF_AND_R_TAF_FTP              download + unzip the monthly delivery   KEEP
PART_TXT_CONVERT                 fixed-width parsing                      replaced by loader
Create_Cross_Reference_203_one_file                                       → SQL
Add_barcode_to_OEM_209                                                    → SQL
OEM_bacodes_update_only          incremental update                       obsolete
Create_Crit_Value_210__Copy1                                              → SQL
wraper_bulb                      bulb-specific extract                    → SQL
wraper_oils                      oil-specific extract                     → SQL
ItemAppList_400_GO_REF_PC_CV_                                             → SQL
ItemAppList_410_GO_REF_PC_CV__b                                           → SQL
merge_ItemAppList_ktype_years_one_file_GO                                 → SQL
add_delete_manual_ItemKtypes_a                                            → SQL + manual table
check_if_ref_numbers_exists_200                                           → SQL
get_photo_FTP_UARCHIVE_WRAPER    image download                           KEEP
```

Two jobs stay as file transfers; one is already done by the loader; the rest
become views that are always current, with no chain to re-run.

A separate job, `Check_new_items_VIO`, computes vehicles-on-the-road per item.

## Company inputs (not TecDoc)

These Excel files hold decisions TecDoc cannot know. Load them into DuckDB with
the `excel` extension.

```sql
INSTALL excel; LOAD excel;
```

Always pass `all_varchar=true`: these sheets mix text and numbers in a column and
DuckDB's type sniffer fails on them (`Could not convert string ... to DOUBLE`).
`.xls` (Excel 2003 binary) is **not readable** — it must be re-saved as `.xlsx`
or CSV first; the error is `No xl/workbook.xml found in xlsx file`.

### GAL-OR references.xlsx — internal catalogue mapping

The most valuable file. Maps the company's own part numbers to supplier
articles. Headers have changed over time; the current ones are Hebrew:

| Column | Meaning |
|---|---|
| `מק_ט` | company part number (older jobs call it `GO_ref`) |
| `TECDOC_REF` | the supplier's article number (`Supp__Ref`) |
| `TECDOC_SUP` | the supplier number (`DLNR`) |

```sql
CREATE OR REPLACE TABLE go_references AS
SELECT CAST("מק_ט" AS VARCHAR)        AS go_ref,
       CAST(TECDOC_REF AS VARCHAR)    AS supp_ref,
       TRY_CAST(TECDOC_SUP AS BIGINT) AS brand_no
FROM read_xlsx('M:\TECDOC_DATA\GAL-OR Input Files\GAL-OR references.xlsx',
                all_varchar=true)
WHERE TECDOC_REF IS NOT NULL;
```

Hebrew column names need double quotes. `TRY_CAST` to BIGINT strips the leading
zeros in DLNR values like `0274`, which is required: the loader stores
`brand_no` without them.

Measured health check (36,933 rows): **4.9% dead references** — articles the
supplier no longer publishes, with no supersession recorded. 242 of those were
formatting mismatches, fixable by normalised matching. The rest concentrated in
a few suppliers (COMLINE 330, SmartParts 271, HELLA 269), all of which are still
delivering current data — so the parts were genuinely withdrawn.

### GAL-OR Brands.xlsx — selected suppliers

| Column | Meaning |
|---|---|
| `DLNR` | supplier number |
| `Brand`, `HerNr` | **stale copies** of `brands.name` / `t100` — do not load |
| `Selected`, `PRIORITY NR` | business decisions — load these |
| `PartsPool_Select` | pool selection flag |

```sql
CREATE OR REPLACE TABLE go_brands AS
SELECT TRY_CAST(DLNR AS BIGINT)       AS brand_no,
       CAST(Selected AS VARCHAR)      AS selected,
       CAST("PRIORITY NR" AS VARCHAR) AS priority_nr
FROM read_xlsx('M:\TECDOC_DATA\GAL-OR Input Files\GAL-OR Brands.xlsx',
                all_varchar=true)
WHERE DLNR IS NOT NULL;
```

**General rule for every company sheet: load the keys and the decisions, join
everything else live.** Supplier names, manufacturer names and brand names in
these files were copied from TecDoc at some past date and drift.

### Manufacturers_crossref_file_selected.xls — cross-reference filter

`HerNr`, `DLNr`, `supp_name`, `Select_crossref_Supplier`, `Priority_Supp_Nr`,
`PartsPool_brands_X`. The cross-reference job keeps only rows with
`Select_crossref_Supplier = '1'`. Load `HerNr`, `Select_crossref_Supplier`,
`Priority_Supp_Nr` only. This file is `.xls` and must be converted first.

### KTYPE_COUNTCAR.xlsx — vehicles on the road in Israel

Two columns, `KTYPE` and `COUNT`. The KType is prefixed and zero-padded:
`PC000017671` means passenger-car KType 17671.

```sql
CREATE OR REPLACE TABLE ktype_countcar AS
SELECT TRY_CAST(regexp_extract(CAST(KTYPE AS VARCHAR), '(\d+)$', 1) AS BIGINT) AS ktype,
       TRY_CAST("COUNT" AS BIGINT) AS countcar
FROM read_xlsx('M:\TECDOC_DATA\GAL-OR Input Files\KTYPE_COUNTCAR.xlsx',
                all_varchar=true)
WHERE KTYPE IS NOT NULL;
```

`COUNT` is a SQL keyword and needs quoting. Measured: 5,337 KTypes, ~4.32 M
vehicles, 97% of which resolve against `t120` — consistent with Israel's private
car fleet, so the file is complete rather than a sample.

**This file is hand-maintained.** No job regenerates it, so its age bounds the
accuracy of every vehicles-on-the-road number. Rebuilding it from the Ministry
of Transport registry would require matching registry model codes to KTypes.

### Other inputs

- `PART.xlsx` — the company's parts master.
- `ArticleGenArt.csv` — article → product category (`GenArtNo`, `Cat`,
  `sub_Cat`), produced by an earlier job.
- `קובץ לטעינה בפריוריטי ידני.xlsx` — manual KType additions and deletions,
  corrections where TecDoc is wrong for the Israeli market.

## Job-by-job SQL

### Create_Cross_Reference_203_one_file → `203_DLNR_ALL_XREF.csv`

Reads all 203 files; joins `t100` on HerNr and `t012` for its name filtered to
`SprachNr = 043`; joins the selected-manufacturers sheet; joins GAL-OR
references on `(Supp__Ref = ArtNr, DLNR = DLNr)` and GAL-OR Brands on DLNR;
normalises RefNr by stripping `-`, space, `/`, `.`; keeps only rows where both
`Priority_Supp_Nr` and `GO_ref` are present.

```sql
CREATE OR REPLACE MACRO go_norm(s) AS
    replace(replace(replace(replace(upper(COALESCE(s,'')),'-',''),' ',''),'/',''),'.','');

CREATE OR REPLACE VIEW v_xref_203 AS
SELECT r.art_no AS "ArtNr", r.brand_no AS "DLNr",
       gb.brand_no AS "Brand", r.man_no AS "Xref_HerNr",
       nm.term AS "Ref_sup_name", gr.go_ref AS "GO_ref",
       go_norm(r.ref_no) AS "RefNr", gm.priority_supp_nr AS "Priority_Supp_Nr"
FROM t203 r
LEFT JOIN t100 m  ON m.man_no = r.man_no
LEFT JOIN t012 nm ON nm.c_term_no = m.c_term_no AND nm.lang_no = 43
LEFT JOIN go_manufacturers gm ON gm.man_no = r.man_no AND gm.select_crossref = '1'
LEFT JOIN go_references gr ON gr.supp_ref = r.art_no AND gr.brand_no = r.brand_no
LEFT JOIN go_brands gb ON gb.brand_no = r.brand_no
WHERE r.delete_flag = 0
  AND gm.priority_supp_nr IS NOT NULL AND gr.go_ref IS NOT NULL;
```

### ItemAppList_400_GO_REF_PC_CV_ → `400_DLNR_ALL_REF.csv`

Keeps `VknZielArt IN (2, 16)`, joins GAL-OR references, requires a non-empty
`GO_ref`, deduplicates.

```sql
CREATE OR REPLACE VIEW v_applist_400 AS
SELECT DISTINCT gr.go_ref AS "GO_ref", l.art_no AS "ArtNr", l.brand_no AS "DLNr",
       l.gen_art_no AS "GenArtNr", l.lnk_target_type AS "VknZielArt",
       l.lnk_target_no AS "VknZielNr", l.seq_no AS "LfdNr"
FROM t400 l
JOIN go_references gr ON gr.supp_ref = l.art_no AND gr.brand_no = l.brand_no
WHERE l.lnk_target_type IN (2, 16) AND l.delete_flag = 0
  AND gr.go_ref IS NOT NULL AND gr.go_ref <> '';
```

### merge_ItemAppList_ktype_years_one_file_GO → `Part-Ktype.txt`

Merges the 400 app list with 410 criteria `0020`, `0021`, `9999`, joins
`PART.xlsx`, deduplicates. The year range on each fitment comes from those
criteria.

```sql
CREATE OR REPLACE VIEW v_part_ktype AS
WITH years AS (
    SELECT brand_no, art_no, lnk_target_type, lnk_target_no, seq_no,
           max(CASE WHEN crit_no = 20   THEN crit_val END) AS year_from,
           max(CASE WHEN crit_no = 21   THEN crit_val END) AS year_to,
           max(CASE WHEN crit_no = 9999 THEN crit_val END) AS crit_9999
    FROM t410
    WHERE crit_no IN (20, 21, 9999) AND lnk_target_type IN (2, 16) AND delete_flag = 0
    GROUP BY 1,2,3,4,5
)
SELECT DISTINCT a."GO_ref", a."ArtNr", a."DLNr", a."GenArtNr",
       a."VknZielArt", a."VknZielNr", y.year_from, y.year_to, y.crit_9999
FROM v_applist_400 a
LEFT JOIN years y ON y.brand_no = a."DLNr" AND y.art_no = a."ArtNr"
                 AND y.lnk_target_type = a."VknZielArt"
                 AND y.lnk_target_no = a."VknZielNr" AND y.seq_no = a."LfdNr";
```

Adding make, model and engine from `v_vehicle` gives the analyst far more than
the original file, which carried bare KType numbers.

### add_delete_manual_ItemKtypes_a

Applies the manual Excel of additions and deletions to `Part-Ktype.txt`. Inspect
`go_manual_ktypes` for its real column names before writing the SQL; it is
hand-maintained and the schema is not fixed.

### Check_new_items_VIO → `check_new_items.xlsx`

Vehicles on the road per item. Logic:

```
400_DLNR_ALL_REF.csv (GO_ref, Ktype, ArtNo, DLNR, from_year, to_year)
  LEFT JOIN KTYPE_COUNTCAR on Ktype                → countcar
  GROUP BY GO_ref, ArtNo, DLNR: sum(countcar), min(from_year)
  LEFT JOIN ArticleGenArt on (ArtNo, BrandNo)      → GenArtNo, Cat, sub_Cat  [first match]
  LEFT JOIN GAL-OR Brands on DLNR                  → Brand
```

Passenger cars only, which is why the documented output excludes trucks.

```sql
SELECT i.art_no, i.brand_no, b.name AS supplier,
       count(DISTINCT l.lnk_target_no) AS ktypes,
       count(DISTINCT c.ktype)         AS ktypes_with_count,
       sum(c.countcar)                 AS vehicles_in_israel
FROM my_items i
LEFT JOIN t400 l ON l.brand_no = i.brand_no AND l.art_no = i.art_no
                AND l.lnk_target_type = 2 AND l.delete_flag = 0
LEFT JOIN ktype_countcar c ON c.ktype = l.lnk_target_no
LEFT JOIN brands b ON b.brand_no = i.brand_no
GROUP BY 1,2,3
ORDER BY vehicles_in_israel DESC NULLS LAST;
```

Report `ktypes` alongside `ktypes_with_count`: the gap shows how much of a
part's fitment has no vehicle count behind it, which is the honest caveat on
every total.

Broken down by car make — more useful for purchasing than a single number:

```sql
SELECT i.art_no, v.make AS car_brand,
       count(DISTINCT l.lnk_target_no) AS ktypes, sum(c.countcar) AS vehicles
FROM my_items i
JOIN t400 l ON l.brand_no = i.brand_no AND l.art_no = i.art_no
           AND l.lnk_target_type = 2 AND l.delete_flag = 0
LEFT JOIN v_vehicle v ON v.ktype = l.lnk_target_no
LEFT JOIN ktype_countcar c ON c.ktype = l.lnk_target_no
GROUP BY 1,2 HAVING vehicles > 0
ORDER BY i.art_no, vehicles DESC;
```

## Reading a user's input file

Input lists arrive as text or Excel exports and rarely parse on the first try.

```sql
-- inspect first
SELECT * FROM read_csv('C:\path\items.txt', header=false, all_varchar=true) LIMIT 5;
```

If only `column0` comes back, the delimiter guess was wrong. A
whitespace-agnostic parse avoids the question:

```sql
CREATE OR REPLACE TABLE my_items AS
SELECT trim(regexp_extract(column0, '^(\S+)', 1))                  AS art_no,
       TRY_CAST(regexp_extract(column0, '(\d+)\s*$', 1) AS BIGINT) AS brand_no
FROM read_csv('C:\path\items.txt', header=true, all_varchar=true,
              columns={'column0':'VARCHAR'})
WHERE column0 IS NOT NULL AND trim(column0) <> '';
```

Then always confirm the inputs exist before reporting on them:

```sql
SELECT i.*, CASE WHEN a.art_no IS NULL THEN 'NOT FOUND' ELSE 'ok' END AS status
FROM my_items i
LEFT JOIN t200 a ON a.brand_no = i.brand_no AND a.art_no = i.art_no;
```

## Maintenance queries worth offering

Catalogue entries pointing at parts that no longer exist, with the replacement
where TecDoc records one:

```sql
SELECT g.go_ref, g.supp_ref, g.brand_no, s.supers_no AS replacement
FROM go_references g
LEFT JOIN t200 a ON a.brand_no = g.brand_no AND a.art_no = g.supp_ref
LEFT JOIN t204 s ON s.brand_no = g.brand_no AND s.art_no = g.supp_ref
WHERE a.art_no IS NULL;
```

When no supersession exists, find candidates through shared OE numbers — same
supplier and a high shared count is almost certainly the replacement:

```sql
WITH dead AS (
    SELECT g.go_ref, g.supp_ref, g.brand_no
    FROM go_references g
    LEFT JOIN t200 a ON a.brand_no = g.brand_no AND a.art_no = g.supp_ref
    WHERE a.art_no IS NULL
),
their_oes AS (
    SELECT d.go_ref, d.brand_no, r.ref_norm
    FROM dead d JOIN t203 r ON r.brand_no = d.brand_no AND r.art_no = d.supp_ref
)
SELECT o.go_ref, r.brand_no, b.name, r.art_no AS suggested_replacement,
       count(DISTINCT r.ref_norm) AS shared_oes
FROM their_oes o
JOIN t203 r   ON r.ref_norm = o.ref_norm
JOIN t200 a   ON a.brand_no = r.brand_no AND a.art_no = r.art_no
JOIN brands b ON b.brand_no = r.brand_no
GROUP BY 1,2,3,4 HAVING shared_oes >= 2
ORDER BY o.go_ref, shared_oes DESC;
```

Supplier freshness, which distinguishes "the part was withdrawn" from "this
supplier stopped being delivered":

```sql
SELECT brand_no, name, data_release, version_date
FROM brands ORDER BY version_date LIMIT 50;
```

# Where the data comes from, and how to reload it

## The source: TAF files

TecAlliance delivers TecDoc data as TAF (TecDoc Ascii Format) packages over SFTP.
Each file is one table for one data supplier, named `<table>.<brand>` — `203.4627`
is table 203 for supplier 4627. Reference data comes separately, one file per
table with no brand: `120.dat`, `320.dat`.

Records are **fixed-width with no separators**. Fields are found by counting
characters, and short values are padded with spaces. Every supplier record begins
with the same 29 characters: article number (22), brand number (4), table number
(3). Byte positions for every column are in `tables.md`.

Two parsing rules matter:

- A record may be **truncated** when the remaining fields are all blank, so lines
  can arrive shorter than the documented length. Right-pad before slicing, or
  trailing columns come out wrong.
- Encoding is usually UTF-8, sometimes with a BOM, occasionally UTF-16. Sniff the
  first bytes rather than assuming.

## Every delivery is a full snapshot

TecAlliance discontinued delta deliveries. Each package contains a supplier's
complete data at that release, confirmed by the `Full` flag in the package header
(table 001). Consequences:

- Reloading means **replace that supplier's rows**, never merge or upsert.
- Old releases can be discarded once loaded.
- The SFTP keeps only recent releases, so historical versions must be archived
  locally if anyone wants them.

`data_release` is formatted `YYWW` (`2634` = week 34 of 2026). Reference data
version uses a different format, `MMYY`.

## Typical on-site layout

A common arrangement, and the one this database was built from:

```
M:\TECDOC_DATA\
├── DataPackage_download\
│   ├── D_TAF\              downloaded .7z archives (supplier data)
│   ├── R_TAF\              downloaded archive (reference data)
│   ├── TEMP\               everything unzipped
│   └── Move_Tecdoc_DATA.bat
├── 200_input_files\        200.0001 … 200.9999
├── 203_input_files\
├── 400_input_files\        (and 204, 205, 207, 209, 210, 211, 231, 232, 410)
└── REFERENCE_DATA_520\     120.dat, 320.dat, 030.dat, …
```

A batch job unzips everything into TEMP and moves the listed tables into
`*_input_files` folders. **Tables not on that list stay behind in TEMP** — which
is where tables 040 (supplier names and addresses) and 001 (release headers)
live. That is the only reason to look at TEMP: the `brands` table is built from
it. Tables like 212 (country-specific article status) also remain there and may
be worth extracting.

The `.7z` archives are just the original downloads; nothing needs them unless a
table was never extracted.

## Reloading

The loader slices fixed-width records by byte position and writes them into
DuckDB. The fast path lets DuckDB read each file as a single text column and slice
with `substr()` in C++, parallel across files — roughly 2 M rows/second, so a full
load of the main tables takes minutes, not hours.

Measured on real data: ~591 M rows (t200, t209, t211, t203, t400) in about 8
minutes, producing a 4.2 GB database. Adding t410, t210, t231, t232, t204, t205,
t207 brings it to roughly 950 M rows and 8 GB.

Practical points when reloading:

- **DuckDB allows one writer.** Disconnect DBeaver, or any other client, first.
  The error is `Cannot open file ... being used by another process`.
- **Skip empty files.** A zero-byte file makes DuckDB's CSV sniffer infer type
  NULL and abort the whole read. Filter the file list by size before loading.
- Use `strict_mode=false` and `null_padding=true` on `read_csv`, since article
  numbers can contain quotes and commas.
- Keep the `.duckdb` file on a local disk, not a network share — DuckDB does
  random I/O.
- After loading `t203`, recreate `ref_norm`; after loading `t400`, recreate
  `art_ktypes`. Both are derived and do not survive a table replace.

Excel inputs need the `excel` extension (`INSTALL excel; LOAD excel;`) and
`all_varchar=true`, because these sheets mix text and numbers in one column.
`.xls` (Excel 2003 binary) cannot be read at all and must be re-saved as `.xlsx`
or CSV first.

For a production refresh, load into a new database file and swap it atomically
when it completes. That gives zero downtime for any service reading it, and an
instant rollback if a delivery is bad.

## What to load, in priority order

1. **Reference tables** (020, 030, 012, 050, 051, 052, 100, 110, 120, 320) — under
   a minute, ~180 MB, and without them every result is bare numbers.
2. **200, 211, 203, 209** — the catalogue and its identifiers.
3. **400** — vehicle fitment, the largest single win.
4. **410, 210** — the tables that make answers *correct* rather than merely
   present (fitment conditions and attributes).
5. **204, 207, 205, 232, 231** — supersessions, trade numbers, kits, images.

## Verifying a load

Row counts should be stable month to month, within a few percent. Sudden drops
usually mean a parsing problem or a supplier that stopped delivering, and the
`brands.version_date` column distinguishes the two.

Spot-check one article end to end against the TecDoc web catalogue or the REST
API before trusting a fresh load. Discrepancies are almost always a language
filter, a country code, or a missing `lnk_target_type = 2`.

# Query cookbook

Working patterns for the TecDoc DuckDB database. Start from the closest one
rather than writing joins from scratch — the filters here are correct and the
common mistakes (missing `lnk_target_type = 2`, unnormalised OE numbers, joining
on `art_no` alone) are already avoided.

Values to change are marked `<<<`.

## Contents

1. [Setup: helper views](#1-setup-helper-views)
2. [Article lookup](#2-article-lookup)
3. [OE number → articles](#3-oe-number--articles)
4. [Bulk input: a list of numbers](#4-bulk-input-a-list-of-numbers)
5. [GTIN lookup](#5-gtin-lookup)
6. [Parts that fit a vehicle](#6-parts-that-fit-a-vehicle)
7. [Vehicles a part fits](#7-vehicles-a-part-fits)
8. [Fitment conditions](#8-fitment-conditions)
9. [Cross-reference with confidence](#9-cross-reference-with-confidence)
10. [Supersession chains](#10-supersession-chains)
11. [Coverage and gap analysis](#11-coverage-and-gap-analysis)
12. [Article attributes](#12-article-attributes)
13. [Data quality and freshness](#13-data-quality-and-freshness)
14. [Vehicles on the road per part](#14-vehicles-on-the-road-per-part)

For the company's own outputs (Part-Ktype, cross-reference CSVs, check_new_items)
and the Excel inputs they need, see `company-pipeline.md`.

---

## 1. Setup: helper views

Run once per database. Everything below assumes these exist.

```sql
CREATE OR REPLACE VIEW v_term AS SELECT term_no, lang_no, term FROM t030;

CREATE OR REPLACE VIEW v_cterm AS
SELECT c_term_no, lang_no, any_value(term) AS term FROM t012 GROUP BY 1,2;

CREATE OR REPLACE VIEW v_article AS
SELECT a.brand_no, b.name AS supplier, a.art_no,
       g.gen_art_no, gt.term AS product_group
FROM t200 a
LEFT JOIN brands b  ON b.brand_no = a.brand_no
LEFT JOIN t211 g    ON g.brand_no = a.brand_no AND g.art_no = a.art_no
LEFT JOIN t320 ga   ON ga.gen_art_no = g.gen_art_no
LEFT JOIN v_term gt ON gt.term_no = ga.term_no AND gt.lang_no = 4;

CREATE OR REPLACE VIEW v_vehicle AS
SELECT v.k_typ_no AS ktype, m.man_code AS make, mo.term AS model,
       vt.term AS type_name, v.mod_y_from, v.mod_y_to, v.kw, v.hp, v.ccm_tech
FROM t120 v
JOIN t110 s ON s.k_mod_no = v.k_mod_no
JOIN t100 m ON m.man_no   = s.man_no
LEFT JOIN v_cterm mo ON mo.c_term_no = s.c_term_no AND mo.lang_no = 4
LEFT JOIN v_cterm vt ON vt.c_term_no = v.c_term_no AND vt.lang_no = 4;
```

Normalised OE column, if it does not exist yet:

```sql
ALTER TABLE t203 ADD COLUMN ref_norm VARCHAR;
UPDATE t203 SET ref_norm = regexp_replace(upper(ref_no), '[^A-Z0-9]', '', 'g');
```

Vehicle-set helper, needed by the cross-reference query:

```sql
CREATE OR REPLACE TABLE art_ktypes AS
SELECT brand_no, art_no, list(DISTINCT lnk_target_no) AS ktypes,
       count(DISTINCT lnk_target_no) AS n_ktypes
FROM t400 WHERE lnk_target_type = 2 GROUP BY 1,2;
```

## 2. Article lookup

```sql
SELECT * FROM v_article
WHERE brand_no = 28 AND art_no = '445.505.120.000';       -- <<<
```

Finding a supplier when the name search fails — search by part number pattern:

```sql
SELECT DISTINCT a.brand_no, b.name
FROM t200 a JOIN brands b ON b.brand_no = a.brand_no
WHERE a.art_no ILIKE '445.505.120%';                      -- <<<
```

## 3. OE number → articles

Every supplier that references one OE number:

```sql
SELECT b.name AS supplier, r.brand_no, r.art_no, a.product_group, g.gtin
FROM t203 r
JOIN brands b ON b.brand_no = r.brand_no
LEFT JOIN v_article a ON a.brand_no = r.brand_no AND a.art_no = r.art_no
LEFT JOIN t209 g      ON g.brand_no = r.brand_no AND g.art_no = r.art_no
WHERE r.ref_norm = '445505120'                            -- <<< normalised
ORDER BY b.name;
```

Genuine OE references only (excludes competitor cross-references):

```sql
SELECT b.name AS supplier, m.man_code AS oem, r.art_no
FROM t203 r
JOIN brands b ON b.brand_no = r.brand_no
JOIN t100 m   ON m.man_no   = r.man_no
WHERE r.ref_norm = '8K0131703A'                           -- <<<
  AND (m.pc = 1 OR m.cv = 1);
```

If this returns nothing, drop the `pc`/`cv` filter and inspect the values —
the flags vary by dataset.

## 4. Bulk input: a list of numbers

Load once, join once. Never loop over inputs.

```sql
CREATE OR REPLACE TABLE inputs AS
SELECT trim(col0) AS input,
       regexp_replace(upper(trim(col0)), '[^A-Z0-9]', '', 'g') AS key
FROM read_csv('C:\path\numbers.txt', header=false,        -- <<<
              columns={'col0':'VARCHAR'});
```

`LEFT JOIN` from `inputs` keeps unmatched numbers visible:

```sql
SELECT i.input, b.name AS supplier, r.art_no, g.gtin
FROM inputs i
LEFT JOIN t203 r  ON r.ref_norm = i.key
LEFT JOIN brands b ON b.brand_no = r.brand_no
LEFT JOIN t209 g   ON g.brand_no = r.brand_no AND g.art_no = r.art_no
ORDER BY i.input;
```

One row per input:

```sql
SELECT i.input,
       count(DISTINCT r.art_no) AS articles,
       string_agg(DISTINCT g.gtin, ', ') AS gtins
FROM inputs i
LEFT JOIN t203 r ON r.ref_norm = i.key AND r.brand_no = 28   -- <<<
LEFT JOIN t209 g ON g.brand_no = r.brand_no AND g.art_no = r.art_no
GROUP BY 1 ORDER BY 1;
```

Export:

```sql
COPY (<query>) TO 'C:\path\results.csv' (HEADER, DELIMITER ';');
```

## 5. GTIN lookup

Some suppliers build their article numbers from the OE number plus a suffix
(PSH does: OE `445.505.120` → articles `445.505.120.000`, `.004`, `.280`). When
an exact OE match fails, try a prefix match on the article number:

```sql
SELECT i.input, a.art_no, g.gtin
FROM inputs i
JOIN t200 a
  ON a.brand_no = 28                                        -- <<<
 AND starts_with(regexp_replace(upper(a.art_no), '[^A-Z0-9]', '', 'g'), i.key)
LEFT JOIN t209 g ON g.brand_no = a.brand_no AND g.art_no = a.art_no
ORDER BY i.input, a.art_no;
```

## 6. Parts that fit a vehicle

```sql
SELECT a.supplier, a.art_no, a.product_group
FROM t400 l
JOIN v_article a ON a.brand_no = l.brand_no AND a.art_no = l.art_no
WHERE l.lnk_target_type = 2 AND l.lnk_target_no = 12345      -- <<< ktype
ORDER BY a.product_group, a.supplier;
```

Narrowed to one product type — find `gen_art_no` first:

```sql
SELECT ga.gen_art_no, t.term
FROM t320 ga JOIN v_term t ON t.term_no = ga.term_no AND t.lang_no = 4
WHERE t.term ILIKE '%alternator%';                           -- <<<
```

Finding the KType from make and model:

```sql
SELECT ktype, make, model, type_name, mod_y_from, mod_y_to, kw, hp
FROM v_vehicle
WHERE make = 'BMW' AND model ILIKE '%3 Series%'              -- <<<
ORDER BY mod_y_from;
```

## 7. Vehicles a part fits

```sql
SELECT DISTINCT v.make, v.model, v.type_name, v.mod_y_from, v.mod_y_to
FROM t400 l
JOIN v_vehicle v ON v.ktype = l.lnk_target_no
WHERE l.brand_no = 28 AND l.art_no = '445.505.120.000'       -- <<<
  AND l.lnk_target_type = 2
ORDER BY v.make, v.model;
```

## 8. Fitment conditions

`t400` alone overstates compatibility. `t410` carries the restrictions.

```sql
SELECT v.make, v.model, v.type_name,
       string_agg(ct.term || ' = ' || k.crit_val, ' | ') AS conditions
FROM t410 k
JOIN v_vehicle v ON v.ktype = k.lnk_target_no
LEFT JOIN t050 cr   ON cr.crit_no = k.crit_no
LEFT JOIN v_term ct ON ct.term_no = cr.term_no AND ct.lang_no = 4
WHERE k.brand_no = 28 AND k.art_no = '445.505.120.000'       -- <<<
  AND k.lnk_target_type = 2
GROUP BY 1,2,3;
```

## 9. Cross-reference with confidence

Finds competing parts by shared OE numbers, then scores them. Requires
`art_ktypes` from section 1.

```sql
WITH seed AS (
    SELECT brand_no, art_no FROM t200 WHERE brand_no = 28    -- <<< our brand
),
seed_oe AS (
    SELECT s.brand_no, s.art_no, r.ref_norm
    FROM seed s JOIN t203 r ON r.brand_no = s.brand_no AND r.art_no = s.art_no
),
cand AS (
    SELECT so.brand_no AS our_brand, so.art_no AS our_art,
           r.brand_no  AS their_brand, r.art_no AS their_art,
           count(DISTINCT r.ref_norm) AS shared_oes
    FROM seed_oe so
    JOIN t203 r ON r.ref_norm = so.ref_norm
    WHERE r.brand_no <> so.brand_no
    GROUP BY 1,2,3,4
)
SELECT b.name AS competitor, c.*,
       len(list_intersect(ka.ktypes, kb.ktypes)) AS shared_vehicles,
       CASE WHEN len(list_intersect(ka.ktypes, kb.ktypes)) = 0 THEN 'low'
            WHEN c.shared_oes >= 2
              OR len(list_intersect(ka.ktypes, kb.ktypes)) * 2
                 >= least(ka.n_ktypes, kb.n_ktypes) THEN 'high'
            ELSE 'medium' END AS confidence
FROM cand c
JOIN brands b ON b.brand_no = c.their_brand
LEFT JOIN art_ktypes ka ON ka.brand_no = c.our_brand   AND ka.art_no = c.our_art
LEFT JOIN art_ktypes kb ON kb.brand_no = c.their_brand AND kb.art_no = c.their_art
WHERE c.shared_oes >= 2
ORDER BY c.our_art, shared_vehicles DESC;
```

**Why the scoring matters.** `t203` mixes genuine OE numbers with internal codes
and competitor references. Bridging on a single short code produces confident
nonsense: two different alternators can share one five-digit number. Requiring
two shared references, or real vehicle overlap, removes nearly all of it. A
result with `shared_vehicles = 0` is wrong even when the numbers look right.

Also useful: filter out bridge numbers under 7 characters, and prefer references
whose `man_no` is a real vehicle maker (`t100.pc = 1`).

## 10. Supersession chains

`t204` gives one hop; recursion follows the chain to the current part.

```sql
WITH RECURSIVE chain(brand_no, start_art, art_no, depth) AS (
    SELECT brand_no, art_no, supers_no, 1 FROM t204 WHERE brand_no = 28   -- <<<
    UNION ALL
    SELECT c.brand_no, c.start_art, s.supers_no, c.depth + 1
    FROM chain c JOIN t204 s ON s.brand_no = c.brand_no AND s.art_no = c.art_no
    WHERE c.depth < 10
)
SELECT start_art AS original, art_no AS current_part, max(depth) AS hops
FROM chain GROUP BY 1,2 ORDER BY hops DESC;
```

The depth limit guards against cycles in the data.

## 11. Coverage and gap analysis

What exists for one vehicle, and from whom:

```sql
SELECT a.product_group, count(DISTINCT a.brand_no) AS suppliers, count(*) AS articles
FROM t400 l
JOIN v_article a ON a.brand_no = l.brand_no AND a.art_no = l.art_no
WHERE l.lnk_target_type = 2 AND l.lnk_target_no = 12345      -- <<<
GROUP BY 1 ORDER BY articles DESC;
```

Where competitors sell a product type for a vehicle and we do not:

```sql
WITH ours AS (
    SELECT DISTINCT l.lnk_target_no AS ktype, g.gen_art_no
    FROM t400 l JOIN t211 g ON g.brand_no = l.brand_no AND g.art_no = l.art_no
    WHERE l.brand_no = 28 AND l.lnk_target_type = 2          -- <<<
),
market AS (
    SELECT l.lnk_target_no AS ktype, g.gen_art_no,
           count(DISTINCT l.brand_no) AS competing_suppliers
    FROM t400 l JOIN t211 g ON g.brand_no = l.brand_no AND g.art_no = l.art_no
    WHERE l.lnk_target_type = 2 AND l.brand_no <> 28         -- <<<
    GROUP BY 1,2
)
SELECT v.make, v.model, v.type_name, gt.term AS product_group, m.competing_suppliers
FROM market m
LEFT JOIN ours o ON o.ktype = m.ktype AND o.gen_art_no = m.gen_art_no
JOIN v_vehicle v ON v.ktype = m.ktype
LEFT JOIN t320 ga   ON ga.gen_art_no = m.gen_art_no
LEFT JOIN v_term gt ON gt.term_no = ga.term_no AND gt.lang_no = 4
WHERE o.ktype IS NULL AND m.competing_suppliers >= 5
ORDER BY m.competing_suppliers DESC LIMIT 200;
```

## 12. Article attributes

Values of type `K` are keys, not labels, and need `t052`:

```sql
SELECT ct.term AS criterion,
       COALESCE(kt.term, c.crit_val) AS value
FROM t210 c
JOIN t050 cr        ON cr.crit_no = c.crit_no
LEFT JOIN v_term ct ON ct.term_no = cr.term_no AND ct.lang_no = 4
LEFT JOIN t052 k    ON cr.type = 'K' AND k.key_tab_no = cr.tab_no
                   AND k.key = c.crit_val
LEFT JOIN v_term kt ON kt.term_no = k.term_no AND kt.lang_no = 4
WHERE c.brand_no = 28 AND c.art_no = '445.505.120.000'       -- <<<
ORDER BY c.sort_no;
```

## 13. Data quality and freshness

Suppliers whose data has stopped arriving:

```sql
SELECT brand_no, name, data_release, version_date
FROM brands ORDER BY version_date LIMIT 100;
```

The same barcode claimed by several suppliers — usually a data error, sometimes
a rebadged part:

```sql
SELECT g.gtin, count(DISTINCT g.brand_no) AS suppliers,
       string_agg(DISTINCT b.name, ', ') AS who
FROM t209 g JOIN brands b ON b.brand_no = g.brand_no
WHERE g.gtin <> ''
GROUP BY 1 HAVING suppliers > 1 ORDER BY suppliers DESC LIMIT 100;
```

Row counts, to sanity-check a load:

```sql
SELECT 't200' t, count(*) FROM t200
UNION ALL SELECT 't203', count(*) FROM t203
UNION ALL SELECT 't400', count(*) FROM t400;
```

## Performance notes

- Filter on `brand_no` or `lnk_target_no` as early as possible; these are the
  columns DuckDB can skip row groups on.
- Never put `regexp_replace` on a 200 M-row column inside a join condition —
  precompute `ref_norm` instead.
- `list_intersect` over `art_ktypes` beats re-joining `t400` for overlap checks.
- Add `LIMIT` while developing a query; some of these join hundreds of millions
  of rows and it is easy to ask for a result set nobody can read.

## 14. Vehicles on the road per part

Needs `ktype_countcar` (see `company-pipeline.md`) and an input list in
`my_items`.

```sql
SELECT i.art_no, i.brand_no, b.name AS supplier,
       count(DISTINCT l.lnk_target_no) AS ktypes,
       count(DISTINCT c.ktype)         AS ktypes_with_count,
       sum(c.countcar)                 AS vehicles_in_israel
FROM my_items i
LEFT JOIN t400 l ON l.brand_no = i.brand_no AND l.art_no = i.art_no
                AND l.lnk_target_type = 2 AND l.delete_flag = 0
LEFT JOIN ktype_countcar c ON c.ktype = l.lnk_target_no
LEFT JOIN brands b ON b.brand_no = i.brand_no
GROUP BY 1,2,3
ORDER BY vehicles_in_israel DESC NULLS LAST;
```

Always return `ktypes_with_count` beside the total: it shows how much of the
fitment has a vehicle count behind it, so an understated total is visible rather
than silent.

By car make, which is more actionable than one number:

```sql
SELECT i.art_no, v.make AS car_brand,
       count(DISTINCT l.lnk_target_no) AS ktypes, sum(c.countcar) AS vehicles
FROM my_items i
JOIN t400 l ON l.brand_no = i.brand_no AND l.art_no = i.art_no
           AND l.lnk_target_type = 2 AND l.delete_flag = 0
LEFT JOIN v_vehicle v ON v.ktype = l.lnk_target_no
LEFT JOIN ktype_countcar c ON c.ktype = l.lnk_target_no
GROUP BY 1,2 HAVING vehicles > 0
ORDER BY i.art_no, vehicles DESC;
```

# Table and column reference

Every column below exists in the DuckDB database with the name given here. The
`pos`/`len` columns are the byte offsets in the original fixed-width TAF file,
kept because they are the authority when something looks mis-parsed and because
they document exactly what the loader did.

Types: `N` loaded as BIGINT (leading zeros stripped), `C` loaded as VARCHAR.
Every supplier table begins with the same 29 characters: `art_no` (22),
`brand_no` (4), table number (3, discarded at load).

## Contents

- [Supplier tables](#supplier-tables): t200, t203, t204, t207, t209, t210, t211, t231, t232, t400, t410
- [Reference tables](#reference-tables): t012, t020, t030, t050, t051, t052, t100, t110, t120, t320
- [Derived tables](#derived-tables): brands, art_ktypes
- [Code values](#code-values)

---

## Supplier tables

### t200 — Articles (record length 53)

One row per article per supplier. The spine of the catalogue.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Supplier's article number |
| brand_no | 22 | 4 | N | Supplier (DLNr) |
| term_no | 29 | 9 | N | → `t030.term_no` for the article description. Often empty. |
| self_serv | 38 | 1 | N | Packed for self-service display |
| mat_cert | 39 | 1 | N | Material certification available |
| remanufact | 40 | 1 | N | 1 = remanufactured / exchange part |
| accessory | 41 | 1 | N | 1 = accessory rather than a spare part |
| batch_size1 | 42 | 5 | N | Minimum order quantity |
| batch_size2 | 47 | 5 | N | Secondary packing quantity |
| delete_flag | 52 | 1 | N | 1 = withdrawn |

### t203 — Reference / OE numbers (record length 71)

Numbers this article replaces or is compared with. Contains genuine OE numbers,
competitor numbers and internal codes — see `man_no` to tell them apart. Largest
table after the linkage tables.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Supplier's article number |
| brand_no | 22 | 4 | N | Supplier |
| man_no | 29 | 6 | N | Whose number this is → `t100.man_no` |
| country_code | 35 | 3 | C | Restricts the reference to a country; blank = all |
| ref_no | 38 | 22 | C | The reference number itself, formatted as the supplier wrote it |
| exclude | 60 | 1 | N | 1 = country code is an exclusion rather than inclusion |
| sort_no | 61 | 5 | N | Display order under this article |
| additive | 66 | 1 | N | Part of a multi-number block |
| reference_info | 67 | 3 | C | Reference type code |
| delete_flag | 70 | 1 | N | 1 = withdrawn |
| **ref_norm** | — | — | C | *Added by us*: `regexp_replace(upper(ref_no),'[^A-Z0-9]','','g')`. Use this for all matching. |

### t204 — Supersessions (record length 61)

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | The old article |
| brand_no | 22 | 4 | N | Supplier |
| country_code | 29 | 3 | C | Country restriction |
| supers_no | 32 | 22 | C | The replacing article number (same supplier) |
| exclude | 54 | 1 | N | Country exclusion flag |
| sort_no | 55 | 5 | N | Order |
| delete_flag | 60 | 1 | N | 1 = withdrawn |

Chains occur (A → B → C); follow them with `WITH RECURSIVE`.

### t207 — Trade numbers (record length 75)

Short commercial codes, an alternative search key.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Article |
| brand_no | 22 | 4 | N | Supplier |
| country_code | 29 | 3 | C | Country restriction |
| trade_no | 32 | 35 | C | The trade number |
| exclude | 67 | 1 | N | Exclusion flag |
| first_page | 68 | 1 | N | Shown first in catalogues |
| sort_no | 69 | 5 | N | Order |
| delete_flag | 74 | 1 | N | 1 = withdrawn |

### t209 — GTIN / EAN (record length 48)

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Article |
| brand_no | 22 | 4 | N | Supplier |
| country_code | 29 | 3 | C | Country-specific barcode; blank = general |
| gtin | 32 | 14 | C | Barcode. **Keep as text** — leading zeros are significant |
| exclude | 46 | 1 | N | Exclusion flag |
| delete_flag | 47 | 1 | N | 1 = withdrawn |

An article can legitimately have several GTINs (pack sizes, country variants).

### t210 — Article criteria (record length 67)

The attributes a buyer chooses by: voltage, diameter, side, amperage.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Article |
| brand_no | 22 | 4 | N | Supplier |
| country_code | 34 | 3 | C | Country restriction |
| sort_no | 37 | 3 | N | Display order |
| crit_no | 40 | 4 | N | Which criterion → `t050.crit_no` |
| crit_val | 44 | 20 | C | The value. For key-table criteria this is a key into `t052` |
| first_page | 64 | 1 | N | Shown in the short list |
| exclude | 65 | 1 | N | Exclusion flag |
| delete_flag | 66 | 1 | N | 1 = withdrawn |

### t211 — Article → generic article (record length 35)

Says *what the part is*. Essential for grouping and for validating cross-references.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Article |
| brand_no | 22 | 4 | N | Supplier |
| gen_art_no | 29 | 5 | N | Product type → `t320.gen_art_no` |
| delete_flag | 34 | 1 | N | 1 = withdrawn |

An article can have more than one generic article.

### t231 — Graphics / documents (record length 400)

Metadata only. The image files themselves are delivered separately and are mostly
absent from a standard package.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| brand_no | 22 | 4 | N | Supplier |
| doc_no | 29 | 9 | N | Document number, referenced by `t232` |
| lang_no | 38 | 3 | N | Language |
| doc_name | 41 | 30 | C | File name |
| doc_content_type | 71 | 3 | N | Content type code |
| doc_term_norm | 74 | 3 | N | Normalised description |
| width | 77 | 4 | N | Pixels |
| height | 81 | 4 | N | Pixels |
| colors | 85 | 3 | N | Colour depth |
| doc_type | 88 | 2 | N | Document type |

### t232 — Graphics → article (record length 47)

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Article |
| brand_no | 22 | 4 | N | Supplier |
| sort_no | 29 | 2 | N | Image order for the article |
| country_code | 31 | 3 | C | Country restriction |
| exclude | 34 | 1 | N | Exclusion flag |
| doc_no | 35 | 9 | N | → `t231.doc_no` |
| doc_type | 44 | 2 | N | Document type |
| delete_flag | 46 | 1 | N | 1 = withdrawn |

### t400 — Article linkage (record length 56)

Which vehicles a part fits. The largest table.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Article |
| brand_no | 22 | 4 | N | Supplier |
| gen_art_no | 29 | 5 | N | Product type for this linkage |
| lnk_target_type | 34 | 3 | N | **2 = passenger car.** Other values are CVs, engines, axles |
| lnk_target_no | 37 | 9 | N | The KType when type = 2 → `t120.k_typ_no` |
| seq_no | 46 | 9 | N | Internal sequence, joins to `t410` |
| delete_flag | 55 | 1 | N | 1 = withdrawn |

Always filter `lnk_target_type = 2` for car queries.

### t410 — Linkage criteria (record length 88)

Conditions attached to a fitment: axle, build date range, equipment variant.
Without this, `t400` overstates compatibility.

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| art_no | 0 | 22 | C | Article |
| brand_no | 22 | 4 | N | Supplier |
| gen_art_no | 29 | 5 | N | Product type |
| lnk_target_type | 34 | 3 | N | 2 = passenger car |
| lnk_target_no | 37 | 9 | N | KType |
| seq_no | 46 | 9 | N | Matches `t400.seq_no` |
| sort_no | 55 | 3 | N | Display order |
| crit_no | 58 | 4 | N | → `t050.crit_no` |
| crit_val | 62 | 20 | C | Value. `crit_no` 20 = fitment build-date from, 21 = to, 9999 = catch-all |
| first_page | 82 | 1 | N | Shown first |
| country_code | 83 | 3 | C | Country restriction |
| exclude | 86 | 1 | N | Exclusion flag |
| delete_flag | 87 | 1 | N | 1 = withdrawn |

---

## Reference tables

Delivered once for the whole dataset under brand 9999, not per supplier.

### t012 — Vehicle/manufacturer text pool

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| c_term_no | 29 | 9 | N | Text id referenced by t100/t110/t120 |
| country_code | 38 | 3 | C | Country variant |
| lang_no | 41 | 3 | N | Language |
| term | 44 | 60 | C | The text |

May contain several rows per `(c_term_no, lang_no)`; deduplicate with
`any_value()` when joining.

### t020 — Languages

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| lang_no | 29 | 3 | N | Language number used everywhere else |
| term_no | 32 | 9 | N | Name of the language |
| iso_code | 41 | 2 | C | e.g. `de`, `en` |
| codepage | 43 | 4 | N | Legacy code page |

Query this to confirm which number is English before hardcoding `lang_no = 4`.

### t030 — General text pool

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| term_no | 29 | 9 | N | Text id referenced by t200, t320, t050, t051 |
| lang_no | 38 | 3 | N | Language |
| term | 41 | 60 | C | The text |
| delete_flag | 101 | 1 | N | 1 = withdrawn |

### t050 — Criteria

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| brand_no | 0 | 4 | N | 9999 |
| crit_no | 7 | 4 | N | Criterion id used by t210/t410 |
| term_no | 11 | 9 | N | Criterion name → t030 |
| type | 20 | 1 | C | Value type: `N` numeric, `A` alphanumeric, `K` key table |
| max_len | 21 | 2 | N | Maximum value length |
| ok_article | 23 | 1 | N | Usable on articles |
| tab_no | 24 | 3 | N | When type = `K`, the key table → t051/t052 |

### t051 / t052 — Key tables and their entries

For criteria of type `K`, the stored `crit_val` is a key, not a label. Resolve:
`t210.crit_val = t052.key AND t052.key_tab_no = t050.tab_no`, then
`t052.term_no → t030.term`.

t051: `key_tab_no` (29,3), `term_no` (32,9), `key_tab_type` (41,1), `delete_flag` (42,1).
t052: `key_tab_no` (29,3), `key` (32,3), `term_no` (35,9), `sort_no` (44,3), `delete_flag` (47,1).

### t100 — Vehicle manufacturers

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| brand_no | 0 | 4 | N | 9999 |
| man_no | 7 | 6 | N | Manufacturer id, referenced by t203 and t110 |
| man_code | 13 | 10 | C | Short name, e.g. `BMW`, `AUDI` |
| c_term_no | 23 | 9 | N | Full name → t012 |
| pc | 32 | 1 | N | 1 = makes passenger cars |
| cv | 33 | 1 | N | 1 = makes commercial vehicles |
| compare | 34 | 1 | N | Used for comparison numbers |
| axle | 35 | 1 | N | Makes axles |
| engine | 36 | 1 | N | Makes engines |
| transmission | 37 | 1 | N | Makes transmissions |
| lcv | 38 | 1 | N | Light commercial vehicles |
| delete_flag | 39 | 1 | N | 1 = withdrawn |

`pc`/`cv` distinguish real vehicle makers from parts suppliers that also appear
here — useful for telling genuine OE references from competitor cross-references.
Verify the flag values in your data before relying on them.

### t110 — Model series

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| k_mod_no | 7 | 5 | N | Model series id → `t120.k_mod_no` |
| c_term_no | 12 | 9 | N | Model name → t012 |
| man_no | 21 | 6 | N | Manufacturer → t100 |
| sort_no | 27 | 3 | N | Order |
| mod_y_from | 30 | 6 | N | First build month, `YYYYMM` |
| mod_y_to | 36 | 6 | N | Last build month |
| pc / cv / axle / lcv | 42+ | 1 | N | Category flags |
| delete_flag | 45 | 1 | N | 1 = withdrawn |

### t120 — Vehicle types (KType master data)

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| k_typ_no | 7 | 9 | N | **The KType** — what `t400.lnk_target_no` points to |
| c_term_no | 16 | 9 | N | Type name → t012, e.g. "320i (E90)" |
| k_mod_no | 25 | 5 | N | Model series → t110 |
| sort_no | 30 | 2 | N | Order |
| mod_y_from | 32 | 6 | N | Build start `YYYYMM` |
| mod_y_to | 38 | 6 | N | Build end |
| kw | 44 | 4 | N | Power in kW |
| hp | 48 | 4 | N | Power in HP |
| ccm_tax | 52 | 5 | N | Displacement, taxable |
| ccm_tech | 57 | 5 | N | Displacement, technical |
| lit | 62 | 4 | N | Litres × 10 |
| cyl | 66 | 2 | N | Cylinders |
| doors | 68 | 1 | N | Doors |
| tank_cap | 69 | 4 | N | Tank capacity |
| voltage | 73 | 2 | N | System voltage |
| abs / tcs | 75 | 1 | N | ABS / traction control |
| eng_type | 77 | 3 | N | Engine type (key table) |
| fuel_mix_form | 80 | 3 | N | Mixture formation |
| drive_type | 83 | 3 | N | Drive type |
| brake_type | 86 | 3 | N | Brake type |
| brake_sys | 89 | 3 | N | Brake system |
| valves | 92 | 2 | N | Valves per cylinder |
| fuel_type | 94 | 3 | N | Fuel (key table) |
| cat_type | 97 | 3 | N | Catalytic converter type |
| transm_type | 100 | 3 | N | Transmission type |
| body_type | 103 | 3 | N | Body type (key table) |
| delete_flag | 106 | 1 | N | 1 = withdrawn |

Coded columns (`fuel_type`, `body_type`, `drive_type`…) resolve through the key
tables in t051/t052.

### t320 — Generic articles (product types)

| Column | pos | len | type | Meaning |
|---|---|---|---|---|
| gen_art_no | 7 | 5 | N | Product type id, referenced by t211 and t400 |
| norm_term_no | 12 | 5 | N | Standardised description → t323 |
| ass_grp_no | 17 | 4 | N | Assembly group |
| usage_no | 21 | 4 | N | Purpose of use |
| term_no | 25 | 9 | N | Name → t030, e.g. "Alternator" |
| ok_pc / ok_cv / ok_eng / ok_universal / ok_ind / ok_axle | 34+ | 1 | N | Applicability flags |
| delete_flag | 39 | 1 | N | 1 = withdrawn |

---

## Derived tables

### brands

Built from tables 040 and 001 in the leftover TEMP folder, not from the
`*_input_files` directories.

| Column | Meaning |
|---|---|
| brand_no | Supplier number (DLNr) |
| name | Registered company name — legal, not trade name |
| name2, city, country, post_code, phone, email, web | Address details |
| data_release | Delivery version, format `YYWW` (e.g. `2634` = week 34 of 2026) |
| version_date | `YYYYMMDD` of that delivery |
| ref_data_version | Reference-data version the package was built against |
| full_flag | Always 1 — deliveries are full snapshots |
| delete_brand | 1 = the whole supplier is being withdrawn |

`version_date` is how you spot suppliers who stopped being delivered.

Known values: `28` = POS SERVICE HOLLAND (PSH), `4627` = WAI Europe,
`27` and `441` = S.I.D.A.T. (duplicate entries), `274` = a supplier whose
article numbers look like `FD5020`.

### Company tables (not from TecDoc)

Loaded from company Excel files; see `company-pipeline.md` for how and why.

| Table | Columns | Purpose |
|---|---|---|
| `go_references` | go_ref, supp_ref, brand_no | company part number ↔ supplier article |
| `go_brands` | brand_no, selected, priority_nr | which suppliers are selected, and ranking |
| `go_manufacturers` | man_no, select_crossref, priority_supp_nr | cross-reference filter |
| `ktype_countcar` | ktype, countcar | vehicles on the road in Israel per KType |
| `article_genart` | ArtNo, BrandNo, GenArtNo, Cat, sub_Cat | company product categories |
| `go_manual_ktypes` | hand-maintained | manual fitment additions / deletions |
| `my_items` | art_no, brand_no | ad-hoc input list for a query |

### art_ktypes

Optional precomputed helper, worth creating once:

```sql
CREATE OR REPLACE TABLE art_ktypes AS
SELECT brand_no, art_no,
       list(DISTINCT lnk_target_no) AS ktypes,
       count(DISTINCT lnk_target_no) AS n_ktypes
FROM t400 WHERE lnk_target_type = 2
GROUP BY 1,2;
```

Turns vehicle-overlap comparisons into `list_intersect()` instead of repeated
joins over 359 M rows.

---

## Code values

| Field | Value | Meaning |
|---|---|---|
| `lnk_target_type` | 2 | Passenger car (KType) — the common case |
| | 16 | Commercial vehicle; the company pipeline uses `IN (2, 16)` |
| | other | Engines, axles, and other linkage targets |
| `lang_no` | 4 | observed as English in `t030`; ALWAYS verify via `t020` |
| | 43 | used by the company's Talend jobs for manufacturer names in `t012` |
| `delete_flag` | 1 | Record withdrawn; exclude from results |
| `exclude` | 0 | `country_code` is an inclusion |
| | 1 | `country_code` is an exclusion |
| `t050.type` | N / A / K | Numeric / alphanumeric / key-table value |
| `data_release` | `YYWW` | Year and ISO week of delivery |
| `ref_data_version` | `MMYY` | Reference data version (different format) |