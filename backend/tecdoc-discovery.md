# TecDoc delivery: M:/TECDOC_DATA

Database: E:/TECDOC/tecdoc.duckdb | mode: sample (20 files x 200 lines per table) | 69s

Supplier tables are one file per brand (`203.0001` = table 203, brand 1). Reference tables come as one `.dat` per table (no brand). TEMP holds supplier tables the move script didn't move.

| table | source | files | empty | MB | layout | record length (expected / seen) | header | in database |
|---|---|---|---|---|---|---|---|---|
| 001 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 58 / 58–58 | table no. at 4–6 | **no** |
| 005 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 146 / 146–146 | table no. at 4–6 | **no** |
| 010 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 71 / 71–71 | table no. at 26–28, brand OK | **no** |
| 012 | REFERENCE_DATA_520 | 1 | 0 | 62 | yes | 104 / 104–104 | table no. at 26–28, brand OK | yes (607530 rows) |
| 013 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 35 / 35–35 | table no. at 26–28, brand OK | **no** |
| 014 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 43 / 43–43 | table no. at 26–28, brand OK | **no** |
| 020 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 47 / 47–47 | table no. at 26–28, brand OK | yes (43 rows) |
| 030 | REFERENCE_DATA_520 | 1 | 0 | 10 | yes | 102 / 102–102 | table no. at 26–28, brand OK | yes (94836 rows) |
| 031 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 79 / 79–79 | table no. at 4–6 | **no** |
| 035 | TEMP | 1321 | 879 | 1105 | yes | 103 / 103–103 | table no. at 26–28, brand OK | **no** |
| 040 | TEMP | 1321 | 1 | 1 | yes | 448 / 448–448 | table no. at 4–6 | **no** |
| 042 | TEMP | 1321 | 2 | 0 | yes | 22 / 22–22 | table no. at 4–6 | **no** |
| 043 | TEMP | 1321 | 1312 | 0 | yes | 451 / 451–451 | table no. at 4–6 | **no** |
| 050 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 59 / 59–59 | table no. at 4–6 | yes (4732 rows) |
| 051 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 43 / 43–43 | table no. at 26–28, brand OK | yes (584 rows) |
| 052 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 48 / 48–48 | table no. at 26–28, brand OK | yes (17700 rows) |
| 053 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 59 / 59–59 | table no. at 4–6 | **no** |
| 100 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 40 / 40–40 | table no. at 4–6 | yes (7336 rows) |
| 103 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 39 / 39–39 | table no. at 26–28, brand OK | **no** |
| 110 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 47 / 47–47 | table no. at 4–6 | yes (23592 rows) |
| 115 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 25 / 25–25 | table no. at 4–6 | **no** |
| 120 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 107 / 107–107 | table no. at 4–6 | yes (22185 rows) |
| 121 | REFERENCE_DATA_520 | 1 | 0 | 6 | yes | 129 / 129–129 | table no. at 26–28, brand OK | **no** |
| 122 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 42 / 42–42 | table no. at 26–28, brand OK | **no** |
| 124 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 88 / 88–88 | table no. at 26–28, brand OK | **no** |
| 125 | REFERENCE_DATA_520 | 1 | 0 | 4 | yes | 62 / 62–62 | table no. at 26–28, brand OK | **no** |
| 140 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 30 / 30–30 | table no. at 4–6 | **no** |
| 143 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 29 / 29–29 | table no. at 4–6 | **no** |
| 144 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 56 / 56–56 | table no. at 26–28, brand OK | **no** |
| 145 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 55 / 55–55 | table no. at 26–28, brand OK | **no** |
| 146 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 24 / 24–24 | table no. at 4–6 | **no** |
| 147 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 50 / 50–50 | table no. at 26–28, brand OK | **no** |
| 155 | REFERENCE_DATA_520 | 1 | 0 | 12 | yes | 263 / 263–263 | table no. at 4–6 | **no** |
| 156 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 15 / 15–15 | table no. at 4–6 | **no** |
| 160 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 121 / 121–121 | table no. at 4–6 | **no** |
| 161 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 39 / 39–39 | table no. at 4–6 | **no** |
| 162 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 27 / - | - | **no** |
| 163 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 38 / 38–38 | table no. at 4–6 | **no** |
| 164 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 46 / 46–46 | table no. at 4–6 | **no** |
| 180 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 30 / 30–30 | table no. at 4–6 | **no** |
| 200 | 200_input_files | 1386 | 559 | 516 | yes | 53 / 53–53 | table no. at 26–28, brand OK | yes (9766599 rows) |
| 201 | TEMP | 1321 | 1321 | 0 | yes | 87 / - | - | **no** |
| 202 | TEMP | 1321 | 785 | 146 | yes | 34 / 34–34 | table no. at 26–28, brand OK | **no** |
| 203 | 203_input_files | 1386 | 606 | 14520 | yes | 71 / 71–71 | table no. at 26–28, brand OK | yes (206444403 rows) |
| 204 | 204_input_files | 1383 | 928 | 14 | yes | 61 / 61–61 | table no. at 26–28, brand OK | yes (237486 rows) |
| 205 | 205_input_files | 1359 | 985 | 205 | yes | 63 / 63–63 | table no. at 26–28, brand OK | **no** |
| 206 | TEMP | 1321 | 1061 | 99 | yes | 51 / 51–51 | table no. at 26–28, brand OK | **no** |
| 207 | 207_input_files | 1327 | 957 | 263 | yes | 75 / 75–75 | table no. at 26–28, brand OK | yes (3475748 rows) |
| 208 | TEMP | 1321 | 1305 | 16 | yes | 69 / 69–69 | table no. at 26–28, brand OK | **no** |
| 209 | 209_input_files | 1355 | 721 | 299 | yes | 48 / 48–48 | table no. at 26–28, brand OK | yes (6259031 rows) |
| 210 | 210_input_files | 1386 | 566 | 2643 | yes | 67 / 67–67 | table no. at 26–28, brand OK | yes (39739286 rows) |
| 211 | 211_input_files | 1368 | 554 | 354 | yes | 35 / 35–35 | table no. at 26–28, brand OK | yes (9971113 rows) |
| 212 | TEMP | 1321 | 534 | 521 | yes | 54 / 54–54 | table no. at 26–28, brand OK | **no** |
| 213 | TEMP | 57 | 0 | 28 | yes | 61 / 61–61 | table no. at 26–28, brand OK | **no** |
| 214 | TEMP | 57 | 57 | 0 | yes | 122 / - | - | **no** |
| 215 | TEMP | 1321 | 1321 | 0 | yes | 37 / - | - | **no** |
| 216 | TEMP | 57 | 57 | 0 | yes | 32 / - | - | **no** |
| 217 | TEMP | 1321 | 1299 | 36 | yes | 51 / 51–51 | table no. at 26–28, brand OK | **no** |
| 218 | TEMP | 57 | 57 | 0 | yes | 38 / - | - | **no** |
| 222 | TEMP | 1321 | 1149 | 55 | yes | 83 / 83–83 | table no. at 26–28, brand OK | **no** |
| 228 | TEMP | 1321 | 1313 | 23 | yes | 67 / 67–67 | table no. at 26–28, brand OK | **no** |
| 231 | 231_input_files | 1368 | 0 | 6594 | yes | 400 / 400–400 | table no. at 26–28, brand OK | yes (16299507 rows) |
| 232 | 232_input_files | 1368 | 574 | 710 | yes | 47 / 47–47 | table no. at 26–28, brand OK | yes (15085347 rows) |
| 233 | TEMP | 1321 | 1296 | 40 | yes | 46 / 46–46 | table no. at 4–6 | **no** |
| 301 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 60 / 60–60 | table no. at 26–28, brand OK | **no** |
| 302 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 43 / 43–43 | table no. at 26–28, brand OK | **no** |
| 304 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 46 / 46–46 | table no. at 4–6 | **no** |
| 305 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 50 / 50–50 | table no. at 4–6 | **no** |
| 306 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 17 / 17–17 | table no. at 4–6 | **no** |
| 307 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 24 / 24–24 | table no. at 4–6 | **no** |
| 320 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 41 / 41–41 | table no. at 4–6 | yes (11229 rows) |
| 323 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 43 / 43–43 | table no. at 26–28, brand OK | **no** |
| 324 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 42 / 42–42 | table no. at 26–28, brand OK | **no** |
| 325 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 42 / 42–42 | table no. at 26–28, brand OK | **no** |
| 327 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 100 / 100–100 | table no. at 26–28, brand OK | **no** |
| 328 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 47 / - | - | **no** |
| 329 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 47 / - | - | **no** |
| 330 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 21 / - | - | **no** |
| 331 | REFERENCE_DATA_520 | 1 | 0 | 4 | yes | 22 / 22–22 | table no. at 4–6 | **no** |
| 332 | REFERENCE_DATA_520 | 1 | 0 | 41 | yes | 19 / 19–19 | table no. at 4–6 | **no** |
| 333 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 119 / 119–119 | table no. at 4–6 | **no** |
| 334 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 39 / - | - | **no** |
| 335 | REFERENCE_DATA_520 | 1 | 0 | 5 | yes | 33 / 33–33 | table no. at 4–6 | **no** |
| 340 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 15 / 15–15 | table no. at 4–6 | **no** |
| 400 | 400_input_files | 1386 | 595 | 20117 | yes | 56 / 56–56 | table no. at 26–28, brand OK | yes (358894831 rows) |
| 401 | TEMP | 1321 | 1247 | 157 | yes | 72 / 72–72 | table no. at 26–28, brand OK | **no** |
| 403 | TEMP | 1321 | 1321 | 0 | yes | 60 / - | - | **no** |
| 404 | TEMP | 1321 | 1086 | 5368 | yes | 56 / 56–56 | table no. at 26–28, brand OK | **no** |
| 410 | 410_input_files | 1386 | 751 | 24783 | yes | 88 / 88–88 | table no. at 26–28, brand OK | yes (286330564 rows) |
| 432 | TEMP | 1321 | 1303 | 50 | yes | 73 / 73–73 | table no. at 26–28, brand OK | **no** |
| 532 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 104 / 104–104 | table no. at 26–28, brand OK | **no** |
| 533 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 42 / 42–42 | table no. at 26–28, brand OK | **no** |
| 534 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 53 / 53–53 | table no. at 26–28, brand OK | **no** |
| 535 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 116 / 116–116 | table no. at 26–28, brand OK | **no** |
| 536 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 45 / 45–45 | table no. at 26–28, brand OK | **no** |
| 537 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 65 / 65–65 | table no. at 26–28, brand OK | **no** |
| 538 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 46 / 46–46 | table no. at 26–28, brand OK | **no** |
| 539 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 50 / 50–50 | table no. at 26–28, brand OK | **no** |
| 540 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 49 / 49–49 | table no. at 26–28, brand OK | **no** |
| 541 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 120 / 120–120 | table no. at 4–6 | **no** |
| 542 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 38 / 38–38 | table no. at 26–28, brand OK | **no** |
| 543 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 64 / 64–64 | table no. at 26–28, brand OK | **no** |
| 544 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 90 / - | - | **no** |
| 545 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 38 / - | - | **no** |
| 546 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 64 / - | - | **no** |
| 550 | REFERENCE_DATA_520 | 1 | 0 | 3 | yes | 56 / 56–56 | table no. at 26–28, brand OK | **no** |
| 551 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 53 / 53–53 | table no. at 26–28, brand OK | **no** |
| 552 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 53 / - | - | **no** |
| 553 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 57 / - | - | **no** |
| 554 | REFERENCE_DATA_520 | 1 | 0 | 4 | yes | 39 / 39–39 | table no. at 4–6 | **no** |
| 555 | REFERENCE_DATA_520 | 1 | 1 | 0 | yes | 16 / - | - | **no** |

