# parnote.org

Static website for [parnote.org](https://parnote.org). Plain HTML, one stylesheet and one small theme script. No build step, no frameworks, no external requests, no cookies, no analytics.

## Layout

| Path | Purpose |
| :--- | :--- |
| `wrangler.jsonc` | Cloudflare Workers Static Assets configuration (`public/` root, `404-page` handling) |
| `public/index.html` | Single-page site |
| `public/docs/` | Static documentation pages: hub, technical paper, Devnet guide, maker guide, FAQ |
| `public/404.html` | Not found page (served with HTTP 404 via `not_found_handling`) |
| `public/assets/styles.css` | All styles, light and dark themes |
| `public/assets/docs.css` | Styles for the `/docs/` pages |
| `public/assets/theme.js` | Theme toggle (respects `prefers-color-scheme`, remembers an explicit choice in `localStorage`) |
| `public/assets/fonts/` | Self-hosted Latin subsets of IBM Plex Sans and IBM Plex Mono, with `OFL-1.1.txt` |
| `public/_headers` | Security headers (strict CSP) and cache rules |
| `public/.well-known/security.txt` | Security contact (RFC 9116) |
| `public/llms.txt` | AI discovery index. It points to `parnote-protocol/skills` (`npx skills add parnote-protocol/skills`) as the canonical AI-first source of truth |
| `public/pgp-security.asc` | OpenPGP public key for `security@parnote.org` |

## Local preview

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Then open `http://127.0.0.1:8000/`. The local server does not apply `public/_headers`; those take effect on Cloudflare.

## Deploy on Cloudflare

### Workers Static Assets (recommended)

1. In Cloudflare Dashboard, open **Workers & Pages** -> **Create application** -> connect this repository.
2. Build command: leave empty.
3. Deploy command: `npx wrangler deploy`.
4. After deployment, open **Settings** -> **Domains & Routes** -> **Add** -> **Custom domain** and attach `parnote.org`.

Every push to `main` publishes `public/` as is using `wrangler.jsonc`.

### Cloudflare Pages (legacy)

If deploying via Cloudflare Pages instead, set framework preset to `None`, leave the build command empty, and set the build output directory to `public`.

## Maintenance

- `security.txt` carries an `Expires` field. Renew it before that date.
- `parnote-protocol/skills` is the single source of truth for protocol facts. When a skill changes, update `public/llms.txt` and the `/docs/` pages to match it. Never state a fact here that the skills or the `parnote` source do not back.
- The web faucet (`faucet.parnote.org`) retires on 2026-12-12 18:00 UTC. After that date, remove the remaining references to it from `public/llms.txt` and `public/docs/`.
- Fonts are cached as immutable. If a font file changes, give it a new file name.
