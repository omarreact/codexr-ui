# CodexR UI

Exact static export of [codexrui.com](https://codexrui.com/).

## Contents

- `site/` — the full static Next.js export (HTML, assets, components, previews)
- `serve.mjs` — local Node.js server (Node 18+)
- `open-exact.*` — helper scripts to start the server
- `manifest.json`, `EXPORT_REPORT.json` — export metadata

## Run locally

```bash
node serve.mjs
# then open http://127.0.0.1:8642/
```

Or use the `open-exact` scripts.

## Notes

This is a static snapshot. External assets (Vercel analytics, etc.) still require internet. Some assets failed to download (see EXPORT_REPORT.json).

Only use for sites you have the right to copy.
