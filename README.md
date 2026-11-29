# parnote.org

Static website for [parnote.org](https://parnote.org). Plain HTML, one stylesheet and one small theme script. No build step, no frameworks, no external requests, no cookies, no analytics.

## Layout

| Path | Purpose |
| :--- | :--- |
| `public/index.html` | Single-page site |
| `public/404.html` | Not found page (served automatically by Cloudflare Pages) |
| `public/assets/styles.css` | All styles, light and dark themes |
| `public/assets/theme.js` | Theme toggle (respects `prefers-color-scheme`, remembers an explicit choice in `localStorage`) |
| `public/assets/fonts/` | Self-hosted Latin subsets of IBM Plex Sans and IBM Plex Mono, with `OFL-1.1.txt` |
| `public/_headers` | Security headers (strict CSP) and cache rules |
| `public/.well-known/security.txt` | Security contact (RFC 9116) |
| `public/pgp-security.asc` | OpenPGP public key for `security@parnote.org` |

## Local preview

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Then open `http://127.0.0.1:8000/`. The local server does not apply `public/_headers`; those take effect on Cloudflare Pages.

## Deploy on Cloudflare Pages

1. Create a Pages project connected to this repository.
2. Framework preset: `None`.
3. Build command: leave empty.
4. Build output directory: `public`.
5. Add the custom domain `parnote.org`.

Every push to the production branch publishes `public/` as is.

## Maintenance

- `security.txt` carries an `Expires` field. Renew it before that date.
- Fonts are cached as immutable. If a font file changes, give it a new file name.