Record length: lines may be SHORTER than expected (TecDoc cuts trailing blanks). LONGER means the layout is wrong.
Header: where the table number was found, and whether the brand inside the line matches the file name.

## Files in the wrong folder

Not loaded from these folders (the file name says another table):

- `M:\TECDOC_DATA\211_input_files\035.4535`

## Table 001 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\001.dat` | table no. at 4–6

```
0         1         2         3         4         5       
0123456789012345678901234567890123456789012345678901234567
99990011026202608191009999TECDOC··············1026····2.70
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `001` |
| data | 7–10 | number | `1026` |
| version_date | 11–18 | number | `20260819` |
| full | 19–19 | number | `1` |
| man_no | 20–25 | number | `009999` |
| brand_name | 26–45 | text | `TECDOC··············` |
| ref_data_version | 46–49 | number | `1026` |
| _reserved | 50–53 | number | `····` |
| format | 54–56 | text | `2.7` |
| delete_flag | 57–57 | number | `0` |

## Table 005 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\005.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4     
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345
9999005001000010257001122620261109·········001····································································································
9999005001000013748001122620261109·········001····································································································
9999005001000015527001032720270208·········001····································································································
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `005` |
| del_type | 7–9 | text | `001` |
| del_no | 10–18 | number | `000010257` |
| del_status | 19–21 | text | `001` |
| del_data_release | 22–25 | number | `1226` |
| del_date | 26–33 | number | `20261109` |
| replacement_no | 34–42 | number | `·········` |
| reason | 43–45 | text | `001` |
| comment | 46–145 | text | `····································································································` |

## Table 010 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\010.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7
01234567890123456789012345678901234567890123456789012345678901234567890
······················9999010001000034643·000·················1········
······················9999010002000034644·000·················1········
······················9999010003000034645·000·················1········
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `010` |
| country_code | 29–31 | text | `001` |
| term_no | 32–40 | number | `000034643` |
| traffic | 41–41 | text | `·` |
| cur_no | 42–44 | number | `000` |
| cur_code | 45–47 | text | `···` |
| cur_term_no | 48–56 | number | `·········` |
| area_code | 57–61 | text | `·····` |
| is_group | 62–62 | number | `1` |
| iso_code2 | 63–64 | text | `··` |
| iso_code3 | 65–67 | text | `···` |
| iso_code_no | 68–70 | number | `···` |

## Table 012 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\012.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0   
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123
······················9999012100000001···004AEBI························································
······················9999012100000001···043AEBI························································
······················9999012100000002···004ALFA·ROMEO··················································
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `012` |
| c_term_no | 29–37 | number | `100000001` |
| country_code | 38–40 | text | `···` |
| lang_no | 41–43 | number | `004` |
| term | 44–103 | text | `AEBI························································` |

## Table 013 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\013.dat` | table no. at 26–28, brand OK

```
0         1         2         3    
01234567890123456789012345678901234
······················9999013001A··
······················9999013001ADN
······················9999013001AL·
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `013` |
| country_grp | 29–31 | text | `001` |
| country_code | 32–34 | text | `A··` |

## Table 014 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\014.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4  
0123456789012345678901234567890123456789012
······················999901401000002990BMP
······················999901402000002991PDF
······················999901403000002993JPG
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `014` |
| doc_type | 29–30 | number | `01` |
| term_no | 31–39 | number | `000002990` |
| extension | 40–42 | text | `BMP` |

## Table 020 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\020.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4      
01234567890123456789012345678901234567890123456
······················9999020001000017783de1252
······················9999020004000017814en1252
······················9999020006000017785fr1252
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `020` |
| lang_no | 29–31 | number | `001` |
| term_no | 32–40 | number | `000017783` |
| iso_code | 41–42 | text | `de` |
| codepage | 43–46 | number | `1252` |

## Table 030 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\030.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0 
012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901
······················9999030000000007004Axle·Version················································0
······················9999030000000007043גרסת·סרן····················································0
······················9999030000000008004Driven·Units················································0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `030` |
| term_no | 29–37 | number | `000000007` |
| lang_no | 38–40 | number | `004` |
| term | 41–100 | text | `Axle·Version················································` |
| delete_flag | 101–101 | number | `0` |

## Table 031 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\031.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7        
0123456789012345678901234567890123456789012345678901234567890123456789012345678
9999031000000020004Width·[mm]··················································
9999031000000020043רוחב·התקנה·[מ"מ]············································
9999031000000044004Height·[mm]·················································
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `031` |
| term_no | 7–15 | number | `000000020` |
| lang_no | 16–18 | number | `004` |
| term | 19–78 | text | `Width·[mm]··················································` |

## Table 035 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\035.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0  
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012
······················0001035A1····0010001Original-Lenkungsdämpfer·und·-Halterung·benutzen············0
······················0001035A1····0040001Use·original·damper·and·bracket·····························0
······················0001035A1····0060001Utiliser·l’amortisseur·de·direction·et·le·support·d’origine·0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `035` |
| txt_mod_no | 29–34 | text | `A1····` |
| lang_no | 35–37 | number | `001` |
| fixed | 38–38 | number | `0` |
| seq_no | 39–41 | number | `001` |
| text | 42–101 | text | `Original-Lenkungsdämpfer·und·-Halterung·benutzen············` |
| delete_flag | 102–102 | number | `0` |

## Table 040 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\040.0001` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4       
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567
0001040GKN·(SPIDAN)····························GKN·Driveline·Service·GmbH··············Junkersring·63············································································D··53844···················Troisdorf·······································································+49·(0)·2241·9381300················································································www.gknautomotive.com·······································0010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `0001` |
| _tbl | 4–6 | number | `040` |
| term1 | 7–46 | text | `GKN·(SPIDAN)····························` |
| term2 | 47–86 | text | `GKN·Driveline·Service·GmbH··············` |
| street1 | 87–126 | text | `Junkersring·63··························` |
| street2 | 127–166 | text | `········································` |
| po_box | 167–176 | text | `··········` |
| country_prefix | 177–179 | text | `D··` |
| post_code | 180–187 | text | `53844···` |
| post_code_po_box | 188–195 | text | `········` |
| post_code_cus | 196–203 | text | `········` |
| city1 | 204–243 | text | `Troisdorf·······························` |
| city2 | 244–283 | text | `········································` |
| phone | 284–303 | text | `+49·(0)·2241·9381300` |
| fax | 304–323 | text | `····················` |
| email | 324–383 | text | `····························································` |
| web | 384–443 | text | `www.gknautomotive.com·······································` |
| adr_type | 444–446 | number | `001` |
| delete_flag | 447–447 | number | `0` |

