# Virat Connects website

Company website for **Virat Connects**, a Hyderabad digital agency for digital marketing, website development and mobile app development, and the team behind [ZoDeals.in](https://www.zodeals.in).

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home, including the ZoDeals section |
| `services.html` | Services (marketing, websites, apps) |
| `process.html` | How we work |
| `about.html` | About the company |
| `contact.html` | Contact form and office details |
| `legal.html` | Privacy policy and terms of service |

Shared styles are in `styles.css` and all interactions are in `site.js`. No build step or framework is needed: upload the files as they are to any static host (cPanel, GitHub Pages, Netlify, Vercel).

## Editing

Each page's content lives in `src/pages/`, and the shared header and footer live in `tools/build.py`. After editing, regenerate the pages from the repo root:

```bash
python3 tools/build.py
```

## Publish on GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)`.
