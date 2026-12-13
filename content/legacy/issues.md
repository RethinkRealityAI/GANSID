# Content issues report

Found while crawling https://inheritedblooddisorders.world on 19 Nov 2026. Each item says what to do with it in the migration. Items marked **(auto)** were found by script and are worth a quick human check before deleting anything.

## Top priorities

1. **Home page slide 2 links to a 404.** The India Young Investigator banner points to `/congress-2026/abstract-submission`, which doesn't exist. The call closed 18 Sep 2026, so remove the slide.
2. **Demo placeholder content is live.** 6 "member" pages (Jessica, Amanda, Richard, Craig, Jeff and David Doe) are Porto-theme demo profiles filled with Lorem ipsum. Don't migrate them, and unpublish them now.
3. **Three to four generations of Congress pages coexist** (2023 virtual, 2024, 2025, 2026) with near-identical titles (`/speakers`, `/speakers-2`, `/speakers-congress-2024`, `/congress-2026/speakers`; three `sponsors` pages; three `registration` pages). In the new site, make one **Congress** hub with a year switcher, and archive past years under `/congress/2023`, `/2024`, `/2025`.
4. **People are duplicated.** 247 profile pages describe 194 people; 40 people have two to four pages each (e.g. Yee Yee Yap has 4). Use `people.json` (already merged) as one People collection, with role tags (Board, Speaker 2024/2025/2026, Scientific Committee, E-course author, Planning team).
5. **Two self-hosted videos are about 1.3 GB each** (`.mov` files on the resources video pages), plus about 85 images over 1.5 MB. Move the videos to YouTube or Vimeo or a video CDN, and serve images through `next/image` as WebP or AVIF.
6. **Content lives outside the site in embeds.** The Congress 2026 program is an iframe of `gc2026.framer.website`, registration is an iframe of `gansid.netlify.app`, the clinical-trials list is an iframe of a personal GitHub Pages site (`maujim.github.io`), and the 2024 e-book is a Canva embed. Decide who owns each before migrating. The GitHub Pages one in particular is a dependency nobody at GANSID controls.
7. **The disease pages are split and partly duplicated.** `/sickle-cell-disease` (2023) vs `/hemoglobinopathies/sickle-cell-disease-2` (2026), and `/aplastic-anemia` and `/fanconi-anemia` vs the `/resources/bone-marrow-failure-syndromes/...` versions. Merge each into one page per disorder.
8. **Half of the 64 pages in the main menu haven't been edited since before 2025, and 19 not since 2023.** That includes most of the Get Involved forms, the disease pages and the Advocacy pages. Several say "Coming soon" or "upcoming" for things that have passed. They need a content owner review before migration (see the outdated list below).
9. **The Instagram feed widget is broken.** It's on 8 pages; its image links expired (Instagram CDN 403s). Replace it with a maintained embed or drop it.
10. **SEO and accessibility basics are missing.** No meta descriptions on 175 of 187 pages. About 205 images have missing or meaningless alt text (e.g. file names). The home page messaging lives only inside images. The footer copyright still says 2023.

## Broken internal links

| Missing URL | Status | Linked from |
|---|---|---|
| `/congress-2026/abstract-submission` | 404 | / (slider) |
| `/online-training` | 404 | /capacity-building |

## External links that failed

| URL | Result | Verdict | Linked from |
|---|---|---|---|
| http://www.pkdguidelines.org/ | 403 | blocked our checker (403/400), probably fine, verify by hand | — |
| https://bit.ly/3UJI4v4 | URLError(SSLCertVerificationError(5, '[SSL: CERTIFICATE_VERI | site has an invalid SSL certificate | [/world-sickle-cell-day-june-19-toolkit](https://inheritedblooddisorders.world/world-sickle-cell-day-june-19-toolkit) |
| https://c212.net/c/link/?t=0&l=en&o=4261259-1&h=1279907176&u=https%3A%2F%2Fwww.vrtx.ca%2F&… | URLError(gaierror(11004, 'getaddrinfo failed')) | broken | [/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta](https://inheritedblooddisorders.world/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta) |
| https://c212.net/c/link/?t=0&l=en&o=4261259-1&h=1988622198&u=https%3A%2F%2Fwww.cda-amc.ca%… | URLError(gaierror(11004, 'getaddrinfo failed')) | broken | [/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta](https://inheritedblooddisorders.world/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta) |
| https://c212.net/c/link/?t=0&l=en&o=4261259-1&h=3957493760&u=https%3A%2F%2Fwww.cda-amc.ca%… | URLError(gaierror(11004, 'getaddrinfo failed')) | broken | [/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta](https://inheritedblooddisorders.world/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta) |
| https://run.edu.ng/ | URLError(SSLCertVerificationError(1, '[SSL: CERTIFICATE_VERI | site has an invalid SSL certificate | [/affiliates](https://inheritedblooddisorders.world/affiliates) |
| https://www.cda-amc.ca/sites/default/files/DRR/2024/SG0831_Casgevy_Draft_Recommendation.pd… | 404 | broken | [/other-advocacy-initiatives](https://inheritedblooddisorders.world/other-advocacy-initiatives) |
| https://www.facebook.com/iblooddisorders/ | 400 | blocked our checker (403/400), probably fine, verify by hand | [/press-release](https://inheritedblooddisorders.world/press-release) |
| https://www.hotelavasa.com/ | URLError(SSLCertVerificationError(1, '[SSL: CERTIFICATE_VERI | site has an invalid SSL certificate | [/congress-2026/about-the-gansid-congress-2026/host-venue-travels](https://inheritedblooddisorders.world/congress-2026/about-the-gansid-congress-2026/host-venue-travels) |
| https://www.mayoclinic.org/diseases-conditions/aplastic-anemia/symptoms-causes/syc-2035501… | 403 | blocked our checker (403/400), probably fine, verify by hand | [/aplastic-anemia](https://inheritedblooddisorders.world/aplastic-anemia) |
| https://www.science.org/content/article/crispr-revolutionary-genetic-scissors-honored-chem… | 403 | blocked our checker (403/400), probably fine, verify by hand | [/casgevy-a-cure-for-sickle-cell-thalassemia-disorders](https://inheritedblooddisorders.world/casgevy-a-cure-for-sickle-cell-thalassemia-disorders) |
| https://www.thelancet.com/journals/lanhae/article/PIIS2352-3026(23)00093-5/ppt | 403 | blocked our checker (403/400), probably fine, verify by hand | [/dr-prantar-chakrabarti](https://inheritedblooddisorders.world/dr-prantar-chakrabarti) |
| https://www.victoriaadvocate.com/monumental-treatment-breakthrough-for-2-genetic-blood-dis… | 404 | broken | [/casgevy-a-cure-for-sickle-cell-thalassemia-disorders](https://inheritedblooddisorders.world/casgevy-a-cure-for-sickle-cell-thalassemia-disorders) |
| https://www.vrtx.com/ | 403 | blocked our checker (403/400), probably fine, verify by hand | [/gansid-roundtable-at-ash](https://inheritedblooddisorders.world/gansid-roundtable-at-ash), [/sponsors](https://inheritedblooddisorders.world/sponsors) |

