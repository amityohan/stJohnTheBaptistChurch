# Pending Content, Assets & Administrative Confirmations

This document tracks all official content, photographs, branding assets, and administrative confirmations still awaited from **CSI St. John the Baptist Church, Coonoor**, along with exact integration locations in the codebase.

---

## 1. Branding & Identity

| Item | Status | Integration Location |
| --- | --- | --- |
| **Official Church Logo** | Pending | Save file to `public/images/branding/` and set `churchInfo.logoPath` in `src/data/churchInfo.ts`. Currently renders a clean typographic monogram (`SJ`) alongside the church name. |
| **Official Colour Palette / Brand Guidelines** | Provisional | Centrally defined in `src/index.css` under `@theme` (`--color-ivory`, `--color-navy`, `--color-gold`, `--color-beige`, `--color-charcoal`). |
| **Official Year of Establishment** | Awaiting Confirmation | Set `churchInfo.establishedYear` in `src/data/churchInfo.ts`. The About Us page will automatically display it in the Parish Identity card once confirmed. Historical milestones (1882 formation, 1894 consecration) are preserved in `src/data/history.ts`. |
| **Confirmed Production Domain** | Pending | Add canonical URLs, `og:url`, and `public/sitemap.xml` once the official domain is confirmed. |

---

## 2. Contact Details & Office Information

| Item | Status | Integration Location |
| --- | --- | --- |
| **Official Church Phone / Mobile Number** | Pending | Set `churchInfo.contact.phone` in `src/data/churchInfo.ts`. Automatically appears in the Contact Us page and Footer when populated. |
| **Official Church Email Address** | Pending | Set `churchInfo.contact.email` in `src/data/churchInfo.ts`. Automatically appears in the Contact Us page and Footer when populated. |
| **Church Office Working Hours** | Pending | Set `churchInfo.contact.officeHours` in `src/data/churchInfo.ts`. Automatically appears in the Contact Us page and Footer when populated. |

---

## 3. Worship & Event Confirmations

| Item | Status | Integration Location |
| --- | --- | --- |
| **Holy Communion Schedule Confirmation** | Awaiting Final Confirmation | Currently listed as First, Third, and Fifth Sundays at 7:00 AM and 9:30 AM per the provided document. Centrally configurable in `src/data/worship.ts` (`regularServices` and `worshipConfig`). |
| **Youth & Sunday School Christmas Celebration Date** | Date TBA (December 2026) | Set `date` (ISO format `YYYY-MM-DD`) and `time` on `youth-sunday-school-christmas-2026` in `src/data/events.ts`. Currently displayed as *"Date to be announced (December 2026)"*. |
| **Ministry Meeting Schedules** | Pending (except Sunday School) | Add `meetingSchedule` in `src/data/ministries.ts` for Youth Fellowship, Women's Fellowship, Choir & Music Ministry, Outreach & Social Activities, and Prayer & Intercessions. |
| **Additional Ministry Coordinators** | Pending | Add `coordinator` in `src/data/ministries.ts` and `src/data/leadership.ts` for Outreach & Social Activities and Prayer & Intercessions if applicable. |

---

## 4. Leadership Content & Portraits

| Item | Status | Integration Location |
| --- | --- | --- |
| **Presbyter's Personal Welcome Message** | Pending | Set `presbyter.welcomeMessage` in `src/data/leadership.ts`. The Homepage Presbyter's Welcome section reserves a dedicated blockquote area for this message. |
| **Church Secretary Photograph (Mr. Christy Raj)** | Pending | Save portrait to `public/images/leadership/` and set `imagePath` on `church-secretary` in `src/data/leadership.ts`. |
| **Church Treasurer Photograph (Mr. Edward Jeya Anandh)** | Pending | Save portrait to `public/images/leadership/` and set `imagePath` on `church-treasurer` in `src/data/leadership.ts`. |
| **Pastorate Committee Names & Designations (11 members)** | Pending | Populate `name` and `designation` for each entry in `src/data/committee.ts`. Currently 8 unidentified photographs are displayed with the temporary caption *"Committee Member"*. |
| **Remaining 3 Pastorate Committee Portraits** | Pending | Save portraits to `public/images/committee/` and append entries to `committeeMembers` in `src/data/committee.ts`. |