## Table 042 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\042.0001` | table no. at 4–6

```
0         1         2 
0123456789012345678901
0001042···000100000050
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `0001` |
| _tbl | 4–6 | number | `042` |
| country_code | 7–9 | text | `···` |
| doc_no | 10–18 | number | `000100000` |
| doc_type | 19–20 | number | `05` |
| delete_flag | 21–21 | number | `0` |

## Table 043 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\043.0095` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890
0095043001IL·MAGNETI·MARELLI·························MARELLI·AFTERMARKET·ITALY·S.P.A.········Viale·Aldo·Borletti·61/63····································································20011···················Corbetta·(Milano)·······················Italy···································(39)·02·97227·977···(39)·02·97227·755···exportemea@marelli.com······································www.magnetimarelli-parts-and-services.com···················0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `0095` |
| _tbl | 4–6 | number | `043` |
| adr_type | 7–9 | number | `001` |
| country_code | 10–12 | text | `IL·` |
| term1 | 13–52 | text | `MAGNETI·MARELLI·························` |
| term2 | 53–92 | text | `MARELLI·AFTERMARKET·ITALY·S.P.A.········` |
| street1 | 93–132 | text | `Viale·Aldo·Borletti·61/63···············` |
| street2 | 133–172 | text | `········································` |
| po_box | 173–182 | text | `··········` |
| country_prefix | 183–185 | text | `···` |
| post_code | 186–193 | text | `20011···` |
| post_code_po_box | 194–201 | text | `········` |
| post_code_cus | 202–209 | text | `········` |
| city1 | 210–249 | text | `Corbetta·(Milano)·······················` |
| city2 | 250–289 | text | `Italy···································` |
| phone | 290–309 | text | `(39)·02·97227·977···` |
| fax | 310–329 | text | `(39)·02·97227·755···` |
| email | 330–389 | text | `exportemea@marelli.com······································` |
| web | 390–449 | text | `www.magnetimarelli-parts-and-services.com···················` |
| delete_flag | 450–450 | number | `0` |

## Table 050 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\050.dat` | table no. at 4–6

```
0         1         2         3         4         5        
01234567890123456789012345678901234567890123456789012345678
99990500001000000048A070···0100111000001926·········0····00
99990500002000000439N060···0110111000001963·········0····00
99990500003000109686A200···1110111000109687·········0····01
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `050` |
| crit_no | 7–10 | number | `0001` |
| term_no | 11–19 | number | `000000048` |
| type | 20–20 | text | `A` |
| max_len | 21–22 | number | `07` |
| ok_article | 23–23 | number | `0` |
| tab_no | 24–26 | number | `···` |
| ok_cv | 27–27 | number | `0` |
| ok_pc | 28–28 | number | `1` |
| ok_engine | 29–29 | number | `0` |
| ok_driv_cab | 30–30 | number | `0` |
| part_lst_crit | 31–31 | number | `1` |
| acc_crit | 32–32 | number | `1` |
| multiple | 33–33 | number | `1` |
| term_no_abbr | 34–42 | number | `000001926` |
| term_no_unit | 43–51 | number | `·········` |
| interval_crit | 52–52 | number | `0` |
| succ_crit | 53–56 | number | `····` |
| delete_flag | 57–57 | number | `0` |
| ok_axle | 58–58 | number | `0` |

## Table 051 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\051.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4  
0123456789012345678901234567890123456789012
······················9999051002000010257N0
······················9999051003000010258N0
······················9999051004000010243N0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `051` |
| key_tab_no | 29–31 | number | `002` |
| term_no | 32–40 | number | `000010257` |
| key_tab_type | 41–41 | text | `N` |
| delete_flag | 42–42 | number | `0` |

## Table 052 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\052.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4       
012345678901234567890123456789012345678901234567
······················99990520020000000113520010
······················99990520020010000125960020
······················99990520020020000125970030
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `052` |
| key_tab_no | 29–31 | number | `002` |
| key | 32–34 | text | `000` |
| term_no | 35–43 | number | `000011352` |
| sort_no | 44–46 | number | `001` |
| delete_flag | 47–47 | number | `0` |

## Table 053 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\053.dat` | table no. at 4–6

```
0         1         2         3         4         5        
01234567890123456789012345678901234567890123456789012345678
99990533864000101683K··17390000000000101654·········0····00
99990533868000101694N071···0000000000101695·········0····00
99990533869000101696N111···0000000000101697·········0····00
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `053` |
| crit_no | 7–10 | number | `3864` |
| term_no | 11–19 | number | `000101683` |
| type | 20–20 | text | `K` |
| max_len | 21–22 | number | `··` |
| ok_article | 23–23 | number | `1` |
| tab_no | 24–26 | number | `739` |
| ok_cv | 27–27 | number | `0` |
| ok_pc | 28–28 | number | `0` |
| ok_engine | 29–29 | number | `0` |
| ok_driv_cab | 30–30 | number | `0` |
| part_lst_crit | 31–31 | number | `0` |
| acc_crit | 32–32 | number | `0` |
| multiple | 33–33 | number | `0` |
| term_no_abbr | 34–42 | number | `000101654` |
| term_no_unit | 43–51 | number | `·········` |
| interval_crit | 52–52 | number | `0` |
| succ_crit | 53–56 | number | `····` |
| delete_flag | 57–57 | number | `0` |
| crit_usage | 58–58 | number | `0` |

## Table 100 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\100.dat` | table no. at 4–6

```
0         1         2         3         
0123456789012345678901234567890123456789
9999100000001AEBI······10000000101001000
9999100000002ALFA······10000000211001110
9999100000003AUTOU·····10000000310001000
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `100` |
| man_no | 7–12 | number | `000001` |
| man_code | 13–22 | text | `AEBI······` |
| c_term_no | 23–31 | number | `100000001` |
| pc | 32–32 | number | `0` |
| cv | 33–33 | number | `1` |
| compare | 34–34 | number | `0` |
| axle | 35–35 | number | `0` |
| engine | 36–36 | number | `1` |
| transmission | 37–37 | number | `0` |
| lcv | 38–38 | number | `0` |
| delete_flag | 39–39 | number | `0` |

## Table 103 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\103.dat` | table no. at 26–28, brand OK

```
0         1         2         3        
012345678901234567890123456789012345678
······················99991030005000016
······················99991030005000111
······················99991030005000812
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `103` |
| kba_no | 29–32 | number | `0005` |
| man_no | 33–38 | number | `000016` |

## Table 110 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\110.dat` | table no. at 4–6

```
0         1         2         3         4      
01234567890123456789012345678901234567890123456
99991100000111000000100000501419910919950710000
99991100000211000000200012108119790319881210000
99991100000311000000300011000919760819840710000
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `110` |
| k_mod_no | 7–11 | number | `00001` |
| c_term_no | 12–20 | number | `110000001` |
| man_no | 21–26 | number | `000005` |
| sort_no | 27–29 | number | `014` |
| mod_y_from | 30–35 | number | `199109` |
| mod_y_to | 36–41 | number | `199507` |
| pc | 42–42 | number | `1` |
| cv | 43–43 | number | `0` |
| axle | 44–44 | number | `0` |
| delete_flag | 45–45 | number | `0` |
| lcv | 46–46 | number | `0` |

## Table 115 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\115.dat` | table no. at 4–6

