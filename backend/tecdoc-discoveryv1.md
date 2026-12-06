# TecDoc delivery: M:/TECDOC_DATA

Database: E:/TECDOC/tecdoc.duckdb | mode: full (every line) | 516s

Supplier tables are one file per brand (`203.0001` = table 203, brand 1). Reference tables come as one `.dat` per table (no brand). TEMP holds supplier tables the move script didn't move.

| table | source | files | empty | MB | layout | record length (expected / seen) | header | in database |
|---|---|---|---|---|---|---|---|---|
| 001 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 58–58 | table no. at 4–6 | **no** |
| 005 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 146–146 | table no. at 4–6 | **no** |
| 010 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 71–71 | table no. at 26–28, brand OK | **no** |
| 012 | REFERENCE_DATA_520 | 1 | 0 | 62 | yes | 104 / 104–104 | table no. at 26–28, brand OK | yes (607530 rows) |
| 013 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 35–35 | table no. at 26–28, brand OK | **no** |
| 014 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 43–43 | table no. at 26–28, brand OK | **no** |
| 020 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 47 / 47–47 | table no. at 26–28, brand OK | yes (43 rows) |
| 030 | REFERENCE_DATA_520 | 1 | 0 | 10 | yes | 102 / 102–102 | table no. at 26–28, brand OK | yes (94836 rows) |
| 031 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 79–79 | table no. at 4–6 | **no** |
| 035 | TEMP | 1321 | 879 | 1105 | **no** | ? / 102–103 | table no. at 26–28, brand OK | **no** |
| 040 | TEMP | 1321 | 1 | 1 | **no** | ? / 448–448 | table no. at 4–6 | **no** |
| 042 | TEMP | 1321 | 2 | 0 | **no** | ? / 22–22 | table no. at 4–6 | **no** |
| 043 | TEMP | 1321 | 1312 | 0 | **no** | ? / 451–451 | table no. at 4–6 | **no** |
| 050 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 59 / 59–59 | table no. at 4–6 | yes (4732 rows) |
| 051 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 43 / 43–43 | table no. at 26–28, brand OK | yes (584 rows) |
| 052 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 48 / 48–48 | table no. at 26–28, brand OK | yes (17700 rows) |
| 053 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 59–59 | table no. at 4–6 | **no** |
| 100 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 40 / 40–40 | table no. at 4–6 | yes (7336 rows) |
| 103 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 39–39 | table no. at 26–28, brand OK | **no** |
| 110 | REFERENCE_DATA_520 | 1 | 0 | 1 | yes | 47 / 47–47 | table no. at 4–6 | yes (23592 rows) |
| 115 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 25–25 | table no. at 4–6 | **no** |
| 120 | REFERENCE_DATA_520 | 1 | 0 | 2 | yes | 107 / 107–107 | table no. at 4–6 | yes (22185 rows) |
| 121 | REFERENCE_DATA_520 | 1 | 0 | 6 | **no** | ? / 129–129 | table no. at 26–28, brand OK | **no** |
| 122 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 42–42 | table no. at 26–28, brand OK | **no** |
| 124 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 88–88 | table no. at 26–28, brand OK | **no** |
| 125 | REFERENCE_DATA_520 | 1 | 0 | 4 | **no** | ? / 62–62 | table no. at 26–28, brand OK | **no** |
| 140 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 30–30 | table no. at 4–6 | **no** |
| 143 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 29–29 | table no. at 4–6 | **no** |
| 144 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 56–56 | table no. at 26–28, brand OK | **no** |
| 145 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 55–55 | table no. at 26–28, brand OK | **no** |
| 146 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 24–24 | table no. at 4–6 | **no** |
| 147 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 50–50 | table no. at 26–28, brand OK | **no** |
| 155 | REFERENCE_DATA_520 | 1 | 0 | 12 | **no** | ? / 263–263 | table no. at 4–6 | **no** |
| 156 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 15–15 | table no. at 4–6 | **no** |
| 160 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 121–121 | table no. at 4–6 | **no** |
| 161 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 39–39 | table no. at 4–6 | **no** |
| 162 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 163 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 38–38 | table no. at 4–6 | **no** |
| 164 | REFERENCE_DATA_520 | 1 | 0 | 2 | **no** | ? / 46–46 | table no. at 4–6 | **no** |
| 180 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 30–30 | table no. at 4–6 | **no** |
| 200 | 200_input_files | 1386 | 559 | 516 | yes | 53 / 53–53 | table no. at 26–28, brand OK | yes (9766599 rows) |
| 201 | TEMP | 1321 | 1321 | 0 | **no** | ? / - | - | **no** |
| 202 | TEMP | 1321 | 785 | 146 | **no** | ? / 34–34 | table no. at 26–28, brand OK | **no** |
| 203 | 203_input_files | 1386 | 606 | 14520 | yes | 71 / 71–71 | table no. at 26–28, brand OK | yes (206444403 rows) |
| 204 | 204_input_files | 1383 | 928 | 14 | yes | 61 / 61–61 | table no. at 26–28, brand OK | yes (237486 rows) |
| 205 | 205_input_files | 1359 | 985 | 205 | **no** | ? / 63–63 | table no. at 26–28, brand OK | **no** |
| 206 | TEMP | 1321 | 1061 | 99 | **no** | ? / 51–51 | table no. at 26–28, brand OK | **no** |
| 207 | 207_input_files | 1327 | 957 | 263 | yes | 75 / 75–75 | table no. at 26–28, brand OK | yes (3475748 rows) |
| 208 | TEMP | 1321 | 1305 | 16 | **no** | ? / 69–69 | table no. at 26–28, brand OK | **no** |
| 209 | 209_input_files | 1355 | 721 | 299 | yes | 48 / 48–48 | table no. at 26–28, brand OK | yes (6259031 rows) |
| 210 | 210_input_files | 1386 | 566 | 2643 | yes | 67 / 67–67 | table no. at 26–28, brand OK | yes (39739286 rows) |
| 211 | 211_input_files | 1368 | 554 | 354 | yes | 35 / 35–35 | table no. at 26–28, brand OK | yes (9971113 rows) |
| 212 | TEMP | 1321 | 534 | 521 | **no** | ? / 54–54 | table no. at 26–28, brand OK | **no** |
| 213 | TEMP | 57 | 0 | 28 | **no** | ? / 61–61 | table no. at 26–28, brand OK | **no** |
| 214 | TEMP | 57 | 57 | 0 | **no** | ? / - | - | **no** |
| 215 | TEMP | 1321 | 1321 | 0 | **no** | ? / - | - | **no** |
| 216 | TEMP | 57 | 57 | 0 | **no** | ? / - | - | **no** |
| 217 | TEMP | 1321 | 1299 | 36 | **no** | ? / 51–51 | table no. at 26–28, brand OK | **no** |
| 218 | TEMP | 57 | 57 | 0 | **no** | ? / - | - | **no** |
| 222 | TEMP | 1321 | 1149 | 55 | **no** | ? / 83–83 | table no. at 26–28, brand OK | **no** |
| 228 | TEMP | 1321 | 1313 | 23 | **no** | ? / 67–67 | table no. at 26–28, brand OK | **no** |
| 231 | 231_input_files | 1368 | 0 | 6594 | yes | 400 / 400–400 | table no. at 26–28, brand OK | yes (16299507 rows) |
| 232 | 232_input_files | 1368 | 574 | 710 | yes | 47 / 47–47 | table no. at 26–28, brand OK | yes (15085347 rows) |
| 233 | TEMP | 1321 | 1296 | 40 | **no** | ? / 46–46 | table no. at 4–6 | **no** |
| 301 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 60–60 | table no. at 26–28, brand OK | **no** |
| 302 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 43–43 | table no. at 26–28, brand OK | **no** |
| 304 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 46–46 | table no. at 4–6 | **no** |
| 305 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 50–50 | table no. at 4–6 | **no** |
| 306 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 17–17 | table no. at 4–6 | **no** |
| 307 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 24–24 | table no. at 4–6 | **no** |
| 320 | REFERENCE_DATA_520 | 1 | 0 | 0 | yes | 41 / 41–41 | table no. at 4–6 | yes (11229 rows) |
| 323 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 43–43 | table no. at 26–28, brand OK | **no** |
| 324 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 42–42 | table no. at 26–28, brand OK | **no** |
| 325 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 42–42 | table no. at 26–28, brand OK | **no** |
| 327 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 100–100 | table no. at 26–28, brand OK | **no** |
| 328 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 329 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 330 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 331 | REFERENCE_DATA_520 | 1 | 0 | 4 | **no** | ? / 22–22 | table no. at 4–6 | **no** |
| 332 | REFERENCE_DATA_520 | 1 | 0 | 41 | **no** | ? / 19–19 | table no. at 4–6 | **no** |
| 333 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 119–119 | table no. at 4–6 | **no** |
| 334 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 335 | REFERENCE_DATA_520 | 1 | 0 | 5 | **no** | ? / 33–33 | table no. at 4–6 | **no** |
| 340 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 15–15 | table no. at 4–6 | **no** |
| 400 | 400_input_files | 1386 | 595 | 20117 | yes | 56 / 56–56 | table no. at 26–28, brand OK | yes (358894831 rows) |
| 401 | TEMP | 1321 | 1247 | 157 | **no** | ? / 72–72 | table no. at 26–28, brand OK | **no** |
| 403 | TEMP | 1321 | 1321 | 0 | **no** | ? / - | - | **no** |
| 404 | TEMP | 1321 | 1086 | 5368 | **no** | ? / 56–56 | table no. at 26–28, brand OK | **no** |
| 410 | 410_input_files | 1386 | 751 | 24783 | yes | 88 / 88–88 | table no. at 26–28, brand OK | yes (286330564 rows) |
| 432 | TEMP | 1321 | 1303 | 50 | **no** | ? / 73–73 | table no. at 26–28, brand OK | **no** |
| 532 | REFERENCE_DATA_520 | 1 | 0 | 2 | **no** | ? / 104–104 | table no. at 26–28, brand OK | **no** |
| 533 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 42–42 | table no. at 26–28, brand OK | **no** |
| 534 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 53–53 | table no. at 26–28, brand OK | **no** |
| 535 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 116–116 | table no. at 26–28, brand OK | **no** |
| 536 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 45–45 | table no. at 26–28, brand OK | **no** |
| 537 | REFERENCE_DATA_520 | 1 | 0 | 2 | **no** | ? / 65–65 | table no. at 26–28, brand OK | **no** |
| 538 | REFERENCE_DATA_520 | 1 | 0 | 2 | **no** | ? / 46–46 | table no. at 26–28, brand OK | **no** |
| 539 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 50–50 | table no. at 26–28, brand OK | **no** |
| 540 | REFERENCE_DATA_520 | 1 | 0 | 1 | **no** | ? / 49–49 | table no. at 26–28, brand OK | **no** |
| 541 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 120–120 | table no. at 4–6 | **no** |
| 542 | REFERENCE_DATA_520 | 1 | 0 | 0 | **no** | ? / 38–38 | table no. at 26–28, brand OK | **no** |
| 543 | REFERENCE_DATA_520 | 1 | 0 | 2 | **no** | ? / 64–64 | table no. at 26–28, brand OK | **no** |
| 544 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 545 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 546 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 550 | REFERENCE_DATA_520 | 1 | 0 | 3 | **no** | ? / 56–56 | table no. at 26–28, brand OK | **no** |
| 551 | REFERENCE_DATA_520 | 1 | 0 | 2 | **no** | ? / 53–53 | table no. at 26–28, brand OK | **no** |
| 552 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 553 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |
| 554 | REFERENCE_DATA_520 | 1 | 0 | 4 | **no** | ? / 39–39 | table no. at 4–6 | **no** |
| 555 | REFERENCE_DATA_520 | 1 | 1 | 0 | **no** | ? / - | - | **no** |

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 005 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\005.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4     
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345
9999005001000010257001122620261109·········001····································································································
9999005001000013748001122620261109·········001····································································································
9999005001000015527001032720270208·········001····································································································
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 010 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\010.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7
01234567890123456789012345678901234567890123456789012345678901234567890
······················9999010001000034643·000·················1········
······················9999010002000034644·000·················1········
······················9999010003000034645·000·················1········
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 014 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\014.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4  
0123456789012345678901234567890123456789012
······················999901401000002990BMP
······················999901402000002991PDF
······················999901403000002993JPG
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 035 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\035.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0  
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012
······················0001035A1····0010001Original-Lenkungsdämpfer·und·-Halterung·benutzen············0
······················0001035A1····0040001Use·original·damper·and·bracket·····························0
······················0001035A1····0060001Utiliser·l’amortisseur·de·direction·et·le·support·d’origine·0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 040 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\040.0001` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4       
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567
0001040GKN·(SPIDAN)····························GKN·Driveline·Service·GmbH··············Junkersring·63············································································D··53844···················Troisdorf·······································································+49·(0)·2241·9381300················································································www.gknautomotive.com·······································0010
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 042 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\042.0001` | table no. at 4–6

