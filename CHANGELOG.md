# Changelog

## [0.1.0] - 2026-05-31

### Added
- Initial static site with npm build pipeline.
- SCSS compiled via Dart Sass (partials: variables, reset, layout, nav, components, pages, footer).
- Five pages: index.html, rules.html, join.html, status.html, 404.html.
- Vanilla JS: current-year injection, data-status badge rendering.
- Build script (scripts/build-site.mjs): compiles SCSS, copies HTML/JS, writes CNAME and .nojekyll.
- Check script (scripts/check-dist.mjs): validates all required dist files.
- GitHub Actions workflow (.github/workflows/pages.yml) for GitHub Pages deployment.
- CNAME: deadmtl.com.
- Season 0 "in setup" state throughout all pages.
- Full no-pay-to-win policy on home and rules pages.
