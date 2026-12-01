# SBP Product Catalogue PDF Verification Report

## Scope and source location

The open project did not contain the requested `Original_Catalogues` folder. I inspected the neighboring folder `C:\Users\Lenovo\Downloads\SBP Products catalogues`, which contained 23 catalogue PDFs totaling 544 pages. All pages were text-extracted and visually reviewed in page contact sheets. Source PDFs, product images, `product-list.csv`, and `SBP_Product_Classification.csv` were not modified.

## Results

- Source image rows checked: 602
- Matched to a product/code-specific PDF page: 577
- Needs manual verification: 25
- Matched source rows by PDF: DYNA-E catalogue-1.pdf: 86, ECHO.pdf: 55, EVOKE 1.5 mm-1.pdf: 10, Laminate Harringbone.pdf: 5, Laminate V Groove .. (1).pdf: 6, Laminate flooring...pdf: 16, NEXA - E-Catalogue.pdf: 70, NYKA-E catalogue.pdf: 62, PVC FLOORING 3MM.pdf: 7, PVC Floor Plank DFF 2MM ....pdf: 8, PVC SQUARE TILES  1.5 MM DFF.pdf: 8, PVC SQUARE TILES 2 MM.pdf: 8, SPC Flooring...pdf: 10, Soffit Infratop - ceiling.pdf: 19, Tetra-E-Catalogue.pdf: 115, VOX WELO (1).pdf: 9, Vox soffit.pdf: 2, Zio-5-Zion.pdf: 79, _Laminate 12MM.pdf: 5

## Matched product families

- `151501`-`151510`: Panache EVOKE / Luxury Vinyl Plank, physical PDF pages 2-11.
- `4001-*` through `4011-*`: NEXA wallpaper collection, pages selected by printed code.
- `70101-*` through `70120-*`: TETRA wallpaper collection, pages selected by printed code. Parenthesized source filename variants remain separate rows and are linked only where the printed product code and visual pattern agree.
- `Z301-*` through `Z309-*`: NYKA wallpaper collection; `Z401-*` through `Z415-*`: DYNA; `Z501-*` through `Z515-*`: ZION; `Z901-*` through `Z913-*`: ECHO.
- DFF flooring codes are matched to code-labeled product pages across laminate, PVC plank/tile, and SPC PDFs. `DFF 5012`-`DFF 5016` image variants were visually distinguished: unsuffixed stone-look samples map to PVC square tile pages, while `(2)` wood-plank variants map to Laminate V Groove pages.
- VOX color/profile codes map to Welo ceiling/wall-panel pages or Infratop soffit-panel pages where the color/model is shown.

## Needs manual verification

Unmatched codes (no dependable product-code match):

`86`, `87`, `88`, `89`, `90`, `91`, `92`, `104`, `105`, `106`, `107`, `108`, `109`, `129`, `130`, `131`, `132`, `133`, `443`, `484`.

Other unresolved rows:

- 104 | 104.webp | No unambiguous product-code-to-catalogue match was found.
- 105 | 105.webp | No unambiguous product-code-to-catalogue match was found.
- 106 | 106.webp | No unambiguous product-code-to-catalogue match was found.
- 107 | 107.webp | No unambiguous product-code-to-catalogue match was found.
- 108 | 108.webp | No unambiguous product-code-to-catalogue match was found.
- 109 | 109.webp | No unambiguous product-code-to-catalogue match was found.
- 129 | 129.webp | No unambiguous product-code-to-catalogue match was found.
- 130 | 130.webp | No unambiguous product-code-to-catalogue match was found.
- 131 | 131.webp | No unambiguous product-code-to-catalogue match was found.
- 132 | 132.webp | No unambiguous product-code-to-catalogue match was found.
- 133 | 133.webp | No unambiguous product-code-to-catalogue match was found.
- 443 | 443.webp | No unambiguous product-code-to-catalogue match was found.
- 484 | 484.webp | No unambiguous product-code-to-catalogue match was found.
- 86 | 86.webp | No unambiguous product-code-to-catalogue match was found.
- 87 | 87.webp | No unambiguous product-code-to-catalogue match was found.
- 88 | 88.webp | No unambiguous product-code-to-catalogue match was found.
- 89 | 89.webp | No unambiguous product-code-to-catalogue match was found.
- 90 | 90.webp | No unambiguous product-code-to-catalogue match was found.
- 91 | 91.webp | No unambiguous product-code-to-catalogue match was found.
- 92 | 92.webp | No unambiguous product-code-to-catalogue match was found.
- DARK MAHOGANY SVPU 08 | DARK MAHOGANY SVPU 08.webp | No unambiguous product-code-to-catalogue match was found.
- WINCHESTER OAK SVPU 09_08_07 | WINCHESTER OAK SVPU 09_08_07.webp | No unambiguous product-code-to-catalogue match was found.
- Z305-6 (2) | Z305-6 (2).webp | The source image differs visually from the same-code candidate or the PDF uses the same code for more than one visual.
- Z305-6 | Z305-6.webp | The source image differs visually from the same-code candidate or the PDF uses the same code for more than one visual.
- Z401-3 (2) | Z401-3 (2).webp | The source image differs visually from the same-code candidate or the PDF uses the same code for more than one visual.

The numeric-code items above may have visually related catalogue content, but the PDFs do not provide enough evidence to map those exact source codes to an exact product. The Z-code variants have catalogue candidates, but the printed code and visual samples do not resolve the exact source image. No uncertain match is treated as confirmed, and no product name/specification was invented for unmatched rows.

## Missing or inconsistent information

- The NYKA catalogue has no readable technical specification sheet in the supplied PDF; its matched rows state this explicitly.
- The `LAMINATE 12MM` catalogue cover states “12MM”, while its listed dimensions are `1218 x 147 x 8 mm`. Both statements are preserved in the master; the discrepancy is unresolved.
- RISE carpet-tile pages list catalogue designs `RS-5041`, `RS-5061`, `RS-5064`, and `RS-5051`, plus construction and backing information. They do not establish a reliable mapping to source image codes `129`-`133`, so those rows remain manual.
- Several PDFs state only collection-level specifications, not product-specific properties; those values are labeled as catalogue/collection specifications in the master rather than attributed to an individual decor.
- Some product families have descriptive visuals but no exact source code on the relevant PDF page. These are left blank and marked for manual verification.

## Confidence handling

`High` means a printed product code and matching image/pattern were confirmed on a product page. `Medium` is used for panel models where the filename code aligns with a color/profile table but the complete identifier is not repeated as one continuous string. `Needs Manual Verification` means no safe image-to-product link was established. Similar-looking designs were not treated as duplicates.



