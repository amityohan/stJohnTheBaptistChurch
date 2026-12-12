# Pending Content, Assets & Administrative Confirmations

This document tracks all completed integrations as well as remaining items awaiting confirmation or delivery from **CSI St. John the Baptist Church, Coonoor**.

For the complete source-to-destination mapping of all integrated photographs and logos, see `ASSET_MAPPING.md`.

---

## 1. Completed Integrations (Received & Live)

- [x] **Official Church Logo** (`public/images/branding/church-logo.jpeg`, plus generated `src/app/icon.png` and `src/app/apple-icon.png`)
- [x] **Official CSI Coimbatore Diocese Logo** (`public/images/branding/diocese-logo.jpeg`)
- [x] **Official Year of Establishment**: `1893` (distinguished from 1882 Tamil congregation formation and 1894 consecration)
- [x] **Official Church Phone Number**: `0423-2961323` (`+91 423 2961323`)
- [x] **Official Church Office Working Hours**: Morning `10:00 AM – 1:00 PM` & Afternoon `2:00 PM – 5:00 PM`
- [x] **Presbyter's Welcome Message** (Rev. John Moses Samuel — verbatim message integrated on Homepage)
- [x] **Church Exterior Photographs (3)** — including primary Homepage Hero background (`church-exterior-hero.jpg`)
- [x] **Church Interior & Altar Photographs (4)** — integrated on Worship, About Us, and Gallery
- [x] **Historical Church Photograph (1)** — integrated in "Our Church Through the Years" on About Us and Gallery
- [x] **Diocesan Leadership** — Bishop (`Prince Calvin`, `bishop.webp`) and Diocesan Chairman (`Rev. John Moses Samuel`, `diocesan-chairman.jpeg`)
- [x] **Updated Office Bearers** — Hon. Secretary (`Mr. M. Kristy Raj`) and Hon. Treasurer (`Mr. E. Edward Dayamon Jeyanandh`) with confirmed portraits
- [x] **All 11 Labelled Pastorate Committee Members** with official portraits
- [x] **All 3 Diocesan Council Members** (`Mr. B. Gnanadhas`, `Mrs. G. Stella Mary`, `Mr. E. Edward Dayamon Jeyanandh`)
- [x] **Choir & Music Ministry Group Photograph**, **Women's Fellowship Photographs (2)**, and **Outreach & Social Activities** (approved reuse of Sunday School photograph)

---

## 2. Still Pending — Administrative Confirmations & Contact Details

| Item | Status | Integration Location |
| --- | --- | --- |
| **Official Church Email Address** | Pending | Set `churchInfo.contact.email` in `src/data/churchInfo.ts`. Currently hidden until confirmed. |
| **Official Church Office Working Days** | Pending | Working hours are confirmed (Morning 10:00 AM – 1:00 PM; Afternoon 2:00 PM – 5:00 PM), but specific days of the week are not yet specified. Add to `src/data/churchInfo.ts` once confirmed. |
| **Treasurer's Surname Spelling Confirmation** | Discrepancy | Spelled **"Jeyanandh"** in the Pastorate Committee list and **"Jeyanand"** in the Diocesan Council list of `latest_details.docx`. Provisionally using **"Jeyanandh"** consistently across `src/data/committee.ts` and `src/data/leadership.ts` until confirmed. |
| **Holy Communion Schedule Confirmation** | Awaiting Confirmation | Currently listed as 1st, 3rd, and 5th Sundays at 7:00 AM and 9:30 AM in `src/data/worship.ts`. |
| **Youth & Sunday School Christmas Celebration Date** | Date TBA (December 2026) | Set `date` (`YYYY-MM-DD`) and `time` on `youth-sunday-school-christmas-2026` in `src/data/events.ts`. |
| **Confirmed Production Domain** | Pending | Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ENABLE_INDEXING=true` in production environment variables (see `.env.example` and `SEO_CHECKLIST.md`). |
| **Verified Geographic Coordinates** | Pending | Add `geo` (`GeoCoordinates`) to `getChurchJsonLd()` in `src/lib/structuredData.ts` once verified. |

---

## 3. Still Pending — Photographs & Ministry Details

| Item | Status | Integration Location |
| --- | --- | --- |
| **Men's Fellowship Content** | Heading Only | Heading appears in `latest_details.docx` without description, photograph, coordinator, or schedule. Structured placeholder record (`published: false`) exists in `src/data/ministries.ts`; set `published: true` once details are provided. |
| **Outreach & Social Activities Photographs** | Pending | Save to `public/images/ministries/` and add to `outreach-social.photos` in `src/data/ministries.ts` and `src/data/gallery.ts`. |
| **Prayer & Intercession Ministry Photographs** | Pending | Heading appears in `latest_details.docx` without a clearly associated photo. Save to `public/images/ministries/` and add to `prayer-intercessions.photos` in `src/data/ministries.ts`. |
| **Historical Photograph Date** | Pending | If the church administration confirms the year/decade of `historical-church.jpg`, update its caption in `src/data/churchInfo.ts` and `src/app/about/page.tsx`. |
| **Centenary Parish Hall Photograph** | Pending | Save to `public/images/church/` and replace the Centenary Hall placeholder in `src/app/about/page.tsx`. |
| **Church Events Photographs / Posters** | Pending | Save to `public/images/events/` and add to `src/data/events.ts` and `src/data/gallery.ts` (`celebrations`). |
| **Ministry Meeting Schedules (except Sunday School)** | Pending | Populate `meetingSchedule` in `src/data/ministries.ts` once confirmed. |
