---
url: https://inheritedblooddisorders.world/
title: Home
site_name: Inherited Blood Disorders
org_name: Global Action Network for Sickle Cell & Other Inherited Blood Disorders (GANSID)
last_modified: 2026-03-24
captured: 2026-11-19
priority: P0 (first page to rebuild)
---

# Home page — content inventory

> **Key finding:** almost all of the current home page's messaging is **baked into images** (5 slider banners + 6 tiles). The page itself has no headline, intro copy, stats or mission statement in HTML. Every line of text below was transcribed from the images. For the new site this text should become real, accessible HTML text (SEO, screen readers, translation, mobile legibility).

Assets referenced below are saved in `../home-assets/` (originals, full resolution).

## 1. Header

- **Logo:** `logo-FINAL-2023.png` (410×110), links to `/`.
- **Site title (hidden text):** "Inherited Blood Disorders"
- **Search** toggle
- **Translate »** widget (Google Translate, ~30 languages) — floating.
- **Primary navigation:** see `../sitemap.md` (full mega-menu tree, 7 top-level items, ~70 links).

## 2. Hero slider (Revolution Slider, 5 slides, in this order)

| # | Image | Links to | Text in the image (transcribed) | Status |
|---|---|---|---|---|
| 1 | `Thank-You-Congress-Webpage-Banner-scaled.png` (2560×607) | `/congress-2026-photos` | **Thank You** for attending the **GANSID Congress on Sickle Cell & Other Inherited Blood Disorders 2026** · Oct. 23–25 · Hyderabad, India · *Relive the Memories – View the Photos!* | Current (post-event) |
| 2 | `india-abstract-banner.png` (1920×455) | `/congress-2026/abstract-submission` | Exclusively for India · **GANSID Young Investigator and Medical Fellows Programme** · An International Opportunity for Postgraduate Residents, Fellows and Early-Career Investigators in India · *Call for Entries — Apply to present your research by September 18, 2026* · logos: AIIMS, (second institutional seal), ISHBT | ⚠️ **Outdated and broken**: the deadline passed 18 Sep 2026, and the link target returns **404** |
| 3 | `donate-now-banner.png` (1920×455) | `/donate-today` | **DONATE NOW — Your support saves lives worldwide.** Help advance advocacy, education, and equitable care for people living with inherited blood disorders. *Every contribution makes an impact.* [Donate] | Evergreen |
| 4 | `clinical-trials-survey.png` (1920×455) | — (no link; QR codes only) | **Advance the Future of Clinical Research.** Take part in our global survey to highlight the challenges in clinical trial participation in your region. **Scan the QR code now.** Left QR: "If you practice in High-Income Countries (HICs) complete the 3-minutes survey here". Right QR: "If you practice in Low- and Middle-Income Countries (LMICs) complete the 3-minutes survey here". | ⚠️ Not clickable on desktop; QR-only CTA. Confirm survey still open. |
| 5 | `gansid-banner.png` (1920×455) | — (no link) | **Stand up for inherited blood disorders. Mostly rare. Majorly neglected.** (world map with diverse faces) | Evergreen brand message — strong candidate for the new hero tagline |

## 3. Feature tiles (6 image cards, 2240×1260 each, each a link)

| # | Image | Links to | Text in the image |
|---|---|---|---|
| 1 | `TILE-1-Become-GANSID-s-Member-Organization.png` | `/apply-for-membership` | Become GANSID's **Member Organization** |
| 2 | `TILE-2-Know-the-Current-Clinical-Trials-in-IBDS.png` | `/current-clinical-trials` | Know the Current **Clinical Trials** in Inherited Blood Disorders |
| 3 | `TILE-3-Why-Attend-Congress-2026.png` | `/congress-2026` | Why Attend GANSID Congress 2026? (Oct. 23–25, Hyderabad, India) — ⚠️ event is over |
| 4 | `TILE-4-Leadership-Modules.png` | `/e-course` | Improve Your Impact as a Patient, Advocate and/or Patient Organization Through GANSID's **Leadership Modules** |
| 5 | `TILE-5-Mentorship-Program.png` | `/mentorship-program` | Be an Empowered Clinician Through GANSID's Mentorship Program |
| 6 | `TILE-6-Journal-Club.png` | `/journal-club-web-series` | Why Join GANSID's ECHO-Type Clinician Series and Journal Club? |

Note: the Leadership Modules (e-course) are the courses now hosted on the GANSID LMS — the new tile should link to the LMS.

## 4. Footer

- **Copyright:** "© Copyright 2023 - Global Action Network for Sickle Cell & Other Inherited Blood Disorders" — ⚠️ year is stale (2023).
- **Address:** 8 The Green, Suite 4000. Dover, DE. 19901. USA.
- **Newsletter sign-up** image button (`sign-upNL3.png`) → `/sign-up-for-gansids-newsletter`
- **Social:**
  - Facebook — https://www.facebook.com/iblooddisorders/
  - X / Twitter — https://twitter.com/IBloodDisorders
  - YouTube — https://www.youtube.com/channel/UCOga5_Rfmsr4ubtA7C6901w
  - Instagram — https://www.instagram.com/iblooddisorders/
  - LinkedIn — http://linkedin.com/company/iblooddisorders (http, should be https)
- **Contact email (site-wide):** admin@inheritedblooddisorders.world

## 5. Issues to fix in the rebuild

1. **Text-in-images** for all home messaging — no accessible text, no SEO value, unreadable on phones.
2. **Image weight:** tiles are 1–4 MB PNGs each (~17 MB for the tiles alone). Serve WebP/AVIF via `next/image`.
3. **No meta description** (`og:description` is empty); `og:title` is just "Home".
4. **Visible WordPress byline** on the home page ("InHeBloodDisor", timestamp) — template leak.
5. **Two expired items** (India abstract call, "Why attend Congress 2026"). Slide 2 also links to a 404.
6. **Survey slide has no link** — desktop users can't act on it.
7. Copyright year 2023.

## 6. Suggested home page content model for the new site (draft)

- **Hero:** "Stand up for inherited blood disorders — mostly rare, majorly neglected." + primary CTA *Donate* / secondary *Become a member*.
- **Announcement bar / featured slot:** the current campaign (now: Congress 2026 photos).
- **Pathways** (replaces tiles): For patient organizations (membership, leadership e-course, support programs) · For clinicians (mentorship, ECHO/journal club, e-training) · Research (clinical trials + survey).
- **Mission strip** from *Vision, Mission and Objectives* (see `pages/about-us/vision-mission-and-objectives.md`).
- **Footer:** newsletter form (real form, not image), socials, address, contact.