```
0         1         2    
0123456789012345678901234
9999115000000001120002002
9999115000000003120002002
9999115000000026120002002
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `115` |
| linkage_target_no | 7–15 | number | `000000001` |
| linkage_target_table | 16–18 | number | `120` |
| lt_type_original | 19–21 | number | `002` |
| lt_type_extended | 22–24 | number | `002` |

## Table 120 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\120.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0      
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456
9999120000000001120000001055981020060720140800660090·····01364014004·········001026001······04001003···0250
9999120000000003120000003078671220090520150801840250·····01998020004·········001026001······04001003···0290
9999120000000026120000026089940820101020170400690094·····01242012004·········001026001······04001003···0250
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `120` |
| k_typ_no | 7–15 | number | `000000001` |
| c_term_no | 16–24 | number | `120000001` |
| k_mod_no | 25–29 | number | `05598` |
| sort_no | 30–31 | number | `10` |
| mod_y_from | 32–37 | number | `200607` |
| mod_y_to | 38–43 | number | `201408` |
| kw | 44–47 | number | `0066` |
| hp | 48–51 | number | `0090` |
| ccm_tax | 52–56 | number | `·····` |
| ccm_tech | 57–61 | number | `01364` |
| lit | 62–65 | number | `0140` |
| cyl | 66–67 | number | `04` |
| doors | 68–68 | number | `·` |
| tank_cap | 69–72 | number | `····` |
| voltage | 73–74 | number | `··` |
| abs | 75–75 | number | `·` |
| tcs | 76–76 | number | `·` |
| eng_type | 77–79 | number | `001` |
| fuel_mix_form | 80–82 | number | `026` |
| drive_type | 83–85 | number | `001` |
| brake_type | 86–88 | number | `···` |
| brake_sys | 89–91 | number | `···` |
| valves | 92–93 | number | `04` |
| fuel_type | 94–96 | number | `001` |
| cat_type | 97–99 | number | `003` |
| transm_type | 100–102 | number | `···` |
| body_type | 103–105 | number | `025` |
| delete_flag | 106–106 | number | `0` |

## Table 121 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\121.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0         1         2        
012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678
······················99991210005080000103536051e1-92/61-00066/03*·······200201BAYER.MOT.WERKE-BMW······C1·······················
······················99991210005080000103537051e1-92/61-00066/03*·······200201BAYER.MOT.WERKE-BMW······C1·······················
······················99991210005080000103538051e1-92/61-00066/03*·······200201BAYER.MOT.WERKE-BMW······C1·······················
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `121` |
| kba_no | 29–35 | text | `0005080` |
| k_typ_no | 36–44 | number | `000103536` |
| body_type | 45–47 | number | `051` |
| abe_no | 48–72 | text | `e1-92/61-00066/03*·······` |
| ab_efrom | 73–78 | number | `200201` |
| stat_man | 79–103 | text | `BAYER.MOT.WERKE-BMW······` |
| stat_type | 104–128 | text | `C1·······················` |

## Table 122 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\122.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················9999122000000001IL·0
······················9999122000000003IL·0
······················9999122000000026IL·0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `122` |
| k_typ_no | 29–37 | number | `000000001` |
| country_code | 38–40 | text | `IL·` |
| exclude | 41–41 | number | `0` |

## Table 124 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\124.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8       
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567
······················9999124000007964IL·······199712···································
······················9999124000015654IL·199310199409···································
······················9999124000016124IL·······201601···································
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `124` |
| k_typ_no | 29–37 | number | `000007964` |
| country_code | 38–40 | text | `IL·` |
| mod_y_from | 41–46 | number | `······` |
| mod_y_to | 47–52 | number | `199712` |
| ccm_tax | 53–57 | number | `·····` |
| lit | 58–61 | number | `····` |
| cyl | 62–63 | number | `··` |
| doors | 64–64 | number | `·` |
| tank_cap | 65–68 | number | `····` |
| voltage | 69–70 | number | `··` |
| abs | 71–71 | number | `·` |
| tcs | 72–72 | number | `·` |
| fuel_type | 73–75 | number | `···` |
| cat_type | 76–78 | number | `···` |
| transm_type | 79–81 | number | `···` |
| brake_type | 82–84 | number | `···` |
| brake_sys | 85–87 | number | `···` |

## Table 125 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\125.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6 
01234567890123456789012345678901234567890123456789012345678901
······················999912500000000100117476···············0
······················999912500000000300124254···············0
······················999912500000002600121663···············0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `125` |
| k_typ_no | 29–37 | number | `000000001` |
| seq_no | 38–40 | number | `001` |
| eng_no | 41–45 | number | `17476` |
| mod_y_from | 46–51 | number | `······` |
| mod_y_to | 52–57 | number | `······` |
| country_code | 58–60 | text | `···` |
| exclude | 61–61 | number | `0` |

## Table 140 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\140.dat` | table no. at 4–6

```
0         1         2         
012345678901234567890123456789
999914000001140000001141000001
999914000002140000002000000000
999914000003140000003000000000
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `140` |
| k_mod_no | 7–11 | number | `00001` |
| c_term_no1 | 12–20 | number | `140000001` |
| c_term_no2 | 21–29 | number | `141000001` |

## Table 143 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\143.dat` | table no. at 4–6

```
0         1         2        
01234567890123456789012345678
999914300001···00018C2·······
999914300002···0001183·······
999914300004···0001C123······
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `143` |
| kmod_no | 7–11 | number | `00001` |
| country_code | 12–14 | text | `···` |
| sort_no | 15–18 | number | `0001` |
| model_type | 19–28 | text | `8C2·······` |

## Table 144 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\144.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5     
01234567890123456789012345678901234567890123456789012345
······················9999144000000003144000003000000000
······················9999144000000037144000037000000000
······················9999144000000049144000049000000000
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `144` |
| k_typ_no | 29–37 | number | `000000003` |
| c_term_no1 | 38–46 | number | `144000003` |
| ct_erm_no2 | 47–55 | number | `000000000` |

## Table 145 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\145.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5    
0123456789012345678901234567890123456789012345678901234
······················9999145000000001···0001L08·······
······················9999145000000001···0002L68·······
······················9999145000000003···0001DZ1N······
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `145` |
| k_typ_no | 29–37 | number | `000000001` |
| country_code | 38–40 | text | `···` |
| sort_no | 41–44 | number | `0001` |
| model_type | 45–54 | text | `L08·······` |

## Table 146 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\146.dat` | table no. at 4–6

```
0         1         2   
012345678901234567890123
999914602101603146001603
999914602101604146001604
999914602101605146001605
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `146` |
| body_type | 7–9 | number | `021` |
| k_mod_no | 10–14 | number | `01603` |
| c_term_no | 15–23 | number | `146001603` |

## Table 147 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\147.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         
01234567890123456789012345678901234567890123456789
······················9999147001000004471147085312
······················9999147001000009698147085312
······················9999147001000009707147085312
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `147` |
| drive_type | 29–31 | number | `001` |
| k_typ_no | 32–40 | number | `000004471` |
| c_term_no | 41–49 | number | `147085312` |

## Table 155 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\155.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6  
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012
999915500150500003B18E····································································007000800095010908041000························01721·············0170·······012001026003····················05081000083500001···001······002······························00
999915500150500004C27A1···································································011801300161017724060900························02675·············0270·······013001026003····················04087000075000001···001003···002······························00
999915500150500005C32A····································································01470151020002052406····························03206·············0320·······013001026003····················04090000084000001···001······002······························00
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `155` |
| man_no | 7–12 | number | `001505` |
| eng_no | 13–17 | number | `00003` |
| eng_code | 18–77 | text | `B18E························································` |
| mod_y_from | 78–83 | number | `······` |
| mod_y_to | 84–89 | number | `······` |
| k_w_from | 90–93 | number | `0070` |
| k_w_to | 94–97 | number | `0080` |
| hp_from | 98–101 | number | `0095` |
| hp_to | 102–105 | number | `0109` |
| valves | 106–107 | number | `08` |
| cyl | 108–109 | number | `04` |
| compr_from | 110–113 | number | `1000` |
| compr_to | 114–118 | number | `·····` |
| torq_from | 119–122 | number | `····` |
| torq_to | 123–127 | number | `·····` |
| cc_tax_from | 128–132 | number | `·····` |
| cc_tax_to | 133–137 | number | `·····` |
| cc_tech_from | 138–142 | number | `01721` |
| cc_tech_to | 143–147 | number | `·····` |
| lit_tax_from | 148–151 | number | `····` |
| lit_tax_to | 152–155 | number | `····` |
| lit_tech_from | 156–159 | number | `0170` |
| lit_tech_to | 160–163 | number | `····` |
| eng_use | 164–166 | number | `···` |
| eng_design | 167–169 | number | `012` |
| fuel_type | 170–172 | number | `001` |
| fuel_mix_form | 173–175 | number | `026` |
| eng_asp | 176–178 | number | `003` |
| rp_mk_w_from | 179–183 | number | `·····` |
| rp_mk_w_to | 184–188 | number | `·····` |
| rpm_torq_from | 189–193 | number | `·····` |
| rpm_torq_to | 194–198 | number | `·····` |
| crank_bear_quant | 199–200 | number | `05` |
| bore | 201–206 | number | `081000` |
| stroke | 207–212 | number | `083500` |
| eng_type | 213–215 | number | `001` |
| exh_norm | 216–218 | number | `···` |
| cyl_design | 219–221 | number | `001` |
| eng_mngmnt | 222–224 | number | `···` |
| valve_ctrl | 225–227 | number | `···` |
| cool_type | 228–230 | number | `002` |
| sales_term | 231–260 | text | `······························` |
| exclude | 261–261 | number | `0` |
| delete_flag | 262–262 | number | `0` |

## Table 156 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\156.dat` | table no. at 4–6