```
0         1         2 
0123456789012345678901
0001042···000100000050
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 043 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\043.0095` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890
0095043001IL·MAGNETI·MARELLI·························MARELLI·AFTERMARKET·ITALY·S.P.A.········Viale·Aldo·Borletti·61/63····································································20011···················Corbetta·(Milano)·······················Italy···································(39)·02·97227·977···(39)·02·97227·755···exportemea@marelli.com······································www.magnetimarelli-parts-and-services.com···················0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 122 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\122.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················9999122000000001IL·0
······················9999122000000003IL·0
······················9999122000000026IL·0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 124 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\124.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8       
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567
······················9999124000007964IL·······199712···································
······················9999124000015654IL·199310199409···································
······················9999124000016124IL·······201601···································
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 125 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\125.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6 
01234567890123456789012345678901234567890123456789012345678901
······················999912500000000100117476···············0
······················999912500000000300124254···············0
······················999912500000002600121663···············0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 140 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\140.dat` | table no. at 4–6

```
0         1         2         
012345678901234567890123456789
999914000001140000001141000001
999914000002140000002000000000
999914000003140000003000000000
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 143 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\143.dat` | table no. at 4–6

```
0         1         2        
01234567890123456789012345678
999914300001···00018C2·······
999914300002···0001183·······
999914300004···0001C123······
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 144 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\144.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5     
01234567890123456789012345678901234567890123456789012345
······················9999144000000003144000003000000000
······················9999144000000037144000037000000000
······················9999144000000049144000049000000000
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 145 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\145.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5    
0123456789012345678901234567890123456789012345678901234
······················9999145000000001···0001L08·······
······················9999145000000001···0002L68·······
······················9999145000000003···0001DZ1N······
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 146 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\146.dat` | table no. at 4–6

```
0         1         2   
012345678901234567890123
999914602101603146001603
999914602101604146001604
999914602101605146001605
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 147 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\147.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         
01234567890123456789012345678901234567890123456789
······················9999147001000004471147085312
······················9999147001000009698147085312
······················9999147001000009707147085312
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 155 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\155.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6         7         8         9         0         1         2         3         4         5         6  
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012
999915500150500003B18E····································································007000800095010908041000························01721·············0170·······012001026003····················05081000083500001···001······002······························00
999915500150500004C27A1···································································011801300161017724060900························02675·············0270·······013001026003····················04087000075000001···001003···002······························00
999915500150500005C32A····································································01470151020002052406····························03206·············0320·······013001026003····················04090000084000001···001······002······························00
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 156 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\156.dat` | table no. at 4–6

```
0         1    
012345678901234
999915619465BUR
999915619465CL·
999915619465IND
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 160 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\160.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         2
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890
999916000001KH·10008······················051730001198801······001019003001·····10000002································0
999916000002KH·10010······················051730002198801······001019003001·····10000003································0
999916000003KH·10010/3····················051730003198801······001019003001·····10000003································0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 161 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\161.dat` | table no. at 4–6

```
0         1         2         3        
012345678901234567890123456789012345678
999916100007···000130.06.542.010·······
999916100014···000120.10.546.059·······
999916100014···000220.10.546.009·······
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 164 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\164.dat` | table no. at 4–6

```
0         1         2         3         4     
0123456789012345678901234567890123456789012345
999916400000005400100105006004···············0
999916400000005400200104655005···············0
999916400000005400300205032004···············0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 180 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\180.dat` | table no. at 4–6

```
0         1         2         
012345678901234567890123456789
999918000200000065000101100080
999918000200000346600401100105
999918000200000346600500100110
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 206 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\206.0001` | table no. at 26–28, brand OK

```
0         1         2         3         4         5
012345678901234567890123456789012345678901234567890
190136················0001206········010010PI_20200
190820················0001206········010010PI_20200
190821················0001206········010010PI_20200
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 213 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\213.0010` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6
0123456789012345678901234567890123456789012345678901234567890
006.553···············0010213···0013864CT··················00
030.793···············0010213···0013864CT··················00
036.164···············0010213···0013864CT··················00
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 228 (TEMP)

Sample file: `M:\TECDOC_DATA\DataPackage_download\TEMP\228.0032` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6      
0123456789012345678901234567890123456789012345678901234567890123456
105·807···············0032228···0010010010100HA··················00
105·807···············0032228···00100100205670···················00
105·807···············0032228···0020010010100HA··················00
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 301 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\301.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         
012345678901234567890123456789012345678901234567890123456789
······················9999301010000100101·······010000179870
······················9999301010000200101·······020000179880
······················99993010100003001020100002060000179890
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 302 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\302.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4  
0123456789012345678901234567890123456789012
······················999930201000250100074
······················999930201000250200663
······················999930201000250301355
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 304 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\304.dat` | table no. at 4–6

