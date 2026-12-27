# RevNook website

Multi-page site with a blog, built with [Eleventy](https://www.11ty.dev/) and Tailwind CSS. Netlify builds it automatically from GitHub every time something changes.

## Pages

| Page | Address | Edit this file |
|---|---|---|
| Home | `/` | `src/index.njk` |
| Services | `/services/` | `src/services.njk` |
| How it works | `/how-it-works/` | `src/how-it-works.njk` |
| About | `/about/` | `src/about.njk` |
| FAQ | `/faq/` | `src/_data/faq.json` (questions and answers) |
| Contact | `/contact/` | `src/contact.njk` |
| Blog | `/blog/` | posts live in `src/blog/posts/` |

Shared pieces (hero, process, fit section, bio, contact band, footer) are in `src/_includes/sections/`. Change one there and it updates on every page that uses it.

## Hosting

The site is hosted on **Netlify**, which builds it from this GitHub repo on every change to `main` (settings in `netlify.toml`: build command `npm run build`, publish folder `_site`).

- **Address:** https://revnookstagingsite.netlify.app
- **When you add your domain** (getrevnook.com): add it in Netlify under Domain management, then set `url` in `src/_data/site.json` to `https://getrevnook.com`. Leave `pathPrefix` as `"/"`.

## Replacing your current site on GitHub (one time)

This project needs a build step, so it replaces the old files rather than sitting next to them.

1. In your GitHub repo, delete the old `site/`, `source/`, `netlify.toml` and `README.md` (open each → ⋯ → Delete, then commit).
2. Click **Add file → Upload files** and drag in **everything inside this folder**, including the hidden files `.pages.yml` and `.gitignore`. On a Mac, press **Cmd + Shift + .** in Finder to show hidden files.
3. Commit. Netlify reads the new `netlify.toml`, runs `npm run build`, and publishes the `_site` folder. The first build takes 1 to 2 minutes.
4. In Netlify, open **Site configuration → Build & deploy → Build settings** and make sure **Base directory is empty**. `netlify.toml` handles the rest.

## Your settings, all in one file: `src/_data/site.json`

- **`url`**: your website address. It's set to the Netlify staging address for now. **When you buy your domain, change this one line** (for example to `https://getrevnook.com`). Every page address, the sitemap, structured data, robots.txt, llms.txt and the RSS feed update automatically.
- **`bookingUrl`**: paste your Google Calendar booking page or Calendly link here. Every "Let's talk" button on the contact band will use it. Leave it empty and the button opens an email instead.
- **`auditBookingUrl`**: your Calendly link for the ad landing page (`/sales-audit/`, file `src/sales-audit.njk`). The calendar shows after someone fills in the form. Their answers are saved in Netlify under **Forms**, which needs form detection turned on.
- **`email`** and **`phone`**: update if your contact details change, for example once your domain email is set up.

## Writing blog posts

### Option A: Pages CMS (recommended, browser editor)

1. Go to https://pagescms.org and sign in with GitHub.
2. Choose this repository. It reads `.pages.yml` and shows a **Blog posts** section.
3. Click **Add an entry**, fill in the title, summary, date and keywords, and write the post.
4. Click **Save**. That commits to GitHub, and Netlify publishes the post within a couple of minutes.

Tick **Draft** to save a post without publishing it. You can also edit the FAQ from Pages CMS.

### Option B: on GitHub directly

Add a new file in `src/blog/posts/` named like `2027-01-15-your-post-slug.md`:

```markdown
---
title: "Your Post Title With the Main Keyword"
description: "One or two sentences (about 150 characters) shown in Google results."
date: 2027-01-15
keywords: ["main keyword", "secondary keyword"]
draft: false
---

Write the post here in Markdown. Use ## for section headings.
```

The address becomes `/blog/your-post-slug/`.

## Blog SEO checklist (for every post)

- **One main keyword per post**, in the title, the summary, the first paragraph and at least one `##` heading.
- **Answer a real question** an agency owner would search, for example "how to get clients for a marketing agency". Clear answers near the top help with Google's AI results and AI assistants.
- **Link to at least one page** (Services, How it works or Contact) and one related post.
- **Aim for 800 to 1,500 words** of genuinely useful advice. Quality beats length.
- **Publish consistently.** One solid post every 2 to 4 weeks beats ten posts in one month.
- After publishing, use **Google Search Console → URL Inspection → Request indexing** to speed things up.

## Working on your computer (optional)

```
npm install
npm start        # live preview at http://localhost:8080
npm run build    # production build into _site/
```

Requires Node.js 20 or newer.

## Ad landing page: `/fit-call/`

A single-page landing page for Instagram and Facebook ads, with no menu or links. It's hidden from Google (noindex) and left out of the sitemap. Edit `src/fit-call.njk`. All test settings are in the labeled block at the top:

- **`calendarUrl`**: your Google Calendar booking page embed link (Calendar → your appointment schedule → Share → Website embed → copy the link inside `src="..."`).
- **`headlineDefault`**: `"a"` ("Your agency's pipeline runs on referrals?") or `"b"` ("Good agencies deserve to grow."). For a split test, point two ads at `/fit-call/?h=a` and `/fit-call/?h=b`.
- **`buttonText`** / **`stickyText`**: the main button and the sticky mobile button.
- **`showPrice`**: `true` shows the pricing, `false` shows "Founding partner rate — ask on the call".

**Meta Pixel:** paste your Pixel code between the `META PIXEL: START` and `END` markers in `src/_includes/layouts/landing.njk`. The page already sends a `BookButtonClick` custom event when a booking button is tapped and `CalendarInteract` when someone starts using the calendar. See the `META "SCHEDULE" EVENT` comment in `src/fit-call.njk` for tracking completed bookings.
