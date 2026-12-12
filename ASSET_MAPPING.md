# Asset Mapping — CSI St. John the Baptist Church, Coonoor

This document records the exact mapping between original source assets provided by the church administration and their organized public asset paths in the Next.js website. All original source files in the workspace root (`latest_details.docx`, `CSI ST JOHN THE^G BAPTIST CHURCH WEBSITE DETAILS.docx`, `chuch logo.jpeg`, `diases logo.jpeg`, `Biishop-Prince-Calvin-1-819x1024.webp`, `chairman.jpeg`, and `commitieMemberImgs/`) are preserved untouched outside `public/`.

---

## 1. Branding & Favicons

| Source File | Website Asset Path | Notes |
| --- | --- | --- |
| `chuch logo.jpeg` (also `latest_details.docx` `rId26` / `image23.jpg`) | `public/images/branding/church-logo.jpeg` | Primary church logo (1254×1254) used in Navbar, Mobile Drawer, Footer, and JSON-LD `logo`. |
| `chuch logo.jpeg` (resized copy) | `src/app/icon.png` (64×64) & `src/app/apple-icon.png` (180×180) | Browser favicon and Apple touch icon generated without altering the original asset. |
| `diases logo.jpeg` (also `latest_details.docx` `rId27` / `image24.jpg`) | `public/images/branding/diocese-logo.jpeg` | Official CSI Coimbatore Diocese logo used in Footer, About Us affiliation, and Diocesan Leadership. |

---

## 2. Church Exterior, Interior & Historical Photographs

Extracted from `latest_details.docx` via XML relationship mapping (`word/_rels/document.xml.rels`):

| Source (`latest_details.docx`) | Dimensions | Website Asset Path | Usage |
| --- | --- | --- | --- |
| `rId4` → `word/media/image1.jpg` | 1280×654 | `public/images/church/exterior/church-exterior-hero.jpg` | Primary Homepage Hero background, Default OG image, Gallery (`Church Exterior`). |
| `rId5` → `word/media/image2.jpg` | 1280×960 | `public/images/church/exterior/church-exterior-02.jpg` | About Us ("Through the Years" present-day view), Visit Our Church, Gallery (`Church Exterior`). |
| `rId6` → `word/media/image3.jpg` | 4096×3072 | `public/images/church/exterior/church-exterior-03.jpg` | Homepage About section, About Us, Gallery (`Church Exterior`). |
| `rId7` → `word/media/image4.jpg` | 4160×3120 | `public/images/church/interior/church-interior-01.jpg` | Worship & Services, About Us Sanctuary, Gallery (`Church Interior`). |
| `rId8` → `word/media/image5.jpg` | 1280×960 | `public/images/church/interior/church-interior-02.jpg` | Worship & Services, Gallery (`Church Interior`). |
| `rId9` → `word/media/image6.jpg` | 4160×3120 | `public/images/church/interior/church-interior-03.jpg` | Worship & Services, About Us, Gallery (`Church Interior`). |
| `rId10` → `word/media/image7.jpg` | 4160×3120 | `public/images/church/interior/church-interior-04.jpg` | Worship & Services, Gallery (`Church Interior`). |
| `rId28` → `word/media/image25.jpg` | 1024×584 | `public/images/history/historical-church.jpg` | About Us ("Our Church Through the Years" & Parish Chronicle), Gallery (`Church History`). |

---

## 3. Diocesan Leadership & Presbyter

| Source File | Website Asset Path | Role / Person |
| --- | --- | --- |
| `Biishop-Prince-Calvin-1-819x1024.webp` | `public/images/leadership/bishop.webp` | Bishop, CSI Coimbatore Diocese (provisional name from filename; official title/name awaiting confirmation). |
| `chairman.jpeg` | `public/images/leadership/diocesan-chairman.jpeg` | Diocesan Chairman (official name awaiting confirmation). |
| Original doc `word/media/image5.jpg` | `public/images/leadership/presbyter/rev-john-moses-samuel.jpg` | Rev. John Moses Samuel — Presbyter-in-Charge. |

---

## 4. Pastorate Committee (11 Members) & Office Bearers

Extracted from `latest_details.docx` using explicit document labels and `rId` mappings. Unidentified photographs from `commitieMemberImgs/` were removed from `public/images/committee/` and are not exposed publicly.

