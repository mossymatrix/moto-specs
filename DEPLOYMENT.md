# Portfolio deployment

The 18-bike portfolio MVP uses the existing demo photos with source links. Licensing and trim verification remain pending. The demo manifest does not grant approval. Keep the full release subject to scripts/check-photos.mjs and the photography standards.

Use npm ci and npm run build for a domain root. For the portfolio snapshot use NEXT_PUBLIC_BASE_PATH=/moto-specs npm run build and publish out/ under moto-specs/ on the portfolio Pages site with .nojekyll at the site root.

For independent hosting, enable GitHub Actions in Pages settings and allow deployments from core-refinement. Set the custom domain to moto.david-hale.dev before pointing the moto CNAME to mossymatrix.github.io. Rebuild after changing the domain so the base path matches. Verify HTTPS and all bike images before switching the portfolio links. The portfolio snapshot is independent and does not update automatically.

## Comparison URLs

The static build generates one directory for every set of two to four bikes.
Each path uses sorted catalog slugs separated by "-vs-". Keep published slugs
stable and reserve that separator. Shared pages reopen in canonical order.
Single-bike views and display units are session state.

Preview builds default to noindex and an empty sitemap. For an approved
production release set MOTO_SITE_ORIGIN to the HTTPS origin with no path
and NEXT_PUBLIC_BASE_PATH to the mount path without a trailing slash
(empty at the domain root). In Pages CI pass the origin to the build step
only after choosing the primary host. Publish the full out directory including
nested index.html files. Check canonical URLs and submit the mounted sitemap.xml
to Search Console. A portfolio copy should stay noindex if another host is primary.

At 18 bikes the static export contains 4,029 comparisons and takes about
630 MiB on disk. Before growing the catalog, switch to on-demand rendering
or a curated set of prebuilt comparisons with a working fallback for other
selections. Check build size and indexing quality before enabling discovery.

## Server rendering experiment (review only)

The default `npm run build` remains a GitHub Pages static export. For an isolated Node-hosted comparison experiment, set `MOTO_RENDER_MODE=server` when building **and** starting; it writes `.next-server/` rather than changing `out/`. Example (Bash):

```bash
MOTO_RENDER_MODE=server NEXT_PUBLIC_BASE_PATH=/moto-specs npm run build
MOTO_RENDER_MODE=server NEXT_PUBLIC_BASE_PATH=/moto-specs npm start
```

PowerShell uses `$env:MOTO_RENDER_MODE = "server"` and `$env:NEXT_PUBLIC_BASE_PATH = "/moto-specs"` before both commands. Leave `MOTO_SITE_ORIGIN` unset for preview; preview pages remain noindex. The server experiment requires a compatible Node.js host and cannot be uploaded to GitHub Pages. Do not deploy or switch hosting without approval.

Server mode prebuilds zero comparison routes. Next renders valid canonical paths on first request, with its default on-demand static caching; unknown/loading-invalid groups return 404. The existing preview URLs, group order, selection limit, data and UI are unchanged. When an approved primary origin is configured, only the three existing homepage example matchups and the homepage appear in the server sitemap; all other comparisons are valid share links but marked noindex. The default static build still includes every existing comparison. It fails fast if the static route budget of 4,029 paths is exceeded.

See [scalability proof](SCALABILITY.md) for measurements, limitations, and the hosting decision.