```
0         1         2         3         4     
0123456789012345678901234567890123456789012345
99993040100057050300010620300·················
999930401000620018500105695···················
9999304010009108119001059640··················
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 305 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\305.dat` | table no. at 4–6

```
0         1         2         3         4         
01234567890123456789012345678901234567890123456789
99993050002000010152TECDOC_SC_KAROSSERIE_G.GIF····
99993050003000010153TECDOC_SC_MOTOR_G.GIF·········
99993050004000010154TECDOC_SC_KUPPLUNG_G.GIF······
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 306 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\306.dat` | table no. at 4–6

```
0         1      
01234567890123456
99993060010002001
99993060010003002
99993060010004003
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 307 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\307.dat` | table no. at 4–6

```
0         1         2   
012345678901234567890123
999930700100020100001001
999930700100020100685002
999930700100030100002001
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 324 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\324.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················99993240002000003025
······················99993240005000003026
······················99993240007000003027
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 325 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\325.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················99993250001000008503
······················99993250003000008504
······················99993250004000008505
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 327 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\327.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         
0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789
······················999932700004008004Power·generator·············································
······················999932700004011004Electric·generator··········································
······················999932700005005004Joint·set,·drive·shaft······································
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 332 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\332.dat` | table no. at 4–6

```
0         1        
0123456789012345678
99993320000100401··
999933200001004010·
9999332000010040112
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 333 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\333.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1        
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678
9999333000605000001^[1-9][0-9]{0,3}([\,][1-9]{1,1}){0,1}$|^[0]([\,][1-9]{1,1}){1,1}$···································
9999333000605000002^[1-9][0-9]{0,3}([\,][1-9]{1,1}){0,1}$|^[0]([\,][1-9]{1,1}){1,1}$···································
9999333000605000004^[1-9][0-9]{0,3}([\,][1-9]{1,1}){0,1}$|^[0]([\,][1-9]{1,1}){1,1}$···································
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 340 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\340.dat` | table no. at 4–6