```
0         1    
012345678901234
999915619465BUR
999915619465CL·
999915619465IND
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `156` |
| eng_no | 7–11 | number | `19465` |
| country_code | 12–14 | text | `BUR` |

## Table 160 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\160.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890
999916000001KH·10008······················051730001198801······001019003001·····10000002································0
999916000002KH·10010······················051730002198801······001019003001·····10000003································0
999916000003KH·10010/3····················051730003198801······001019003001·····10000003································0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `160` |
| a_typ_no | 7–11 | number | `00001` |
| term | 12–41 | text | `KH·10008······················` |
| kmod_no | 42–46 | number | `05173` |
| sort_no | 47–50 | number | `0001` |
| mod_y_from | 51–56 | number | `198801` |
| mod_y_to | 57–62 | number | `······` |
| axle_type | 63–65 | number | `001` |
| axle_style | 66–68 | number | `019` |
| brake_type | 69–71 | number | `003` |
| axle_body | 72–74 | number | `001` |
| max_load_from | 75–79 | number | `·····` |
| max_load_to | 80–84 | number | `10000` |
| wheel_mount | 85–87 | number | `002` |
| tr_width | 88–91 | number | `····` |
| hub_width | 92–111 | text | `····················` |
| driv_height_from | 112–115 | number | `····` |
| driv_height_to | 116–119 | number | `····` |
| delete_flag | 120–120 | number | `0` |

## Table 161 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\161.dat` | table no. at 4–6

```
0         1         2         3        
012345678901234567890123456789012345678
999916100007···000130.06.542.010·······
999916100014···000120.10.546.059·······
999916100014···000220.10.546.009·······
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `161` |
| a_typ_no | 7–11 | number | `00007` |
| country_code | 12–14 | text | `···` |
| sort_no | 15–18 | number | `0001` |
| body_type | 19–38 | text | `30.06.542.010·······` |

## Table 162 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 163 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\163.dat` | table no. at 4–6

```
0         1         2         3       
01234567890123456789012345678901234567
999916300001001013SN360···············
999916300001002014SN360···············
999916300002001013SN360···············
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `163` |
| a_typ_no | 7–11 | number | `00001` |
| seq_no | 12–14 | number | `001` |
| brake_sze | 15–17 | number | `013` |
| br_term | 18–37 | text | `SN360···············` |

## Table 164 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\164.dat` | table no. at 4–6

```
0         1         2         3         4     
0123456789012345678901234567890123456789012345
999916400000005400100105006004···············0
999916400000005400200104655005···············0
999916400000005400300205032004···············0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `164` |
| n_typ_no | 7–15 | number | `000000054` |
| seq_no | 16–18 | number | `001` |
| sort_no | 19–21 | number | `001` |
| a_typ_no | 22–26 | number | `05006` |
| axle_pos | 27–29 | number | `004` |
| mod_y_from | 30–35 | number | `······` |
| mod_y_to | 36–41 | number | `······` |
| country_code | 42–44 | text | `···` |
| exclude | 45–45 | number | `0` |

## Table 180 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\180.dat` | table no. at 4–6

```
0         1         2         
012345678901234567890123456789
999918000200000065000101100080
999918000200000346600401100105
999918000200000346600500100110
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `180` |
| lnk_target_type | 7–9 | number | `002` |
| lnk_target_no | 10–18 | number | `000000650` |
| power_output_type | 19–21 | text | `001` |
| fuel_type | 22–24 | text | `011` |
| kw | 25–29 | number | `00080` |

## Table 200 (200_input_files)

Sample file: `M:\TECDOC_DATA\200_input_files\200.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5  
01234567890123456789012345678901234567890123456789012
190136················0001200·········0000··········0
190820················0001200·········0000··········0
190821················0001200·········0000··········0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190136················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `200` |
| term_no | 29–37 | number | `·········` |
| self_serv | 38–38 | number | `0` |
| mat_cert | 39–39 | number | `0` |
| remanufact | 40–40 | number | `0` |
| accessory | 41–41 | number | `0` |
| batch_size1 | 42–46 | number | `·····` |
| batch_size2 | 47–51 | number | `·····` |
| delete_flag | 52–52 | number | `0` |

## Table 201 (TEMP)

Sample file: `none` | -

All files are empty.

## Table 202 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\202.0001` | table no. at 26–28, brand OK

```
0         1         2         3   
0123456789012345678901234567890123
51501·················0001202IL·00
51502·················0001202IL·00
51504·················0001202IL·00
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `51501·················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `202` |
| country_code | 29–31 | text | `IL·` |
| exclude | 32–32 | number | `0` |
| delete_flag | 33–33 | number | `0` |

## Table 203 (203_input_files)

Sample file: `M:\TECDOC_DATA\203_input_files\203.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7
01234567890123456789012345678901234567890123456789012345678901234567890
190820················0001203000036···6C113B478FA···········0000010···0
190820················0001203000084···374661················0000010···0
190820················0001203000084···93190860··············0000020···0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190820················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `203` |
| man_no | 29–34 | number | `000036` |
| country_code | 35–37 | text | `···` |
| ref_no | 38–59 | text | `6C113B478FA···········` |
| exclude | 60–60 | number | `0` |
| sort_no | 61–65 | number | `00001` |
| additive | 66–66 | number | `0` |
| reference_info | 67–69 | text | `···` |
| delete_flag | 70–70 | number | `0` |

## Table 204 (204_input_files)

Sample file: `M:\TECDOC_DATA\204_input_files\204.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6
0123456789012345678901234567890123456789012345678901234567890
20946·················0001204IL·25637·················0000010
22079·················0001204IL·22004·················0000010
22276·················0001204IL·22271·················0000010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `20946·················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `204` |
| country_code | 29–31 | text | `IL·` |
| supers_no | 32–53 | text | `25637·················` |
| exclude | 54–54 | number | `0` |
| sort_no | 55–59 | number | `00001` |
| delete_flag | 60–60 | number | `0` |

## Table 205 (205_input_files)

Sample file: `M:\TECDOC_DATA\205_input_files\205.0002` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6  
012345678901234567890123456789012345678901234567890123456789012
1A3·002·850-031·······0002205014570028GP·002·067-121·······0010
1A6·002·395-991·······0002205000880011A6·002·395-031·······0010
1AE·003·427-021·······0002205014570028GP·002·067-121·······0010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `1A3·002·850-031·······` |
| brand_no | 22–25 | number | `0002` |
| _tbl | 26–28 | number | `205` |
| part_gen_art_no | 29–33 | number | `01457` |
| seq_no | 34–36 | number | `002` |
| part_no | 37–58 | text | `8GP·002·067-121·······` |
| quantity | 59–61 | number | `001` |
| delete_flag | 62–62 | number | `0` |

## Table 206 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\206.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5
012345678901234567890123456789012345678901234567890
190136················0001206········010010PI_20200
190820················0001206········010010PI_20200
190821················0001206········010010PI_20200
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190136················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `206` |
| _reserved | 29–33 | text | `·····` |
| country_code | 34–36 | text | `···` |
| sort_no | 37–38 | number | `01` |
| inf_type | 39–41 | number | `001` |
| first_page | 42–42 | number | `0` |
| txt_mod_no | 43–48 | text | `PI_202` |
| exclude | 49–49 | number | `0` |
| delete_flag | 50–50 | number | `0` |

## Table 207 (207_input_files)

Sample file: `M:\TECDOC_DATA\207_input_files\207.0002` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7    
012345678901234567890123456789012345678901234567890123456789012345678901234
1A3·002·850-001·······0002207···E1·14578···························00000010
1A3·002·850-001·······0002207···E1·24542···························00000020
1A3·002·850-031·······0002207···E1·14578···························00000010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `1A3·002·850-001·······` |
| brand_no | 22–25 | number | `0002` |
| _tbl | 26–28 | number | `207` |
| country_code | 29–31 | text | `···` |
| trade_no | 32–66 | text | `E1·14578···························` |
| exclude | 67–67 | number | `0` |
| first_page | 68–68 | number | `0` |
| sort_no | 69–73 | number | `00001` |
| delete_flag | 74–74 | number | `0` |

## Table 208 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\208.0014` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6        
012345678901234567890123456789012345678901234567890123456789012345678
AUDI-80B3-FB001·······0014208···0000100100021119·················0010
AUDI-80B3-FB001·······0014208···0000100205671····················0010
AUDI-80B3-FB001·······0014208···000010030583·····················0010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `AUDI-80B3-FB001·······` |
| brand_no | 22–25 | number | `0014` |
| _tbl | 26–28 | number | `208` |
| _reserved | 29–31 | text | `···` |
| seq_no | 32–36 | number | `00001` |
| sort_no | 37–39 | number | `001` |
| crit_no | 40–43 | number | `0002` |
| crit_val | 44–63 | text | `1119················` |
| _reserved | 64–64 | text | `·` |
| seq_no1 | 65–67 | number | `001` |
| delete_flag | 68–68 | number | `0` |

## Table 209 (209_input_files)