| Order | Name & Designation | Source (`latest_details.docx`) | Website Asset Path |
| --- | --- | --- | --- |
| 1 | Mr. M. Kristy Raj (Hon. Secretary) | `rId11` → `word/media/image8.jpg` | `public/images/committee/m-kristy-raj.jpg` |
| 2 | Mr. E. Edward Dayamon Jeyanandh (Hon. Treasurer) | `rId12` → `word/media/image9.jpg` | `public/images/committee/e-edward-dayamon-jeyanandh.jpg` |
| 3 | Mrs. G. Stella Mary (Pastorate Committee Member) | `rId13` → `word/media/image10.jpg` | `public/images/committee/g-stella-mary.jpg` |
| 4 | Mrs. A. Pushpa Latha (Pastorate Committee Member) | `rId14` → `word/media/image11.jpg` | `public/images/committee/a-pushpa-latha.jpg` |
| 5 | Mr. G. Gipson Prem Kumar (Pastorate Committee Member) | `rId15` → `word/media/image12.jpg` | `public/images/committee/g-gipson-prem-kumar.jpg` |
| 6 | Mr. R. Arulanandham (Pastorate Committee Member) | `rId16` → `word/media/image13.jpg` | `public/images/committee/r-arulanandham.jpg` |
| 7 | Mr. C. Gipson (Pastorate Committee Member) | `rId17` → `word/media/image14.jpg` | `public/images/committee/c-gipson.jpg` |
| 8 | Mr. G. Jackson Denish (Pastorate Committee Member) | `rId18` → `word/media/image15.jpg` | `public/images/committee/g-jackson-denish.jpg` |
| 9 | Mr. N. Y. Sunderraj (Pastorate Committee Member) | `rId19` → `word/media/image16.jpg` | `public/images/committee/n-y-sunderraj.jpg` |
| 10 | Mr. R. Kavindra (Pastorate Committee Member) | `rId20` → `word/media/image17.jpg` | `public/images/committee/r-kavindra.jpg` |
| 11 | Mr. S. T. Mathew (Pastorate Committee Member) | `rId21` → `word/media/image18.jpg` | `public/images/committee/s-t-mathew.jpg` |

---

## 5. Diocesan Council (3 Members)

| Order | Name | Source (`latest_details.docx`) | Website Asset Path |
| --- | --- | --- | --- |
| 1 | Mr. B. Gnanadhas | `rId22` → `word/media/image19.jpg` | `public/images/diocesan-council/b-gnanadhas.jpg` |
| 2 | Mrs. G. Stella Mary | `rId13` → `word/media/image10.jpg` *(reused)* | `public/images/committee/g-stella-mary.jpg` |
| 3 | Mr. E. Edward Dayamon Jeyanandh *(spelled "Jeyanand" in council list)* | `rId12` → `word/media/image9.jpg` *(reused)* | `public/images/committee/e-edward-dayamon-jeyanandh.jpg` |

---

## 6. Ministries & Fellowship Photographs

| Ministry | Source | Website Asset Path |
| --- | --- | --- |
| Choir & Music Ministry | `latest_details.docx` `rId23` → `word/media/image20.jpg` | `public/images/ministries/choir/choir-group.jpg` |
| Women's Fellowship (1) | `latest_details.docx` `rId24` → `word/media/image21.jpg` | `public/images/ministries/womens-fellowship/womens-fellowship-01.jpg` |
| Women's Fellowship (2) | `latest_details.docx` `rId25` → `word/media/image22.jpg` | `public/images/ministries/womens-fellowship/womens-fellowship-02.jpg` |
| Sunday School (1) | Original doc `word/media/image1.jpg` | `public/images/ministries/sunday-school/sunday-school-01.jpg` |
| Sunday School (2) | Original doc `word/media/image2.jpg` | `public/images/ministries/sunday-school/sunday-school-02.jpg` |
| Youth Fellowship (1) | Original doc `word/media/image3.jpg` | `public/images/ministries/youth-fellowship/youth-fellowship-01.jpg` |
| Youth Fellowship (2) | Original doc `word/media/image4.jpg` | `public/images/ministries/youth-fellowship/youth-fellowship-02.jpg` |