```
0         1    
012345678901234
999934000001001
999934000001002
999934000001003
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 532 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\532.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0   
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123
······················99995320000000540352800095320000541963091984120030020063····0085····03780006000010
······················99995320000000550352800275320000551963091984120060020063····0085····03780006000010
······················99995320000000560352800395320000561963091984120040020063····0085····03780006000010
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 533 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\533.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4 
012345678901234567890123456789012345678901
······················9999533000000054IL·0
······················9999533000000055IL·0
······················9999533000000056IL·0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 534 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\534.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5  
01234567890123456789012345678901234567890123456789012
······················9999534000009063IL·······201305
······················9999534000013120IL·201101······
······················9999534000017990IL·201208······
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 535 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\535.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6         7         8         9         0         1     
01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345
······················9999535000000054001001LP·608······················································196309198412
······················9999535000000054002002LPL·608·····················································196309198412
······················9999535000000055001001LPK·608·····················································196309198412
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 536 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\536.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4    
012345678901234567890123456789012345678901234
······················9999536000000054001IL·0
······················9999536000000054002IL·0
······················9999536000000055001IL·0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 537 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\537.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6    
01234567890123456789012345678901234567890123456789012345678901234
······················999953700000005400000116556196409·········0
······················999953700000005400000216555196409·········0
······················999953700000005400000306028196910197710···0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 538 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\538.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4     
0123456789012345678901234567890123456789012345
······················999953800000005400000156
······················999953800000005400000157
······················999953800000005400000158
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 539 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\539.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         
01234567890123456789012345678901234567890123456789
······················999953900001251200096825VN·0
······················999953900001278600085146ZA·0
······················999953900001470600037642A··0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 540 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\540.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4        
0123456789012345678901234567890123456789012345678
······················99995400000000540000124···0
······················99995400000000550000124···0
······················99995400000000560000124···0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 541 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\541.dat` | table no. at 4–6

```
0         1         2         3         4         5         6         7         8         9         0         1         
012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789
99995410000100007403908······························541000001·····················0011975051994080001540000152000020750
99995410000200007403908······························541000002·····················0021975051994080001910000160000020750
99995410000300007403908······························541000003·····················0031975051994080002140000160000020750
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 542 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\542.dat` | table no. at 26–28, brand OK

```
0         1         2         3       
01234567890123456789012345678901234567
······················999954200001IL·0
······················999954200002IL·0
······················999954200003IL·0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 543 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\543.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5         6   
0123456789012345678901234567890123456789012345678901234567890123
······················99995430000000540000100024196910197710···0
······················99995430000000540000200023196910197710···0
······················99995430000000550000100024196910197710···0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 551 (REFERENCE_DATA_520)

Sample file: `M:\TECDOC_DATA\REFERENCE_DATA_520\551.dat` | table no. at 26–28, brand OK

```
0         1         2         3         4         5  
01234567890123456789012345678901234567890123456789012
······················999955100000005400001001004···0
······················999955100000005400002001005···0
······················999955100000005400003020005···0
```

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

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

**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.

## Table 555 (REFERENCE_DATA_520)

Sample file: `none` | -

All files are empty.