Sample file: `M:\TECDOC_DATA\209_input_files\209.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4       
012345678901234567890123456789012345678901234567
190136················0001209····401906414047400
190820················0001209····401906474707900
190821················0001209····401906474709300
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190136················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `209` |
| country_code | 29–31 | text | `···` |
| gtin | 32–45 | text | `·4019064140474` |
| exclude | 46–46 | number | `0` |
| delete_flag | 47–47 | number | `0` |

## Table 210 (210_input_files)

Sample file: `M:\TECDOC_DATA\210_input_files\210.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6      
0123456789012345678901234567890123456789012345678901234567890123456
190136················0001210········001046816··················100
190136················0001210········00205323···················000
190136················0001210········00301240,3·················100
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190136················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `210` |
| _reserved | 29–33 | text | `·····` |
| country_code | 34–36 | text | `···` |
| sort_no | 37–39 | number | `001` |
| crit_no | 40–43 | number | `0468` |
| crit_val | 44–63 | text | `16··················` |
| first_page | 64–64 | number | `1` |
| exclude | 65–65 | number | `0` |
| delete_flag | 66–66 | number | `0` |

## Table 211 (211_input_files)

Sample file: `M:\TECDOC_DATA\211_input_files\211.0001` | table no. at 26–28, brand OK

```
0         1         2         3    
01234567890123456789012345678901234
190136················0001211015040
190820················0001211015040
190821················0001211015040
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190136················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `211` |
| gen_art_no | 29–33 | number | `01504` |
| delete_flag | 34–34 | number | `0` |

## Table 212 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\212.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5   
012345678901234567890123456789012345678901234567890123
190136················0001212···0000100025001201806180
190820················0001212···0000100010001201806180
190821················0001212···0000100010001201806180
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190136················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `212` |
| country_code | 29–31 | text | `···` |
| quant_unit | 32–36 | number | `00001` |
| quant_per_unit | 37–41 | number | `00025` |
| art_stat | 42–44 | number | `001` |
| status_dat | 45–52 | number | `20180618` |
| delete_flag | 53–53 | number | `0` |

## Table 213 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\213.0010` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6
0123456789012345678901234567890123456789012345678901234567890
006.553···············0010213···0013864CT··················00
030.793···············0010213···0013864CT··················00
036.164···············0010213···0013864CT··················00
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `006.553···············` |
| brand_no | 22–25 | number | `0010` |
| _tbl | 26–28 | number | `213` |
| country_code | 29–31 | text | `···` |
| sort_no | 32–34 | number | `001` |
| crit_no | 35–38 | number | `3864` |
| crit_val | 39–58 | text | `CT··················` |
| first_page | 59–59 | number | `0` |
| exclude | 60–60 | number | `0` |

## Table 214 (TEMP)

Sample file: `none` | -

All files are empty.

## Table 215 (TEMP)

Sample file: `none` | -

All files are empty.

## Table 216 (TEMP)

Sample file: `none` | -

All files are empty.

## Table 217 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\217.0002` | table no. at 26–28, brand OK

```
0         1         2         3         4         5
012345678901234567890123456789012345678901234567890
8LP·366·900-001·······00022170010002589900325500000
8LP·366·900-001·······00022170020002589900325500000
8LP·366·900-001·······00022170030002589900325500010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `8LP·366·900-001·······` |
| brand_no | 22–25 | number | `0002` |
| _tbl | 26–28 | number | `217` |
| seq_no | 29–31 | number | `001` |
| doc_no | 32–40 | number | `000258990` |
| doc_type | 41–42 | number | `03` |
| lang_no | 43–45 | number | `255` |
| coord_no | 46–49 | number | `0000` |
| delete_flag | 50–50 | number | `0` |

## Table 218 (TEMP)

Sample file: `none` | -

All files are empty.

## Table 222 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\222.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8  
01234567890123456789012345678901234567890123456789012345678901234567890123456789012
21091·················0001222·······001001190841················00102064··········0
25707·················0001222·······00100125706·················00100013··········0
25708·················0001222·······00100125706·················00100013··········0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `21091·················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `222` |
| lnk_type | 29–29 | number | `·` |
| lnk_val | 30–35 | number | `······` |
| seq_no | 36–38 | number | `001` |
| sort_no | 39–41 | number | `001` |
| acc_art_no | 42–63 | text | `190841················` |
| quantity | 64–66 | number | `001` |
| acc_gen_art_no | 67–71 | number | `02064` |
| _reserved | 72–72 | text | `·` |
| term_no | 73–81 | number | `·········` |
| delete_flag | 82–82 | number | `0` |

## Table 228 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\228.0032` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6      
0123456789012345678901234567890123456789012345678901234567890123456
105·807···············0032228···0010010010100HA··················00
105·807···············0032228···00100100205670···················00
105·807···············0032228···0020010010100HA··················00
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `105·807···············` |
| brand_no | 22–25 | number | `0032` |
| _tbl | 26–28 | number | `228` |
| country_code | 29–31 | text | `···` |
| seq_no1 | 32–34 | number | `001` |
| sort_no1 | 35–37 | number | `001` |
| seq_no | 38–40 | number | `001` |
| crit_no | 41–44 | number | `0100` |
| crit_val | 45–64 | text | `HA··················` |
| exclude | 65–65 | number | `0` |
| delete_flag | 66–66 | number | `0` |

## Table 231 (231_input_files)

Sample file: `M:\TECDOC_DATA\231_input_files\231.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789
······················0001231000100000255SPIDAN_LOGO_0001_COMP·········002005···········05·········0············································································································································································································································································································
······················0001231000100002255190840A·······················001001···········03·········0············································································································································································································································································································
······················0001231000100003255190840B·······················001001···········03·········0············································································································································································································································································································
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `231` |
| doc_no | 29–37 | number | `000100000` |
| lang_no | 38–40 | number | `255` |
| doc_name | 41–70 | text | `SPIDAN_LOGO_0001_COMP·········` |
| doc_content_type | 71–73 | number | `002` |
| doc_term_norm | 74–76 | number | `005` |
| width | 77–80 | number | `····` |
| height | 81–84 | number | `····` |
| colors | 85–87 | number | `···` |
| doc_type | 88–89 | number | `05` |
| term_no | 90–98 | number | `·········` |
| delete_flag | 99–99 | number | `0` |
| url | 100–399 | text | `············································································································································································································································································································` |

## Table 232 (232_input_files)

Sample file: `M:\TECDOC_DATA\232_input_files\232.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4      
01234567890123456789012345678901234567890123456
190136················000123201···0000100043030
190136················000123202···0000100044030
190820················000123201···0000100065030
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `190136················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `232` |
| sort_no | 29–30 | number | `01` |
| country_code | 31–33 | text | `···` |
| exclude | 34–34 | number | `0` |
| doc_no | 35–43 | number | `000100043` |
| doc_type | 44–45 | number | `03` |
| delete_flag | 46–46 | number | `0` |

## Table 233 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\233.0002` | table no. at 4–6

```
0         1         2         3         4     
0123456789012345678901234567890123456789012345
0002233000247376030000000255100200148013302430
0002233000247376030001000255101330187024802370
0002233000247376030002000255102490181034702380
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `0002` |
| _tbl | 4–6 | number | `233` |
| doc_no | 7–15 | number | `000247376` |
| doc_type | 16–17 | number | `03` |
| coord_no | 18–21 | number | `0000` |
| seq_no | 22–24 | number | `000` |
| lang_no | 25–27 | number | `255` |
| type | 28–28 | number | `1` |
| x1 | 29–32 | number | `0020` |
| y1 | 33–36 | number | `0148` |
| x2 | 37–40 | number | `0133` |
| y2 | 41–44 | number | `0243` |
| delete_flag | 45–45 | number | `0` |

## Table 301 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\301.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         
012345678901234567890123456789012345678901234567890123456789
······················9999301010000100101·······010000179870
······················9999301010000200101·······020000179880
······················99993010100003001020100002060000179890
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `301` |
| node_id | 29–35 | number | `0100001` |
| tree_typ_no | 36–38 | number | `001` |
| level | 39–40 | number | `01` |
| node_parent_i | 41–47 | number | `·······` |
| sort_no | 48–49 | number | `01` |
| term_no | 50–58 | number | `000017987` |
| gen_art_ok | 59–59 | number | `0` |

## Table 302 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\302.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4  
0123456789012345678901234567890123456789012
······················999930201000250100074
······················999930201000250200663
······················999930201000250301355
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `302` |
| node_id | 29–35 | number | `0100025` |
| sort_no | 36–37 | number | `01` |
| gen_art_no | 38–42 | number | `00074` |

## Table 304 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\304.dat` | table no. at 4–6

```
0         1         2         3         4     
0123456789012345678901234567890123456789012345
99993040100057050300010620300·················
999930401000620018500105695···················
9999304010009108119001059640··················
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `304` |
| node_id | 7–13 | number | `0100057` |
| gen_art_no | 14–18 | number | `05030` |
| sort_no | 19–21 | number | `001` |
| crit_no | 22–25 | number | `0620` |
| crit_val | 26–45 | text | `300·················` |

## Table 305 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\305.dat` | table no. at 4–6