Plus: 9 Instagram CDN image links from the embedded Instagram feed widget have expired (403). The widget shows stale/broken images on the pages using it.

Insecure `http://` links (switch to https): [/benefits-of-joining-hands-for-a-common-goal](https://inheritedblooddisorders.world/benefits-of-joining-hands-for-a-common-goal) → http://www.inheritedblooddisorders.world/, [/press-release](https://inheritedblooddisorders.world/press-release) → http://www.inheritedblooddisorders.world, [/pyruvate-kinase-deficiency-pkd](https://inheritedblooddisorders.world/pyruvate-kinase-deficiency-pkd) → http://www.pkdguidelines.org

## Duplicates

**Same title, different URL (auto):** pick one and redirect the others.

- [/](https://inheritedblooddisorders.world/) · [/inherited-blood-disorders](https://inheritedblooddisorders.world/inherited-blood-disorders)
- [/contact-us](https://inheritedblooddisorders.world/contact-us) · [/congress-2026/contact-us-2](https://inheritedblooddisorders.world/congress-2026/contact-us-2)
- [/sickle-cell-disease](https://inheritedblooddisorders.world/sickle-cell-disease) · [/hemoglobinopathies/sickle-cell-disease-2](https://inheritedblooddisorders.world/hemoglobinopathies/sickle-cell-disease-2)
- [/aplastic-anemia](https://inheritedblooddisorders.world/aplastic-anemia) · [/resources/bone-marrow-failure-syndromes/aplastic-anemia](https://inheritedblooddisorders.world/resources/bone-marrow-failure-syndromes/aplastic-anemia)
- [/fanconi-anemia](https://inheritedblooddisorders.world/fanconi-anemia) · [/resources/bone-marrow-failure-syndromes/fanconi-anemia](https://inheritedblooddisorders.world/resources/bone-marrow-failure-syndromes/fanconi-anemia)
- [/education3](https://inheritedblooddisorders.world/education3) · [/education](https://inheritedblooddisorders.world/education)
- [/agenda](https://inheritedblooddisorders.world/agenda) · [/program](https://inheritedblooddisorders.world/program)
- [/speakers](https://inheritedblooddisorders.world/speakers) · [/speakers-2](https://inheritedblooddisorders.world/speakers-2) · [/speakers-congress-2024](https://inheritedblooddisorders.world/speakers-congress-2024) · [/congress-2026/speakers](https://inheritedblooddisorders.world/congress-2026/speakers)
- [/sponsors](https://inheritedblooddisorders.world/sponsors) · [/sponsors-2](https://inheritedblooddisorders.world/sponsors-2) · [/congress-2026/about-the-gansid-congress-2026/sponsors](https://inheritedblooddisorders.world/congress-2026/about-the-gansid-congress-2026/sponsors)
- [/registration](https://inheritedblooddisorders.world/registration) · [/registration-choice](https://inheritedblooddisorders.world/registration-choice) · [/congress-2026/registration](https://inheritedblooddisorders.world/congress-2026/registration)
- [/congress-e-book-2024](https://inheritedblooddisorders.world/congress-e-book-2024) · [/congress-e-book](https://inheritedblooddisorders.world/congress-e-book)
- [/clinical-trials](https://inheritedblooddisorders.world/clinical-trials) · [/clinical-trials-2](https://inheritedblooddisorders.world/clinical-trials-2)

**Identical content (auto):**

- [/dr-mandy-yap-2](https://inheritedblooddisorders.world/dr-mandy-yap-2) · [/dr-yee-yee-yap-3](https://inheritedblooddisorders.world/dr-yee-yee-yap-3)
- [/johnny-mahlangu](https://inheritedblooddisorders.world/johnny-mahlangu) · [/johnny-mahlangu-2](https://inheritedblooddisorders.world/johnny-mahlangu-2)
- [/member/jessica-doe](https://inheritedblooddisorders.world/member/jessica-doe) · [/member/amanda-doe](https://inheritedblooddisorders.world/member/amanda-doe) · [/member/richard-doe](https://inheritedblooddisorders.world/member/richard-doe) · [/member/craig-doe](https://inheritedblooddisorders.world/member/craig-doe) · [/member/jeff-doe](https://inheritedblooddisorders.world/member/jeff-doe) · [/member/david-doe](https://inheritedblooddisorders.world/member/david-doe)

**WordPress `-2` slugs** (usually an accidental re-creation of an existing page): [/dr-adekunle-adekile-2](https://inheritedblooddisorders.world/dr-adekunle-adekile-2), [/janie-young-davis-2](https://inheritedblooddisorders.world/janie-young-davis-2), [/2100-2](https://inheritedblooddisorders.world/2100-2), [/speakers-2](https://inheritedblooddisorders.world/speakers-2), [/sponsors-2](https://inheritedblooddisorders.world/sponsors-2), [/congress-videos-2](https://inheritedblooddisorders.world/congress-videos-2), [/clinical-trials-2](https://inheritedblooddisorders.world/clinical-trials-2), [/congress-2026/contact-us-2](https://inheritedblooddisorders.world/congress-2026/contact-us-2), [/hemoglobinopathies/sickle-cell-disease-2](https://inheritedblooddisorders.world/hemoglobinopathies/sickle-cell-disease-2), [/resources/hereditary-spherocytosis-2](https://inheritedblooddisorders.world/resources/hereditary-spherocytosis-2), [/resources/thalassemia-disorders-2](https://inheritedblooddisorders.world/resources/thalassemia-disorders-2)

**Duplicate people:** 40 people have more than one profile page. The full list with URLs is in `people.md` (rows with more than one source page).

**Copy pasted twice on the same page:** on `/congress-2026`, "Inclusive by Design" reuses the "World-class speakers" description word for word, so it needs its own copy.

## Possibly outdated (auto)

Not edited since before 2025, or containing time-sensitive wording (deadline, upcoming, register now, coming soon), or a past year in the title. Review with the content owner: update, archive, or drop.

| Page | Last edited | Why flagged |
|---|---|---|
| [/news](https://inheritedblooddisorders.world/news) | 2016-08-11 | not edited since 2016-08-11 |
| [/about-us](https://inheritedblooddisorders.world/about-us) | 2023-01-19 | not edited since 2023-01-19 |
| [/get-involved](https://inheritedblooddisorders.world/get-involved) | 2023-01-19 | not edited since 2023-01-19 |
| [/inherited-blood-disorders](https://inheritedblooddisorders.world/inherited-blood-disorders) | 2023-01-19 | not edited since 2023-01-19 |
| [/governance](https://inheritedblooddisorders.world/governance) | 2023-01-19 | not edited since 2023-01-19 |
| [/working-groups](https://inheritedblooddisorders.world/working-groups) | 2023-01-19 | not edited since 2023-01-19 |
| [/strategic-affiliates](https://inheritedblooddisorders.world/strategic-affiliates) | 2023-01-19 | not edited since 2023-01-19 |
| [/gansids-events](https://inheritedblooddisorders.world/gansids-events) | 2023-01-22 | not edited since 2023-01-22 |
| [/global-gathering-registration-page](https://inheritedblooddisorders.world/global-gathering-registration-page) | 2023-01-23 | not edited since 2023-01-23 |
| [/become-a-volunteer](https://inheritedblooddisorders.world/become-a-volunteer) | 2023-01-23 | not edited since 2023-01-23 |
| [/sign-up-for-gansids-newsletter](https://inheritedblooddisorders.world/sign-up-for-gansids-newsletter) | 2023-01-23 | not edited since 2023-01-23 |
| [/gansid-events](https://inheritedblooddisorders.world/gansid-events) | 2023-01-23 | not edited since 2023-01-23 |
| [/the_events](https://inheritedblooddisorders.world/the_events) | 2023-01-24 | not edited since 2023-01-24 |
| [/share-your-story](https://inheritedblooddisorders.world/share-your-story) | 2023-01-24 | not edited since 2023-01-24 |
| [/whatsapp-forum-guidelines](https://inheritedblooddisorders.world/whatsapp-forum-guidelines) | 2023-01-24 | not edited since 2023-01-24 |
| [/be-an-affiliate-form](https://inheritedblooddisorders.world/be-an-affiliate-form) | 2023-01-24 | not edited since 2023-01-24 |
| [/social-media-toolkit](https://inheritedblooddisorders.world/social-media-toolkit) | 2023-04-03 | not edited since 2023-04-03 |
| [/pre-launch-meeting-nigeria](https://inheritedblooddisorders.world/pre-launch-meeting-nigeria) | 2023-04-03 | not edited since 2023-04-03 |
| [/press-release](https://inheritedblooddisorders.world/press-release) | 2023-04-04 | not edited since 2023-04-04 |
| [/message-from-the-minister-of-tribal-affairs-government-of-india](https://inheritedblooddisorders.world/message-from-the-minister-of-tribal-affairs-government-of-india) | 2023-04-06 | not edited since 2023-04-06 |
| [/sickle-cell-disease](https://inheritedblooddisorders.world/sickle-cell-disease) | 2023-04-16 | not edited since 2023-04-16; time-sensitive wording: "upcoming" |
| [/aplastic-anemia](https://inheritedblooddisorders.world/aplastic-anemia) | 2023-04-16 | not edited since 2023-04-16 |
| [/fanconi-anemia](https://inheritedblooddisorders.world/fanconi-anemia) | 2023-04-16 | not edited since 2023-04-16 |
| [/regional-networks](https://inheritedblooddisorders.world/regional-networks) | 2023-04-16 | not edited since 2023-04-16; time-sensitive wording: "upcoming" |
| [/executive-advisory-council](https://inheritedblooddisorders.world/executive-advisory-council) | 2023-04-16 | not edited since 2023-04-16; time-sensitive wording: "upcoming" |
| [/members-events](https://inheritedblooddisorders.world/members-events) | 2023-04-16 | not edited since 2023-04-16; time-sensitive wording: "Upcoming" |
| [/gansid-launching](https://inheritedblooddisorders.world/gansid-launching) | 2023-04-16 | not edited since 2023-04-16; time-sensitive wording: "upcoming" |
| [/benefits-of-joining-hands-for-a-common-goal](https://inheritedblooddisorders.world/benefits-of-joining-hands-for-a-common-goal) | 2023-05-09 | not edited since 2023-05-09 |
| [/apply-for-membership](https://inheritedblooddisorders.world/apply-for-membership) | 2023-05-09 | not edited since 2023-05-09 |
| [/join-our-whatsapp](https://inheritedblooddisorders.world/join-our-whatsapp) | 2023-05-09 | not edited since 2023-05-09 |
| [/affiliates](https://inheritedblooddisorders.world/affiliates) | 2023-06-12 | not edited since 2023-06-12 |
| [/programs](https://inheritedblooddisorders.world/programs) | 2023-07-22 | not edited since 2023-07-22; time-sensitive wording: "Coming Soon" |
| [/care-and-treatment](https://inheritedblooddisorders.world/care-and-treatment) | 2023-07-22 | not edited since 2023-07-22; time-sensitive wording: "Coming Soon" |
| [/advocacy](https://inheritedblooddisorders.world/advocacy) | 2023-07-28 | not edited since 2023-07-28 |
| [/gansids-global-gathering-2023](https://inheritedblooddisorders.world/gansids-global-gathering-2023) | 2023-08-02 | not edited since 2023-08-02; past-year event in title/URL |
| [/about-the-congress](https://inheritedblooddisorders.world/about-the-congress) | 2023-08-16 | not edited since 2023-08-16 |
| [/thalassemia](https://inheritedblooddisorders.world/thalassemia) | 2023-08-25 | not edited since 2023-08-25; time-sensitive wording: "upcoming" |
| [/speakers](https://inheritedblooddisorders.world/speakers) | 2023-08-25 | not edited since 2023-08-25 |
| [/sponsors-form](https://inheritedblooddisorders.world/sponsors-form) | 2023-08-27 | not edited since 2023-08-27 |
| [/industry-alliance-symposium](https://inheritedblooddisorders.world/industry-alliance-symposium) | 2023-08-29 | not edited since 2023-08-29 |
| [/agenda](https://inheritedblooddisorders.world/agenda) | 2023-08-30 | not edited since 2023-08-30 |
| [/contact-us](https://inheritedblooddisorders.world/contact-us) | 2023-09-02 | not edited since 2023-09-02 |
| [/thanks-for-your-feedback](https://inheritedblooddisorders.world/thanks-for-your-feedback) | 2023-09-02 | not edited since 2023-09-02 |
| [/gansid-congress-2023](https://inheritedblooddisorders.world/gansid-congress-2023) | 2023-10-01 | not edited since 2023-10-01; past-year event in title/URL |
| [/sponsors](https://inheritedblooddisorders.world/sponsors) | 2023-10-11 | not edited since 2023-10-11 |
| [/registration](https://inheritedblooddisorders.world/registration) | 2023-10-20 | not edited since 2023-10-20 |
| [/2100-2](https://inheritedblooddisorders.world/2100-2) | 2023-11-06 | not edited since 2023-11-06 |
| [/downloadable-brochures](https://inheritedblooddisorders.world/downloadable-brochures) | 2023-11-14 | not edited since 2023-11-14 |
| [/inaugural-congress-2023](https://inheritedblooddisorders.world/inaugural-congress-2023) | 2023-11-15 | not edited since 2023-11-15; past-year event in title/URL |
| [/casgevy-a-cure-for-sickle-cell-thalassemia-disorders](https://inheritedblooddisorders.world/casgevy-a-cure-for-sickle-cell-thalassemia-disorders) | 2023-11-28 | not edited since 2023-11-28 |
| [/gansid-roundtable-at-ash](https://inheritedblooddisorders.world/gansid-roundtable-at-ash) | 2023-12-06 | not edited since 2023-12-06; time-sensitive wording: "upcoming" |
| [/clinician-online-forum](https://inheritedblooddisorders.world/clinician-online-forum) | 2023-12-19 | not edited since 2023-12-19; time-sensitive wording: "Coming Soon" |
| [/clinician-regional-forum](https://inheritedblooddisorders.world/clinician-regional-forum) | 2023-12-19 | not edited since 2023-12-19 |
| [/clinician-global-forum](https://inheritedblooddisorders.world/clinician-global-forum) | 2023-12-19 | not edited since 2023-12-19 |
| [/patient-organizations](https://inheritedblooddisorders.world/patient-organizations) | 2023-12-30 | not edited since 2023-12-30 |
| [/a-call-for-trainers-and-mentors](https://inheritedblooddisorders.world/a-call-for-trainers-and-mentors) | 2024-01-01 | not edited since 2024-01-01 |
| [/black-history-month-honoring-black-heroes-and-history](https://inheritedblooddisorders.world/black-history-month-honoring-black-heroes-and-history) | 2024-02-02 | not edited since 2024-02-02 |
| [/my-clinician-story](https://inheritedblooddisorders.world/my-clinician-story) | 2024-02-08 | not edited since 2024-02-08 |
| [/advocacy-with-who](https://inheritedblooddisorders.world/advocacy-with-who) | 2024-02-08 | not edited since 2024-02-08 |
| [/training-mentorship-capacity-building](https://inheritedblooddisorders.world/training-mentorship-capacity-building) | 2024-02-16 | not edited since 2024-02-16; time-sensitive wording: "deadline" |
| [/a-call-for-mentors](https://inheritedblooddisorders.world/a-call-for-mentors) | 2024-02-16 | not edited since 2024-02-16; time-sensitive wording: "Call for Mentors" |
| [/join-the-team](https://inheritedblooddisorders.world/join-the-team) | 2024-02-20 | not edited since 2024-02-20 |
| [/job-postings](https://inheritedblooddisorders.world/job-postings) | 2024-02-20 | not edited since 2024-02-20 |
| [/gansid-year-2023-in-review](https://inheritedblooddisorders.world/gansid-year-2023-in-review) | 2024-02-22 | not edited since 2024-02-22; past-year event in title/URL |
| [/submit-your-story](https://inheritedblooddisorders.world/submit-your-story) | 2024-03-08 | not edited since 2024-03-08 |
| [/mentee-opportunities](https://inheritedblooddisorders.world/mentee-opportunities) | 2024-03-23 | not edited since 2024-03-23 |
| [/about-gansid-congress](https://inheritedblooddisorders.world/about-gansid-congress) | 2024-05-04 | not edited since 2024-05-04; time-sensitive wording: "Coming Soon" |
| [/speakers-2](https://inheritedblooddisorders.world/speakers-2) | 2024-05-04 | not edited since 2024-05-04; time-sensitive wording: "Coming Soon" |
| [/congress-2024](https://inheritedblooddisorders.world/congress-2024) | 2024-05-09 | not edited since 2024-05-09; past-year event in title/URL |
| [/why-attend-congress-2024](https://inheritedblooddisorders.world/why-attend-congress-2024) | 2024-05-09 | not edited since 2024-05-09; past-year event in title/URL |
| [/dr-leon-tshilolo](https://inheritedblooddisorders.world/dr-leon-tshilolo) | 2024-05-12 | not edited since 2024-05-12 |
| [/dr-edward-donnell-ivy](https://inheritedblooddisorders.world/dr-edward-donnell-ivy) | 2024-05-12 | not edited since 2024-05-12 |
| [/dr-yee-yee-yap](https://inheritedblooddisorders.world/dr-yee-yee-yap) | 2024-05-12 | not edited since 2024-05-12 |
| [/dr-marimilia-pita](https://inheritedblooddisorders.world/dr-marimilia-pita) | 2024-05-12 | not edited since 2024-05-12 |
| [/meet-the-planning-team](https://inheritedblooddisorders.world/meet-the-planning-team) | 2024-05-12 | not edited since 2024-05-12 |
| [/featured-stories](https://inheritedblooddisorders.world/featured-stories) | 2024-05-15 | not edited since 2024-05-15 |
| [/social-media-sample-posts](https://inheritedblooddisorders.world/social-media-sample-posts) | 2024-05-22 | not edited since 2024-05-22 |
| [/ayoola-alaba-olajide](https://inheritedblooddisorders.world/ayoola-alaba-olajide) | 2024-06-06 | not edited since 2024-06-06 |
| [/support-programs](https://inheritedblooddisorders.world/support-programs) | 2024-06-10 | not edited since 2024-06-10 |
| [/world-sickle-cell-day-campaign-graphics](https://inheritedblooddisorders.world/world-sickle-cell-day-campaign-graphics) | 2024-06-14 | not edited since 2024-06-14 |
| [/dr-j-s-arora](https://inheritedblooddisorders.world/dr-j-s-arora) | 2024-07-17 | not edited since 2024-07-17 |
| [/southeast-asia-region-sear](https://inheritedblooddisorders.world/southeast-asia-region-sear) | 2024-07-17 | not edited since 2024-07-17 |
| [/gansid-members](https://inheritedblooddisorders.world/gansid-members) | 2024-07-30 | not edited since 2024-07-30 |
| [/africa-region-afr](https://inheritedblooddisorders.world/africa-region-afr) | 2024-08-02 | not edited since 2024-08-02 |
| [/mary-akua-ampomah](https://inheritedblooddisorders.world/mary-akua-ampomah) | 2024-08-29 | not edited since 2024-08-29 |
| [/riyad-elbard-canada](https://inheritedblooddisorders.world/riyad-elbard-canada) | 2024-09-17 | not edited since 2024-09-17 |
| [/program](https://inheritedblooddisorders.world/program) | 2024-09-19 | not edited since 2024-09-19 |
| [/dr-ahmad-qabil-khalib](https://inheritedblooddisorders.world/dr-ahmad-qabil-khalib) | 2024-09-25 | not edited since 2024-09-25 |
| [/shining-light-on-clinicians-serving-the-hereditary-blood-disorders-community](https://inheritedblooddisorders.world/shining-light-on-clinicians-serving-the-hereditary-blood-disorders-community) | 2024-09-26 | not edited since 2024-09-26 |
| [/pfizer-voluntarily-withdraws-all-lots-of-sickle-cell-disease-treatment-oxbryta-voxelotor-from-worldwide-markets](https://inheritedblooddisorders.world/pfizer-voluntarily-withdraws-all-lots-of-sickle-cell-disease-treatment-oxbryta-voxelotor-from-worldwide-markets) | 2024-09-26 | not edited since 2024-09-26 |
| [/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta](https://inheritedblooddisorders.world/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta) | 2024-09-26 | not edited since 2024-09-26 |
| [/the-gansid-inaugurates-october-18-as-world-inherited-blood-disorders-day](https://inheritedblooddisorders.world/the-gansid-inaugurates-october-18-as-world-inherited-blood-disorders-day) | 2024-10-17 | not edited since 2024-10-17 |
| [/sponsors-2](https://inheritedblooddisorders.world/sponsors-2) | 2024-10-17 | not edited since 2024-10-17 |
| [/bill-s-288-national-inherited-blood-disorders-day-in-canada](https://inheritedblooddisorders.world/bill-s-288-national-inherited-blood-disorders-day-in-canada) | 2024-11-03 | not edited since 2024-11-03 |
| [/bill-s-288_senator-cordy-speech_oct-30-2024-english](https://inheritedblooddisorders.world/bill-s-288_senator-cordy-speech_oct-30-2024-english) | 2024-11-03 | not edited since 2024-11-03; past-year event in title/URL |
| [/advocacy-on-inherited-blood-disorders-day](https://inheritedblooddisorders.world/advocacy-on-inherited-blood-disorders-day) | 2024-11-04 | not edited since 2024-11-04 |
| [/register](https://inheritedblooddisorders.world/register) | 2024-11-06 | not edited since 2024-11-06 |
| [/speakers-congress-2024](https://inheritedblooddisorders.world/speakers-congress-2024) | 2024-11-07 | not edited since 2024-11-07; past-year event in title/URL |
| [/other-advocacy-initiatives](https://inheritedblooddisorders.world/other-advocacy-initiatives) | 2024-11-18 | not edited since 2024-11-18 |
| [/roundtable-at-ash-2024](https://inheritedblooddisorders.world/roundtable-at-ash-2024) | 2024-12-12 | not edited since 2024-12-12; past-year event in title/URL |
| [/regions-of-the-gansid](https://inheritedblooddisorders.world/regions-of-the-gansid) | 2024-12-20 | not edited since 2024-12-20 |
| [/health-care-providers](https://inheritedblooddisorders.world/health-care-providers) | 2025-05-08 | time-sensitive wording: "upcoming" |
| [/world-sickle-cell-day-june-19-toolkit](https://inheritedblooddisorders.world/world-sickle-cell-day-june-19-toolkit) | 2025-06-01 | time-sensitive wording: "upcoming" |
| [/education3](https://inheritedblooddisorders.world/education3) | 2025-06-02 | time-sensitive wording: "Coming Soon" |
| [/about-the-congress-2025](https://inheritedblooddisorders.world/about-the-congress-2025) | 2025-06-02 | past-year event in title/URL |
| [/abstract](https://inheritedblooddisorders.world/abstract) | 2025-06-16 | time-sensitive wording: "Call For Abstracts" |
| [/member-led-projects](https://inheritedblooddisorders.world/member-led-projects) | 2025-06-30 | time-sensitive wording: "deadline" |
| [/webinar-videos](https://inheritedblooddisorders.world/webinar-videos) | 2025-09-01 | time-sensitive wording: "upcoming" |
| [/sponsors-of-congress-2025](https://inheritedblooddisorders.world/sponsors-of-congress-2025) | 2025-09-23 | past-year event in title/URL |
| [/congress-2025/registration-form-congress-2025](https://inheritedblooddisorders.world/congress-2025/registration-form-congress-2025) | 2025-11-12 | past-year event in title/URL |
| [/congress-e-book-2024](https://inheritedblooddisorders.world/congress-e-book-2024) | 2025-11-13 | past-year event in title/URL |
| [/congress-2025](https://inheritedblooddisorders.world/congress-2025) | 2025-12-05 | past-year event in title/URL |
| [/congress-clinicians-webcast-2024-videos](https://inheritedblooddisorders.world/congress-clinicians-webcast-2024-videos) | 2026-01-28 | past-year event in title/URL |
| [/hemophilia](https://inheritedblooddisorders.world/hemophilia) | 2026-03-21 | time-sensitive wording: "upcoming" |
| [/abstracts-submission-form](https://inheritedblooddisorders.world/abstracts-submission-form) | 2026-09-18 | time-sensitive wording: "deadline" |
| [/congress-2026/postgraduate-postdoctoral-abstract-india](https://inheritedblooddisorders.world/congress-2026/postgraduate-postdoctoral-abstract-india) | 2026-09-18 | time-sensitive wording: "REGISTER NOW" |
| [/congress-2026/opportunities](https://inheritedblooddisorders.world/congress-2026/opportunities) | 2026-09-18 | time-sensitive wording: "upcoming" |
| [/congress-2026](https://inheritedblooddisorders.world/congress-2026) | 2026-09-27 | time-sensitive wording: "REGISTER NOW" |

## Orphan pages (auto)

Published pages that are not in the menu and that no other page links to. Most are old drafts or superseded versions. Candidates to drop.

| Page | Last edited | Title |
|---|---|---|
| [/news](https://inheritedblooddisorders.world/news) | 2016-08-11 | News |
| [/about-us](https://inheritedblooddisorders.world/about-us) | 2023-01-19 | About Us |
| [/get-involved](https://inheritedblooddisorders.world/get-involved) | 2023-01-19 | Get involved |
| [/inherited-blood-disorders](https://inheritedblooddisorders.world/inherited-blood-disorders) | 2023-01-19 | Inherited Blood Disorders |
| [/governance](https://inheritedblooddisorders.world/governance) | 2023-01-19 | Governance |
| [/working-groups](https://inheritedblooddisorders.world/working-groups) | 2023-01-19 | Working Groups |
| [/strategic-affiliates](https://inheritedblooddisorders.world/strategic-affiliates) | 2023-01-19 | Strategic Affiliates |
| [/executive-advisory-council](https://inheritedblooddisorders.world/executive-advisory-council) | 2023-04-16 | Executive Advisory Council |
| [/the_events](https://inheritedblooddisorders.world/the_events) | 2023-01-24 | Events |
| [/programs](https://inheritedblooddisorders.world/programs) | 2023-07-22 | Programs |
| [/gansids-events](https://inheritedblooddisorders.world/gansids-events) | 2023-01-22 | GANSID’s Events |
| [/gansid-events](https://inheritedblooddisorders.world/gansid-events) | 2023-01-23 | GANSID-Events |
| [/affiliates](https://inheritedblooddisorders.world/affiliates) | 2023-06-12 | Affiliates |
| [/education3](https://inheritedblooddisorders.world/education3) | 2025-06-02 | Education |
| [/care-and-treatment](https://inheritedblooddisorders.world/care-and-treatment) | 2023-07-22 | Care and Treatment |
| [/thanks-for-your-feedback](https://inheritedblooddisorders.world/thanks-for-your-feedback) | 2023-09-02 | Thanks for your feedback |
| [/2100-2](https://inheritedblooddisorders.world/2100-2) | 2023-11-06 | video test |
| [/inaugural-congress-2023](https://inheritedblooddisorders.world/inaugural-congress-2023) | 2023-11-15 | Inaugural Congress 2023 |
| [/downloadable-brochures](https://inheritedblooddisorders.world/downloadable-brochures) | 2023-11-14 | Downloadable Brochures |
| [/education](https://inheritedblooddisorders.world/education) | 2025-06-02 | Education |
| [/clinician-online-forum](https://inheritedblooddisorders.world/clinician-online-forum) | 2023-12-19 | Clinician Online Forum |
| [/a-call-for-trainers-and-mentors](https://inheritedblooddisorders.world/a-call-for-trainers-and-mentors) | 2024-01-01 | A Call for Trainers and Mentors |
| [/my-clinician-story](https://inheritedblooddisorders.world/my-clinician-story) | 2024-02-08 | My Clinician Story |
| [/training-mentorship-capacity-building](https://inheritedblooddisorders.world/training-mentorship-capacity-building) | 2024-02-16 | Training, Mentorship, & Capacity Building |
| [/join-the-team](https://inheritedblooddisorders.world/join-the-team) | 2024-02-20 | Join the Team |
| [/gansid-year-2023-in-review](https://inheritedblooddisorders.world/gansid-year-2023-in-review) | 2024-02-22 | GANSID Year 2023 In Review |
| [/congress-2024](https://inheritedblooddisorders.world/congress-2024) | 2024-05-09 | Congress 2024 |
| [/about-gansid-congress](https://inheritedblooddisorders.world/about-gansid-congress) | 2024-05-04 | About GANSID Congress |
| [/speakers-2](https://inheritedblooddisorders.world/speakers-2) | 2024-05-04 | Speakers |
| [/clinical-trials](https://inheritedblooddisorders.world/clinical-trials) | 2025-01-18 | Clinical Trials |
| [/clinical-trials-2](https://inheritedblooddisorders.world/clinical-trials-2) | 2025-02-19 | clinical trials |
| [/congress-2025](https://inheritedblooddisorders.world/congress-2025) | 2025-12-05 | Congress 2025 |
| [/about-the-congress-2025](https://inheritedblooddisorders.world/about-the-congress-2025) | 2025-06-02 | About the Congress 2025 |
| [/registration-choice](https://inheritedblooddisorders.world/registration-choice) | 2025-06-05 | Registration |
| [/webinars](https://inheritedblooddisorders.world/webinars) | 2025-09-11 | Webinars |
| [/congress-clinicians-webcast-2024-videos](https://inheritedblooddisorders.world/congress-clinicians-webcast-2024-videos) | 2026-01-28 | Congress-Clinicians Webcast 2024-videos |
| [/hemoglobinopathies/sickle-cell-disease-2](https://inheritedblooddisorders.world/hemoglobinopathies/sickle-cell-disease-2) | 2026-03-11 | Sickle Cell Disease |
| [/resources/inherited-red-blood-cell-enzymopathy-disorders](https://inheritedblooddisorders.world/resources/inherited-red-blood-cell-enzymopathy-disorders) | 2026-02-28 | Inherited Red Blood Cell Enzymopathy Disorders |
| [/resources/bone-marrow-failure-syndromes](https://inheritedblooddisorders.world/resources/bone-marrow-failure-syndromes) | 2026-02-28 | Bone Marrow Failure Syndromes |
| [/resources/inherited-red-blood-cell-enzymopathy-disorders/glucose-6-phosphate-dehydrogenase-disorder](https://inheritedblooddisorders.world/resources/inherited-red-blood-cell-enzymopathy-disorders/glucose-6-phosphate-dehydrogenase-disorder) | 2026-02-28 | Glucose-6-phosphate dehydrogenase Disorder |
| [/resources/bleeding-disorders/bleeding-disorder](https://inheritedblooddisorders.world/resources/bleeding-disorders/bleeding-disorder) | 2026-08-11 | Bleeding Disorder |
| [/sickle-cell-disease/cheat-codes-a-sickle-cell-podcast-from-agios](https://inheritedblooddisorders.world/sickle-cell-disease/cheat-codes-a-sickle-cell-podcast-from-agios) | 2026-03-11 | Cheat Codes: A Sickle Cell Podcast from AGIOS |
| [/hemoglobinopathies/sickle-cell-disease-2/podcasts-and-videos-for-sickle-cell-disease](https://inheritedblooddisorders.world/hemoglobinopathies/sickle-cell-disease-2/podcasts-and-videos-for-sickle-cell-disease) | 2026-06-06 | Podcasts and Videos for Sickle Cell Disease |
| [/clinical-trials-resources/presentations-for-clinical-trials-resources](https://inheritedblooddisorders.world/clinical-trials-resources/presentations-for-clinical-trials-resources) | 2026-03-11 | Presentations for Clinical Trials Resources |
| [/congress-2026/about-the-gansid-congress-2026](https://inheritedblooddisorders.world/congress-2026/about-the-gansid-congress-2026) | 2026-03-29 | About the Congress 2026 |
| [/congress-2026/local-planning-team](https://inheritedblooddisorders.world/congress-2026/local-planning-team) | 2026-06-05 | Local Planning Team |
| [/videos/gansid-webinar-series-effective-leadership-style-dr-annette-akinsete](https://inheritedblooddisorders.world/videos/gansid-webinar-series-effective-leadership-style-dr-annette-akinsete) | 2025-09-12 | GANSID Webinar Series | Effective Leadership Style | Dr. Annette Akinsete |

## Thin pages (auto)

Pages with under 40 words of text. Many are pure image or video pages (fine), and some are empty landing pages (e.g. `/news`, `/about-us`, `/programs`) that should become real section landing pages or be removed.

| Page | Words | Images | Embeds |
|---|---|---|---|
| [/news](https://inheritedblooddisorders.world/news) | 1 | 0 | 0 |
| [/about-us](https://inheritedblooddisorders.world/about-us) | 4 | 0 | 0 |
| [/education-and-resources](https://inheritedblooddisorders.world/education-and-resources) | 3 | 0 | 0 |
| [/get-involved](https://inheritedblooddisorders.world/get-involved) | 5 | 0 | 0 |
| [/inherited-blood-disorders](https://inheritedblooddisorders.world/inherited-blood-disorders) | 7 | 0 | 0 |
| [/governance](https://inheritedblooddisorders.world/governance) | 23 | 0 | 0 |
| [/working-groups](https://inheritedblooddisorders.world/working-groups) | 5 | 0 | 0 |
| [/strategic-affiliates](https://inheritedblooddisorders.world/strategic-affiliates) | 5 | 0 | 0 |
| [/the_events](https://inheritedblooddisorders.world/the_events) | 4 | 0 | 0 |
| [/programs](https://inheritedblooddisorders.world/programs) | 3 | 0 | 0 |
| [/gansids-global-gathering-2023](https://inheritedblooddisorders.world/gansids-global-gathering-2023) | 20 | 5 | 0 |
| [/gansids-events](https://inheritedblooddisorders.world/gansids-events) | 7 | 0 | 0 |
| [/gansid-events](https://inheritedblooddisorders.world/gansid-events) | 5 | 0 | 0 |
| [/pictures](https://inheritedblooddisorders.world/pictures) | 24 | 10 | 0 |
| [/the-videos](https://inheritedblooddisorders.world/the-videos) | 6 | 4 | 0 |
| [/education3](https://inheritedblooddisorders.world/education3) | 3 | 0 | 0 |
| [/care-and-treatment](https://inheritedblooddisorders.world/care-and-treatment) | 5 | 0 | 0 |
| [/agenda](https://inheritedblooddisorders.world/agenda) | 1 | 0 | 0 |
| [/registration](https://inheritedblooddisorders.world/registration) | 19 | 0 | 0 |
| [/thanks-for-your-feedback](https://inheritedblooddisorders.world/thanks-for-your-feedback) | 15 | 1 | 0 |
| [/2100-2](https://inheritedblooddisorders.world/2100-2) | 2 | 0 | 1 |
| [/downloadable-brochures](https://inheritedblooddisorders.world/downloadable-brochures) | 2 | 0 | 0 |
| [/resources](https://inheritedblooddisorders.world/resources) | 1 | 5 | 0 |
| [/clinician-online-forum](https://inheritedblooddisorders.world/clinician-online-forum) | 5 | 0 | 0 |
| [/join-the-team](https://inheritedblooddisorders.world/join-the-team) | 3 | 0 | 0 |
| [/featured-stories](https://inheritedblooddisorders.world/featured-stories) | 14 | 4 | 0 |
| [/about-gansid-congress](https://inheritedblooddisorders.world/about-gansid-congress) | 5 | 0 | 0 |
| [/program](https://inheritedblooddisorders.world/program) | 1 | 0 | 0 |
| [/speakers-2](https://inheritedblooddisorders.world/speakers-2) | 3 | 0 | 0 |
| [/sponsors-2](https://inheritedblooddisorders.world/sponsors-2) | 39 | 4 | 0 |
| [/register](https://inheritedblooddisorders.world/register) | 33 | 0 | 0 |
| [/congress-e-book-2024](https://inheritedblooddisorders.world/congress-e-book-2024) | 4 | 0 | 1 |
| [/clinical-trials-2](https://inheritedblooddisorders.world/clinical-trials-2) | 3 | 0 | 1 |
| [/clinical-trials-resources](https://inheritedblooddisorders.world/clinical-trials-resources) | 8 | 3 | 0 |
| [/webinars](https://inheritedblooddisorders.world/webinars) | 9 | 0 | 0 |
| [/hemoglobinopathies](https://inheritedblooddisorders.world/hemoglobinopathies) | 1 | 2 | 0 |
| [/congress-e-book](https://inheritedblooddisorders.world/congress-e-book) | 10 | 0 | 0 |
| [/hemoglobinopathies/sickle-cell-disease-2](https://inheritedblooddisorders.world/hemoglobinopathies/sickle-cell-disease-2) | 9 | 3 | 0 |
| [/resources/inherited-red-blood-cell-enzymopathy-disorders](https://inheritedblooddisorders.world/resources/inherited-red-blood-cell-enzymopathy-disorders) | 6 | 2 | 0 |
| [/resources/bone-marrow-failure-syndromes](https://inheritedblooddisorders.world/resources/bone-marrow-failure-syndromes) | 4 | 2 | 0 |
| [/sickle-cell-disease/presentations-for-sickle-cell-disease](https://inheritedblooddisorders.world/sickle-cell-disease/presentations-for-sickle-cell-disease) | 5 | 1 | 0 |
| [/resources/bone-marrow-failure-syndromes/aplastic-anemia](https://inheritedblooddisorders.world/resources/bone-marrow-failure-syndromes/aplastic-anemia) | 7 | 3 | 0 |
| [/resources/bone-marrow-failure-syndromes/fanconi-anemia](https://inheritedblooddisorders.world/resources/bone-marrow-failure-syndromes/fanconi-anemia) | 7 | 3 | 0 |
| [/resources/inherited-red-blood-cell-enzymopathy-disorders/pyruvate-kinase-deficiency](https://inheritedblooddisorders.world/resources/inherited-red-blood-cell-enzymopathy-disorders/pyruvate-kinase-deficiency) | 8 | 3 | 0 |
| [/resources/inherited-red-blood-cell-enzymopathy-disorders/glucose-6-phosphate-dehydrogenase-disorder](https://inheritedblooddisorders.world/resources/inherited-red-blood-cell-enzymopathy-disorders/glucose-6-phosphate-dehydrogenase-disorder) | 10 | 3 | 0 |
| [/resources/hereditary-spherocytosis-2](https://inheritedblooddisorders.world/resources/hereditary-spherocytosis-2) | 7 | 3 | 0 |
| [/resources/bleeding-disorders/bleeding-disorder](https://inheritedblooddisorders.world/resources/bleeding-disorders/bleeding-disorder) | 7 | 3 | 0 |
| [/resources/bleeding-disorders](https://inheritedblooddisorders.world/resources/bleeding-disorders) | 8 | 3 | 0 |
| [/resources/thalassemia-disorders-2](https://inheritedblooddisorders.world/resources/thalassemia-disorders-2) | 8 | 3 | 0 |
| [/sickle-cell-disease/presentations-for-sickle-cell-disease/presentations-for-sickle-cell-disease-india](https://inheritedblooddisorders.world/sickle-cell-disease/presentations-for-sickle-cell-disease/presentations-for-sickle-cell-disease-india) | 6 | 0 | 0 |
| [/sickle-cell-disease/cheat-codes-a-sickle-cell-podcast-from-agios](https://inheritedblooddisorders.world/sickle-cell-disease/cheat-codes-a-sickle-cell-podcast-from-agios) | 8 | 1 | 0 |
| [/hemoglobinopathies/sickle-cell-disease-2/podcasts-and-videos-for-sickle-cell-disease](https://inheritedblooddisorders.world/hemoglobinopathies/sickle-cell-disease-2/podcasts-and-videos-for-sickle-cell-disease) | 7 | 1 | 2 |
| [/clinical-trials-resources/podcasts-and-videos-for-clinical-trials-resources](https://inheritedblooddisorders.world/clinical-trials-resources/podcasts-and-videos-for-clinical-trials-resources) | 7 | 0 | 1 |
| [/clinical-trials-resources/presentations-for-clinical-trials-resources](https://inheritedblooddisorders.world/clinical-trials-resources/presentations-for-clinical-trials-resources) | 5 | 0 | 0 |
| [/congress-2026/program-congress-2026](https://inheritedblooddisorders.world/congress-2026/program-congress-2026) | 3 | 0 | 1 |
| [/congress-2026/registration](https://inheritedblooddisorders.world/congress-2026/registration) | 1 | 0 | 1 |
| [/congress-2026/local-planning-team](https://inheritedblooddisorders.world/congress-2026/local-planning-team) | 16 | 5 | 0 |
| [/congress-2026/about-the-gansid-congress-2026/sponsors](https://inheritedblooddisorders.world/congress-2026/about-the-gansid-congress-2026/sponsors) | 30 | 2 | 0 |
| [/congress-2026/about-the-gansid-congress-2026/exhibitors](https://inheritedblooddisorders.world/congress-2026/about-the-gansid-congress-2026/exhibitors) | 38 | 0 | 0 |
| [/policies-and-guidelines](https://inheritedblooddisorders.world/policies-and-guidelines) | 3 | 3 | 0 |
| [/resources/bleeding-disorders/podcasts-and-videos-for-bleeding-disorder](https://inheritedblooddisorders.world/resources/bleeding-disorders/podcasts-and-videos-for-bleeding-disorder) | 6 | 0 | 3 |
| [/resources/bleeding-disorders/presentations-for-bleeding-disorder](https://inheritedblooddisorders.world/resources/bleeding-disorders/presentations-for-bleeding-disorder) | 4 | 1 | 0 |
| [/about-us/our-partners](https://inheritedblooddisorders.world/about-us/our-partners) | 36 | 1 | 0 |
| [/congress-2026/speakers](https://inheritedblooddisorders.world/congress-2026/speakers) | 1 | 0 | 0 |

## Heavy files

| File | Size |
|---|---|
| 2026/06/SCD%20Thala%20Curative%20Therapies.mov | 1289.9 MB |
| 2026/06/Sickle%20Cell%20Disease%20Overview.mov | 1279.5 MB |
| 2026/06/Hemophilia-Blood-Product-Support.mov | 84.0 MB |
| 2026/03/TILE-1-Become-GANSID-s-Member-Organization.png | 4.2 MB |
| 2026/10/2117a-copy-m.png | 3.9 MB |
| 2026/03/TILE-5-Mentorship-Program.png | 3.9 MB |
| 2026/03/TILE-3-Why-Attend-Congress-2026.png | 3.7 MB |
| 2026/10/Kasthuri-hi-R-S-K.png | 3.7 MB |
| 2023/02/IBD_Nigeria_2023_9.png | 3.5 MB |
| 2023/02/IBD_Nigeria_2023_3.png | 3.4 MB |
| 2024/12/ash-2024-20.png | 3.2 MB |
| 2025/11/20.png | 3.1 MB |
| 2025/11/6.png | 3.0 MB |
| 2025/11/19.png | 3.0 MB |
| 2026/10/Deepa-Anantha-Laxmi-N.V-scaled.png | 2.8 MB |
| 2023/02/IBD_Nigeria_2023_6.png | 2.7 MB |
| 2023/02/IBD_Nigeria_2023_8.png | 2.6 MB |
| 2025/11/4.png | 2.6 MB |
| 2025/11/30.png | 2.6 MB |
| 2023/02/IBD_Nigeria_2023_1.png | 2.6 MB |
| 2024/12/ash-2024-17.png | 2.5 MB |
| 2025/11/3.png | 2.5 MB |
| 2025/11/29.png | 2.5 MB |
| 2023/03/frontrotate-4.png | 2.4 MB |
| 2026/04/Hanny-Al-Samkari.png | 2.4 MB |

…and {max(0,len(I['heavy_images'])-25)} more over 1.5 MB (full list in `assets.csv`).

## Weak or missing alt text (auto)

| Page | Images with no or meaningless alt |
|---|---|
| [/speakers](https://inheritedblooddisorders.world/speakers) | 45 |
| [/board-of-directors](https://inheritedblooddisorders.world/board-of-directors) | 8 |
| [/gansids-global-gathering-2023](https://inheritedblooddisorders.world/gansids-global-gathering-2023) | 5 |
| [/gansid-launching](https://inheritedblooddisorders.world/gansid-launching) | 5 |
| [/gansid-roundtable-at-ash](https://inheritedblooddisorders.world/gansid-roundtable-at-ash) | 5 |
| [/congress-2025](https://inheritedblooddisorders.world/congress-2025) | 5 |
| [/congress-videos](https://inheritedblooddisorders.world/congress-videos) | 4 |
| [/access-the-patients-webcasts](https://inheritedblooddisorders.world/access-the-patients-webcasts) | 4 |
| [/roundtable-meetings](https://inheritedblooddisorders.world/roundtable-meetings) | 3 |
| [/sickle-cell-disease](https://inheritedblooddisorders.world/sickle-cell-disease) | 3 |
| [/members-events](https://inheritedblooddisorders.world/members-events) | 3 |
| [/gansid-members](https://inheritedblooddisorders.world/gansid-members) | 3 |
| [/global-meetings-videos](https://inheritedblooddisorders.world/global-meetings-videos) | 3 |
| [/webinar-videos](https://inheritedblooddisorders.world/webinar-videos) | 3 |
| [/congress-clinician-webcast-videos](https://inheritedblooddisorders.world/congress-clinician-webcast-videos) | 3 |
| [/global-sickle-cell-disease-registry-the-gansid-takes-a-giant-step-forward](https://inheritedblooddisorders.world/global-sickle-cell-disease-registry-the-gansid-takes-a-giant-step-forward) | 2 |
| [/thalassemia](https://inheritedblooddisorders.world/thalassemia) | 2 |
| [/hemophilia](https://inheritedblooddisorders.world/hemophilia) | 2 |
| [/regional-networks](https://inheritedblooddisorders.world/regional-networks) | 2 |
| [/executive-advisory-council](https://inheritedblooddisorders.world/executive-advisory-council) | 2 |
| [/health-care-providers](https://inheritedblooddisorders.world/health-care-providers) | 2 |
| [/gansid-congress-2023](https://inheritedblooddisorders.world/gansid-congress-2023) | 2 |
| [/inaugural-congress-2023](https://inheritedblooddisorders.world/inaugural-congress-2023) | 2 |
| [/education](https://inheritedblooddisorders.world/education) | 2 |
| [/featured-stories](https://inheritedblooddisorders.world/featured-stories) | 2 |
| [/advocacy-videos](https://inheritedblooddisorders.world/advocacy-videos) | 2 |
| [/](https://inheritedblooddisorders.world/) | 1 |
| [/black-history-month-honoring-black-heroes-and-history](https://inheritedblooddisorders.world/black-history-month-honoring-black-heroes-and-history) | 1 |
| [/dr-adekunle-adekile-eastern-mediterranean-region](https://inheritedblooddisorders.world/dr-adekunle-adekile-eastern-mediterranean-region) | 1 |
| [/mrs-lanre-tunji-ajayi-m-s-m](https://inheritedblooddisorders.world/mrs-lanre-tunji-ajayi-m-s-m) | 1 |
| [/world-sickle-cell-day-campaign-graphics](https://inheritedblooddisorders.world/world-sickle-cell-day-campaign-graphics) | 1 |
| [/registry-and-clinical-trial-seminars-maiduguri-nigeria](https://inheritedblooddisorders.world/registry-and-clinical-trial-seminars-maiduguri-nigeria) | 1 |
| [/advocacy-events](https://inheritedblooddisorders.world/advocacy-events) | 1 |
| [/wibd-awareness-day-pictures](https://inheritedblooddisorders.world/wibd-awareness-day-pictures) | 1 |
| [/prof-prantar-chakrabarti](https://inheritedblooddisorders.world/prof-prantar-chakrabarti) | 1 |
| [/lalit-kishor-pargi](https://inheritedblooddisorders.world/lalit-kishor-pargi) | 1 |
| [/casgevy-a-cure-for-sickle-cell-thalassemia-disorders](https://inheritedblooddisorders.world/casgevy-a-cure-for-sickle-cell-thalassemia-disorders) | 1 |
| [/prof-jm-dangou](https://inheritedblooddisorders.world/prof-jm-dangou) | 1 |
| [/adekunle-adekile-md-phd-kuwait-university](https://inheritedblooddisorders.world/adekunle-adekile-md-phd-kuwait-university) | 1 |
| [/laure-joseph-md-hopital-necker-enfants-malades-paris](https://inheritedblooddisorders.world/laure-joseph-md-hopital-necker-enfants-malades-paris) | 1 |
