# SBP Final Product Data Quality Audit

## Scope

Audited `SBP_Verified_Product_Master.csv`, `SBP_Product_Verification_Report.md`, the 23 catalogue PDFs in `C:\Users\Lenovo\Downloads\SBP Products catalogues`, and all image files in `Assets/SBP Products`. The catalogue PDFs total 544 pages. The original PDFs, images, `product-list.csv`, classification CSV, and verified master were not modified.

## Record integrity

- Original product image files: 602.
- Master rows: 602, with 602 unique exact image filenames; every master filename exists in the image folder.
- `product-list.csv` records: 602.
- Manual review rows: 25 (all rows with `Needs Manual Verification`).
- Unmatched numeric codes: 20, separately listed in `SBP_Unmatched_Codes.csv`.

## Missing fields in the master

- Product name / collection name: blank for 23 rows. These are 20 unmatched numeric codes, two Infratop SVPU identifiers, and `Z401-3 (2)`.
- Category: no blank category cells. However, all 25 manual-review rows have only a provisional visual suggestion prefixed `Not verified`; these categories are not confirmed.
- Technical specifications: blank for 25 manual-review rows. No specifications were added for these products.
- PDF filename: blank for 22 rows; no dependable catalogue reference is recorded for them.
- PDF page number: blank for 23 rows; the ambiguous `Z401-3 (2)` candidate has a PDF but no safely confirmed page linkage in the master.
- The NYKA catalogue has no readable technical specification sheet; the master records that absence for matched NYKA products.

## Laminate title/specification conflict: client confirmation required

For `DFF 6001` through `DFF 6005`, `_Laminate 12MM.pdf` uses “LAMINATE 12MM” in its title/cover. The product pages list `1218 x 147 x 8 mm`. Both statements are preserved in the master. The source does not resolve whether the intended thickness is 8 mm or 12 mm; confirm the intended product thickness with the client before publishing.

## Unmatched numeric codes

`86`, `87`, `88`, `89`, `90`, `91`, `92`, `104`, `105`, `106`, `107`, `108`, `109`, `129`, `130`, `131`, `132`, `133`, `443`, `484`. The RISE catalogue contains designs RS-5041, RS-5061, RS-5064 and RS-5051, but does not map them to source codes 129-133. Its PDF is listed as a possible family candidate only; exact mapping and page numbers remain unresolved.

## Client confirmation required

1. Confirm product identity, name, category, and available specifications for the 20 unmatched numeric codes listed above.
2. Confirm which, if any, RISE carpet-tile designs correspond to codes 129-133; source-code mapping is absent.
3. Confirm the exact visual/product mapping for `Z305-6.webp`, `Z305-6 (2).webp`, and `Z401-3 (2).webp`; same-code candidates are visually ambiguous.
4. Confirm the product name and exact profile identity for `DARK MAHOGANY SVPU 08.webp` and `WINCHESTER OAK SVPU 09_08_07.webp`; the Infratop catalogue does not establish those exact identifiers.
5. Confirm the intended thickness for `DFF 6001`-`DFF 6005`: cover/title says 12 mm while product-page dimensions say 8 mm.

No missing product names or specifications have been inferred in this audit. Catalogue references in the manual-review CSV are possibilities only, not confirmed matches.