```
0         1         2         3         4         
01234567890123456789012345678901234567890123456789
99993050002000010152TECDOC_SC_KAROSSERIE_G.GIF····
99993050003000010153TECDOC_SC_MOTOR_G.GIF·········
99993050004000010154TECDOC_SC_KUPPLUNG_G.GIF······
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| table_no | 4–6 | number | `305` |
| qs_id | 7–10 | number | `0002` |
| term_no | 11–19 | number | `000010152` |
| doc_name | 20–49 | text | `TECDOC_SC_KAROSSERIE_G.GIF····` |

## Table 306 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\306.dat` | table no. at 4–6

```
0         1      
01234567890123456
99993060010002001
99993060010003002
99993060010004003
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `306` |
| tree_typ_no | 7–9 | number | `001` |
| qs_id | 10–13 | number | `0002` |
| sort_no | 14–16 | number | `001` |

## Table 307 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\307.dat` | table no. at 4–6

```
0         1         2   
012345678901234567890123
999930700100020100001001
999930700100020100685002
999930700100030100002001
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `307` |
| tree_typ_no | 7–9 | number | `001` |
| qs_id | 10–13 | number | `0002` |
| node_id | 14–20 | number | `0100001` |
| sort_no | 21–23 | number | `001` |

## Table 320 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\320.dat` | table no. at 4–6

```
0         1         2         3         4
01234567890123456789012345678901234567890
999932000001000540087····0000031911100000
999932000002000580087····0000048191110000
999932000004003760024····0000042331110000
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `320` |
| gen_art_no | 7–11 | number | `00001` |
| norm_term_no | 12–16 | number | `00054` |
| ass_grp_no | 17–20 | number | `0087` |
| usage_no | 21–24 | number | `····` |
| term_no | 25–33 | number | `000003191` |
| ok_pc | 34–34 | number | `1` |
| ok_cv | 35–35 | number | `1` |
| ok_eng | 36–36 | number | `0` |
| ok_universal | 37–37 | number | `0` |
| ok_ind | 38–38 | number | `0` |
| delete_flag | 39–39 | number | `0` |
| ok_axle | 40–40 | number | `0` |

## Table 323 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\323.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4  
0123456789012345678901234567890123456789012
······················999932300054000007311
······················999932300057000007312
······················999932300058000007313
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `323` |
| norm_term_no | 29–33 | number | `00054` |
| term_no | 34–42 | number | `000007311` |

## Table 324 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\324.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················99993240002000003025
······················99993240005000003026
······················99993240007000003027
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `324` |
| ass_grp_no | 29–32 | number | `0002` |
| term_no | 33–41 | number | `000003025` |

## Table 325 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\325.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················99993250001000008503
······················99993250003000008504
······················99993250004000008505
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `325` |
| usage_no | 29–32 | number | `0001` |
| term_no | 33–41 | number | `000008503` |

## Table 327 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\327.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789
······················999932700004008004Power·generator·············································
······················999932700004011004Electric·generator··········································
······················999932700005005004Joint·set,·drive·shaft······································
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `327` |
| gen_art_no | 29–33 | number | `00004` |
| seq_no | 34–36 | number | `008` |
| lang_no | 37–39 | number | `004` |
| term | 40–99 | text | `Power·generator·············································` |

## Table 328 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 329 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 330 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 331 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\331.dat` | table no. at 4–6

```
0         1         2 
0123456789012345678901
9999331000010001000611
9999331000010002006811
9999331000010003020901
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `331` |
| gen_art_no | 7–11 | number | `00001` |
| sort_no | 12–15 | number | `0001` |
| crit_no | 16–19 | number | `0006` |
| usage | 20–20 | number | `1` |
| only_article | 21–21 | number | `1` |

## Table 332 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\332.dat` | table no. at 4–6

```
0         1        
0123456789012345678
99993320000100401··
999933200001004010·
9999332000010040112
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `332` |
| gen_art_no | 7–11 | number | `00001` |
| crit_no | 12–15 | number | `0040` |
| crit_val | 16–18 | text | `1··` |

## Table 333 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\333.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1        
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678
9999333000605000001^[1-9][0-9]{0,3}([\,][1-9]{1,1}){0,1}$|^[0]([\,][1-9]{1,1}){1,1}$···································
9999333000605000002^[1-9][0-9]{0,3}([\,][1-9]{1,1}){0,1}$|^[0]([\,][1-9]{1,1}){1,1}$···································
9999333000605000004^[1-9][0-9]{0,3}([\,][1-9]{1,1}){0,1}$|^[0]([\,][1-9]{1,1}){1,1}$···································
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `333` |
| crit_no | 7–10 | number | `0006` |
| crit_no_type | 11–13 | text | `050` |
| gen_art_no | 14–18 | number | `00001` |
| constraint | 19–118 | text | `^[1-9][0-9]{0,3}([\,][1-9]{1,1}){0,1}$|^[0]([\,][1-9]{1,1}){1,1}$···································` |

## Table 334 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 335 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\335.dat` | table no. at 4–6

```
0         1         2         3  
012345678901234567890123456789012
999933500001000100000001200100060
999933500001000100000001201800680
999933500001000200000001300101000
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `335` |
| genart_no | 7–11 | number | `00001` |
| sorting_block_no | 12–15 | number | `0001` |
| term_no | 16–24 | number | `000000012` |
| sort_no | 25–27 | number | `001` |
| crit_no | 28–31 | number | `0006` |
| _reserved | 32–32 | number | `0` |

## Table 340 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\340.dat` | table no. at 4–6

```
0         1    
012345678901234
999934000001001
999934000001002
999934000001003
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `340` |
| gen_art_no | 7–11 | number | `00001` |
| engine_type | 12–14 | text | `001` |

## Table 400 (400_input_files)

Sample file: `M:\TECDOC_DATA\400_input_files\400.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5     
01234567890123456789012345678901234567890123456789012345
24297·················0001400000050020000000010000000010
24779·················0001400000130020000000010000000010
24780·················0001400000130020000000010000000010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `24297·················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `400` |
| gen_art_no | 29–33 | number | `00005` |
| lnk_target_type | 34–36 | number | `002` |
| lnk_target_no | 37–45 | number | `000000001` |
| seq_no | 46–54 | number | `000000001` |
| delete_flag | 55–55 | number | `0` |

## Table 401 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\401.0002` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7 
012345678901234567890123456789012345678901234567890123456789012345678901
9XW·178·878-231·······00024010029800200000050400000000201···0011M0010300
9XW·197·765-161·······00024010029800200000050400000000101···0011M0010300
9XW·358·053-161·······00024010029800200000050400000000101···0011M0010300
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `9XW·178·878-231·······` |
| brand_no | 22–25 | number | `0002` |
| _tbl | 26–28 | number | `401` |
| gen_art_no | 29–33 | number | `00298` |
| lnk_target_type | 34–36 | number | `002` |
| lnktarget_no | 37–45 | number | `000000504` |
| seq_no | 46–54 | number | `000000002` |
| sort_no | 55–56 | number | `01` |
| country_code | 57–59 | text | `···` |
| inf_type | 60–62 | number | `001` |
| first_page | 63–63 | number | `1` |
| txt_mod_no | 64–69 | text | `M00103` |
| exclude | 70–70 | number | `0` |
| delete_flag | 71–71 | number | `0` |

## Table 403 (TEMP)

Sample file: `none` | -

All files are empty.

## Table 404 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\404.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5     
01234567890123456789012345678901234567890123456789012345
24297·················0001404000050020000000010000000010
24779·················0001404000130020000000010000000030
24780·················0001404000130020000000010000000020
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `24297·················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `404` |
| gen_art_no | 29–33 | number | `00005` |
| lnk_target_type | 34–36 | number | `002` |
| lnk_target_no | 37–45 | number | `000000001` |
| sort_no | 46–54 | number | `000000001` |
| delete_flag | 55–55 | number | `0` |

## Table 410 (410_input_files)

Sample file: `M:\TECDOC_DATA\410_input_files\410.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8       
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567
24297·················0001410000050020000000010000000010010100RS··················1···00
24297·················0001410000050020000000010000000010020100VL··················1···00
24297·················0001410000050020000000010000000010030100VR··················1···00
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `24297·················` |
| brand_no | 22–25 | number | `0001` |
| _tbl | 26–28 | number | `410` |
| gen_art_no | 29–33 | number | `00005` |
| lnk_target_type | 34–36 | number | `002` |
| lnk_target_no | 37–45 | number | `000000001` |
| seq_no | 46–54 | number | `000000001` |
| sort_no | 55–57 | number | `001` |
| crit_no | 58–61 | number | `0100` |
| crit_val | 62–81 | text | `RS··················` |
| first_page | 82–82 | number | `1` |
| country_code | 83–85 | text | `···` |
| exclude | 86–86 | number | `0` |
| delete_flag | 87–87 | number | `0` |

