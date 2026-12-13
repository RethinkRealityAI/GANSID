# GANSID website content inventory

Everything on https://inheritedblooddisorders.world, captured 19 Nov 2026 and organized for migration into the new Next.js site.

## Start here

| File | What it's for |
|---|---|
| `pages/home.md` | Home page, hand-transcribed (most home copy lives inside images). **Start here for the homepage build.** |
| `sitemap.md` | The current main menu tree, then every live page grouped by section with title, menu position, last-edited date, word count and inbound links. |
| `issues.md` | Broken, duplicate, outdated, orphaned, thin and heavy content, with the top 10 decisions to make. |
| `people.md` / `people.json` | 194 unique people (board, speakers, committees, e-course authors), merged from 247 profile pages, with bio, photo URL and roles. |
| `forms.md` | All 20 Gravity Forms with every field, required flag and options, ready to rebuild. |
| `pages/<section>/<path>.md` | One Markdown file per page: YAML front matter (url, title, menu position, last edited, categories, documents, embeds) and the body as Markdown with images and links kept. |
| `content.json` | Same as the Markdown, machine-readable, one object per page: headings, images (src + alt), links, documents, embeds, forms, slider and markdown. Use it for import scripts. |
| `navigation.json` | The header menu as a nested tree. |
| `assets.csv` | Every image, document and video referenced (1,813 URLs): type, size, thumbnail flag, which pages use it, and where it's saved locally. |

## Numbers

- **680 URLs crawled.** That breaks down into 502 unique live pages, 156 auto-generated archive listings (author, category), aliases and redirects, and 3 that return 404.
- **Live pages by type:**
  - 187 regular pages
  - 247 people profiles (194 unique people)
  - 46 news/blog posts
  - 30 photo galleries
  - 6 demo "member" pages, which are placeholders and must not be migrated
- **Live pages by section:**
  - About Us: 16
  - Programs: 23
  - Congress: 33
  - Get Involved: 9
  - Events: 8
  - Resources: 20
  - News/blog: 45
  - Galleries: 29
  - Pages that are neither in the menu nor under a known section: 63
- **Files:**
  - 1,654 media files downloaded (3.3 GB, including two 1.3 GB videos)
  - 13 linked documents (PDFs)
  - 140 external links checked

## Where the raw files are

On Dapo's computer at `Documents\GANSID-Website-Scrape\`:
- `raw\html\` holds the original HTML of every page.
- `raw\assets\` holds every downloaded image, PDF and video in WordPress's `year/month/` folders. `assets.csv` → `local_file` gives each one's path.
- `home-images\` holds the home banners and tiles. They're also copied to `home-assets/` here.
- `tools\crawl.py` is the crawler. Re-run it with `python tools\crawl.py` to refresh the crawl before launch.

## Notes on method

- Body text is taken from the page's main content area. The header menu, footer, share buttons, author bylines and the Google Translate widget are stripped.
- Image links in the Markdown point at the live site. Most are WordPress thumbnails (`-300x200`). `people.json` already points at full-size originals; for others, strip the `-WxH` suffix.
- Revolution Slider banners are listed with their link targets at the top of the page file.

## In the repo

This folder is the old WordPress site's content, committed word for word (13 Dec 2026) so it is kept in version control until it moves into the CMS database. Do not edit these files to change the live site: they are the source of truth for what the old site said. Photos and PDFs go under `public/wp-content/uploads/YYYY/MM/` at the same paths as on the old site, so every old reference keeps working once the domain is stripped; `media-needed.txt` lists the files the built site uses. Large videos go to YouTube, not the repo.

How the site uses this folder:
- `src/lib/legacy.ts` publishes every old page at its old address (route `src/app/[...slug]`), cleaning only widget debris and replacing raw form text with an "Open the form" button. Known old-site errors are corrected there (`CORRECTIONS`), never in these files.
- `src/content/replaced.ts` lists old pages a redesigned page now carries. Those addresses redirect (written to `out/_redirects` at build) and the redesigned page shows their full text under "Full text from the original site".
- News posts carried over read their text from `content.json` (`src/lib/news-content.ts`).
- `/site-map` lists the old menu and every other old page, so nothing is unreachable.