---

## 5. Missing Photographs

| Category | Target Directory | Integration Location |
| --- | --- | --- |
| **Church Exterior (High-Resolution Hero & Sanctuary)** | `public/images/church/` | Set `churchInfo.heroImagePath` in `src/data/churchInfo.ts`, replace sanctuary placeholder on `HomePage.tsx`, and add entries to `src/data/gallery.ts` (`church-exterior`). |
| **Church Interior & Altar (Italian Stained Glass)** | `public/images/church/` | Add to `AboutPage.tsx` and `src/data/gallery.ts` (`church-interior`). |
| **Centenary Hall** | `public/images/church/` | Replace Centenary Hall placeholder on `AboutPage.tsx` and add to `src/data/gallery.ts`. |
| **Historical / Archival Photographs** | `public/images/history/` | Replace archival placeholder on `AboutPage.tsx` and add to `src/data/gallery.ts` (`church-history`). |
| **Women's Fellowship Photographs** | `public/images/ministries/` | Add to `womens-fellowship.photos` in `src/data/ministries.ts` and `src/data/gallery.ts` (`womens-fellowship`). |
| **Choir & Music Ministry Photographs** | `public/images/ministries/` | Add to `choir-music.photos` in `src/data/ministries.ts` and `src/data/gallery.ts` (`choir`). |
| **Outreach & Social Activities Photographs** | `public/images/ministries/` | Add to `outreach-social.photos` in `src/data/ministries.ts` and `src/data/gallery.ts` (`outreach`). |
| **Prayer & Intercessions Photographs** | `public/images/ministries/` | Add to `prayer-intercessions.photos` in `src/data/ministries.ts`. |
| **Celebrations & Events Photographs / Posters** | `public/images/events/` | Add `imagePath` to events in `src/data/events.ts` and add to `src/data/gallery.ts` (`celebrations`). |

---

## 6. Current Asset Source Mapping

All original files in the repository have been preserved untouched. Below is the mapping to website public assets:

### Extracted from Official Word Document (`CSI ST JOHN THE^G BAPTIST CHURCH WEBSITE DETAILS.docx`)

| Source Media | Website Asset Path | Usage |
| --- | --- | --- |
| `word/media/image1.jpg` | `public/images/ministries/sunday-school-01.jpg` | Sunday School & Gallery |
| `word/media/image2.jpg` | `public/images/ministries/sunday-school-02.jpg` | Sunday School & Gallery |
| `word/media/image3.jpg` | `public/images/ministries/youth-fellowship-01.jpg` | Youth Fellowship & Gallery |
| `word/media/image4.jpg` | `public/images/ministries/youth-fellowship-02.jpg` | Youth Fellowship & Gallery |
| `word/media/image5.jpg` | `public/images/leadership/rev-john-moses-samuel.jpg` | Presbyter-in-Charge (Rev. John Moses Samuel) |

### Copied from `commitieMemberImgs/` (Unidentified Pastorate Committee Portraits)

| Original File | Website Asset Path | Record ID in `src/data/committee.ts` |
| --- | --- | --- |
| `commitieMemberImgs/image3.jpeg` | `public/images/committee/committee-01.jpeg` | `committee-member-01` |
| `commitieMemberImgs/image4.jpeg` | `public/images/committee/committee-02.jpeg` | `committee-member-02` |
| `commitieMemberImgs/image5.jpeg` | `public/images/committee/committee-03.jpeg` | `committee-member-03` |
| `commitieMemberImgs/image6.jpeg` | `public/images/committee/committee-04.jpeg` | `committee-member-04` |
| `commitieMemberImgs/image7.jpeg` | `public/images/committee/committee-05.jpeg` | `committee-member-05` |
| `commitieMemberImgs/image8.jpeg` | `public/images/committee/committee-06.jpeg` | `committee-member-06` |
| `commitieMemberImgs/image9.jpeg` | `public/images/committee/committee-07.jpeg` | `committee-member-07` |
| `commitieMemberImgs/image10.jpeg` | `public/images/committee/committee-08.jpeg` | `committee-member-08` |