## Table 432 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\432.0010` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7  
0123456789012345678901234567890123456789012345678901234567890123456789012
822.630···············001043200027014000035501000000001···010010378620200
822.640···············001043200027014000035501000000001···010010378620200
906.690···············001043200042014000035501000000001···010010378620200
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| art_no | 0–21 | text | `822.630···············` |
| brand_no | 22–25 | number | `0010` |
| _tbl | 26–28 | number | `432` |
| gen_art_no | 29–33 | number | `00027` |
| lnk_target_type | 34–36 | number | `014` |
| lnk_target_no | 37–45 | number | `000035501` |
| seq_no | 46–54 | number | `000000001` |
| country_code | 55–57 | text | `···` |
| sort_no | 58–59 | number | `01` |
| doc_no | 60–68 | number | `001037862` |
| doc_type | 69–70 | number | `02` |
| exclude | 71–71 | number | `0` |
| delete_flag | 72–72 | number | `0` |

## Table 532 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\532.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0   
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123
······················99995320000000540352800095320000541963091984120030020063····0085····03780006000010
······················99995320000000550352800275320000551963091984120060020063····0085····03780006000010
······················99995320000000560352800395320000561963091984120040020063····0085····03780006000010
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `532` |
| n_typ_no | 29–37 | number | `000000054` |
| k_mod_no | 38–42 | number | `03528` |
| sort_no | 43–46 | number | `0009` |
| c_term_no | 47–55 | number | `532000054` |
| mod_y_from | 56–61 | number | `196309` |
| mod_y_to | 62–67 | number | `198412` |
| body_type | 68–70 | number | `003` |
| eng_type | 71–73 | number | `002` |
| kw_from | 74–77 | number | `0063` |
| kw_to | 78–81 | number | `····` |
| hp_from | 82–85 | number | `0085` |
| hp_to | 86–89 | number | `····` |
| ccm_tech | 90–94 | number | `03780` |
| tonnage | 95–99 | number | `00600` |
| axle_config | 100–102 | number | `001` |
| delete_flag | 103–103 | number | `0` |

## Table 533 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\533.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················9999533000000054IL·0
······················9999533000000055IL·0
······················9999533000000056IL·0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `533` |
| n_typ_no | 29–37 | number | `000000054` |
| country_code | 38–40 | text | `IL·` |
| exclude | 41–41 | number | `0` |

## Table 534 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\534.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5  
01234567890123456789012345678901234567890123456789012
······················9999534000009063IL·······201305
······················9999534000013120IL·201101······
······················9999534000017990IL·201208······
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `534` |
| n_typ_no | 29–37 | number | `000009063` |
| country_code | 38–40 | text | `IL·` |
| mod_y_from | 41–46 | number | `······` |
| mod_y_to | 47–52 | number | `201305` |

## Table 535 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\535.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0         1     
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345
······················9999535000000054001001LP·608······················································196309198412
······················9999535000000054002002LPL·608·····················································196309198412
······················9999535000000055001001LPK·608·····················································196309198412
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `535` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `001` |
| sort_no | 41–43 | number | `001` |
| term | 44–103 | text | `LP·608······················································` |
| mod_y_from | 104–109 | number | `196309` |
| mod_y_to | 110–115 | number | `198412` |

## Table 536 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\536.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4    
012345678901234567890123456789012345678901234
······················9999536000000054001IL·0
······················9999536000000054002IL·0
······················9999536000000055001IL·0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `536` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `001` |
| country_code | 41–43 | text | `IL·` |
| exclude | 44–44 | number | `0` |

## Table 537 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\537.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6    
01234567890123456789012345678901234567890123456789012345678901234
······················999953700000005400000116556196409·········0
······················999953700000005400000216555196409·········0
······················999953700000005400000306028196910197710···0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `537` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `000` |
| seq_no | 41–43 | number | `001` |
| eng_no | 44–48 | number | `16556` |
| mod_y_from | 49–54 | number | `196409` |
| mod_y_to | 55–60 | number | `······` |
| country_code | 61–63 | text | `···` |
| exclude | 64–64 | number | `0` |

## Table 538 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\538.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4     
0123456789012345678901234567890123456789012345
······················999953800000005400000156
······················999953800000005400000157
······················999953800000005400000158
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `538` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `000` |
| man_id_no | 41–45 | number | `00156` |

## Table 539 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\539.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         
01234567890123456789012345678901234567890123456789
······················999953900001251200096825VN·0
······················999953900001278600085146ZA·0
······················999953900001470600037642A··0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `539` |
| n_typ_no | 29–37 | number | `000012512` |
| n_typ_sub_no | 38–40 | number | `000` |
| man_id_no | 41–45 | number | `96825` |
| country_code | 46–48 | text | `VN·` |
| exclude | 49–49 | number | `0` |

## Table 540 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\540.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4        
0123456789012345678901234567890123456789012345678
······················99995400000000540000124···0
······················99995400000000550000124···0
······················99995400000000560000124···0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `540` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `000` |
| seq_no | 41–42 | number | `01` |
| volt | 43–44 | number | `24` |
| country_code | 45–47 | text | `···` |
| exclude | 48–48 | number | `0` |

## Table 541 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\541.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         
012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789
99995410000100007403908······························541000001·····················0011975051994080001540000152000020750
99995410000200007403908······························541000002·····················0021975051994080001910000160000020750
99995410000300007403908······························541000003·····················0031975051994080002140000160000020750
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `541` |
| driv_cab_no | 7–11 | number | `00001` |
| man_no | 12–17 | number | `000074` |
| k_mod_no | 18–22 | number | `03908` |
| cab_design | 23–52 | text | `······························` |
| c_term_no | 53–61 | number | `541000001` |
| _reserved | 62–82 | text | `·····················` |
| size | 83–85 | number | `001` |
| mod_y_from | 86–91 | number | `197505` |
| mod_y_to | 92–97 | number | `199408` |
| length | 98–104 | number | `0001540` |
| height | 105–111 | number | `0001520` |
| width | 112–118 | number | `0002075` |
| delete_flag | 119–119 | number | `0` |

## Table 542 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\542.dat` | table no. at 26–28, brand OK

```
0         1         2         3       
01234567890123456789012345678901234567
······················999954200001IL·0
······················999954200002IL·0
······················999954200003IL·0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `542` |
| driv_cab_no | 29–33 | number | `00001` |
| country_code | 34–36 | text | `IL·` |
| exclude | 37–37 | number | `0` |

## Table 543 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\543.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6   
0123456789012345678901234567890123456789012345678901234567890123
······················99995430000000540000100024196910197710···0
······················99995430000000540000200023196910197710···0
······················99995430000000550000100024196910197710···0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `543` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `000` |
| seq_no | 41–42 | number | `01` |
| driv_cab_no | 43–47 | number | `00024` |
| mod_y_from | 48–53 | number | `196910` |
| mod_y_to | 54–59 | number | `197710` |
| country_code | 60–62 | text | `···` |
| exclude | 63–63 | number | `0` |

## Table 544 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 545 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 546 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 550 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\550.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5     
01234567890123456789012345678901234567890123456789012345
······················999955000000005400001003200001···0
······················999955000000005400002003600001···0
······················999955000000005400003004200001···0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `550` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `000` |
| seq_no | 41–42 | number | `01` |
| wheel_base | 43–48 | number | `003200` |
| axle_pos | 49–51 | number | `001` |
| country_code | 52–54 | text | `···` |
| exclude | 55–55 | number | `0` |

## Table 551 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\551.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5  
01234567890123456789012345678901234567890123456789012
······················999955100000005400001001004···0
······················999955100000005400002001005···0
······················999955100000005400003020005···0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| _reserved | 0–21 | text | `······················` |
| brand_no | 22–25 | number | `9999` |
| _tbl | 26–28 | number | `551` |
| n_typ_no | 29–37 | number | `000000054` |
| n_typ_sub_no | 38–40 | number | `000` |
| seq_no | 41–42 | number | `01` |
| susp_type | 43–45 | number | `001` |
| axle_pos | 46–48 | number | `004` |
| country_code | 49–51 | text | `···` |
| exclude | 52–52 | number | `0` |

## Table 552 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 553 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.

## Table 554 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\554.dat` | table no. at 4–6

```
0         1         2         3        
012345678901234567890123456789012345678
999955437640000024AE45BF··············0
999955407806000024E08·················0
999955407805000024E10·················0
```

| column | positions | type | value in line 1 |
|---|---|---|---|
| brand_no | 0–3 | number | `9999` |
| _tbl | 4–6 | number | `554` |
| man_id_no | 7–11 | number | `37640` |
| man_no | 12–17 | number | `000024` |
| man_id | 18–37 | text | `AE45BF··············` |
| delete_flag | 38–38 | number | `0` |

## Table 555 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.
