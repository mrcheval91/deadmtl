# deadmtl

Public website for DeadMTL, an independent Project Zomboid survival server
with Montreal-inspired worldbuilding, whitelist play, seasonal wipes,
and strict no-pay-to-win rules.

Live at: https://deadmtl.com (once deployed)
Repo: https://github.com/mrcheval91/deadmtl

## Stack

- Static HTML
- SCSS compiled to CSS via Dart Sass
- Minimal vanilla JS (no frameworks, no CDN)
- GitHub Pages deployment via GitHub Actions

## Local development

    npm install
    npm run build

Output goes to `dist/`. Preview with any static file server:

    npx serve dist
    # or
    python -m http.server 8080 --directory dist

## Scripts

    npm run build    Compile SCSS, copy HTML/JS, write CNAME and .nojekyll to dist/
    npm run clean    Remove dist/
    npm run check    Build + verify all required dist files exist

## Project structure

    src/
      index.html         Home
      rules.html         Server rules
      join.html          How to join / whitelist
      status.html        Season 0 status
      404.html           Custom 404
      assets/
        scss/main.scss   SCSS entry point (partials in same dir)
        js/main.js       Vanilla JS (year injection, status badges)
    scripts/
      build-site.mjs     Build pipeline
      clean.mjs          Remove dist
      check-dist.mjs     Verify dist output
    .github/workflows/
      pages.yml          GitHub Actions Pages deployment

## GitHub Pages settings

Deployment is via GitHub Actions (see `.github/workflows/pages.yml`).

In repo Settings -> Pages:
- Source: GitHub Actions

Custom domain: deadmtl.com (written to dist/CNAME by the build)

## No affiliation

DeadMTL is an independent community server project.
Not affiliated with The Indie Stone or the Project Zomboid team.
