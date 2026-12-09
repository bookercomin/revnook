# RevNook website: Netlify deploy guide

## What's in this folder

```
revnook-website/
├── site/                 ← THIS is the website. Drag this folder into Netlify.
│   ├── index.html        The homepage (all text is plain HTML, readable by Google and AI crawlers)
│   ├── 404.html          Branded "page not found" page
│   ├── styles.css        Compiled Tailwind styles
│   ├── robots.txt        Tells search engines and AI crawlers they're welcome
│   ├── sitemap.xml       List of pages for Google and Bing
│   ├── llms.txt          Plain-text summary of RevNook for AI assistants
│   ├── site.webmanifest  App icon and theme color
│   ├── _headers          Netlify security and caching settings
│   ├── images/           Logo, headshot, client logo, favicons, link-preview image
│   └── fonts/            Montserrat, self-hosted for speed
├── source/               Only needed if you change styles (see "Editing" below)
├── netlify.toml          Only used if you deploy from GitHub
└── README.md             This file
```

## Deploy in 5 minutes (drag and drop)

1. Unzip this download.
2. Sign up or log in at https://app.netlify.com (the free plan is fine).
3. Go to **Sites → Add new site → Deploy manually**.
4. Drag the **`site`** folder (not the whole `revnook-website` folder) onto the upload area.
5. Netlify gives you a temporary address like `random-name.netlify.app`. Open it to check everything.

To update the site later: go to your site in Netlify → **Deploys** → drag the updated `site` folder in again.

## Connect revnook.com

1. In Netlify: **Domain management → Add a domain** → type `revnook.com`.
2. Follow Netlify's DNS instructions (either point your registrar's nameservers to Netlify, or add the records it shows you).
3. Netlify turns on HTTPS automatically once the domain connects.

The site is set up for **https://revnook.com** (no "www"). If you choose `www.revnook.com` as the main address instead, update the address in `index.html` (canonical, og:url, structured data), `sitemap.xml`, `robots.txt` and `llms.txt`.

## After launch: get found

1. **Google Search Console** (https://search.google.com/search-console): add revnook.com, verify it, then submit `https://revnook.com/sitemap.xml`.
2. **Bing Webmaster Tools** (https://www.bing.com/webmasters): import from Google Search Console. Bing results also power Microsoft Copilot and are used by several AI search tools.
3. **Google Business Profile**: set one up as a service-area business.
4. **LinkedIn**: put the website URL on the RevNook company page and your personal profile.
5. **Test your link preview**: paste the URL into LinkedIn's Post Inspector (https://www.linkedin.com/post-inspector/).

## Add your booking link

Open `site/index.html`, search for `BOOKING_URL`, and paste your Google Calendar booking page or Calendly link between the quotes:

```js
var BOOKING_URL = 'https://calendar.app.google/your-link';
```

Until then, "Let's talk" opens an email to booker@revnook.com.

## Editing

- **Changing text:** edit `site/index.html` directly and redeploy. Every word on the page is in that file.
- **Changing styles or adding new Tailwind classes:** rebuild `styles.css` so the new classes are included:
  ```
  cd source
  npm install
  npm run build:css
  ```
  (Requires Node.js. Text-only edits don't need this.)
- **Updating Google and AI after big content changes:** update `llms.txt` to match, change the date in `sitemap.xml`, and keep the FAQ answers in the structured-data block at the top of `index.html` in step with the FAQ on the page.
