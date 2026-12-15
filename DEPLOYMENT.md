# Portfolio deployment

The 18-bike portfolio MVP uses the existing demo photos with source links. Licensing and trim verification remain pending. The demo manifest does not grant approval. Keep the full release subject to scripts/check-photos.mjs and the photography standards.

Use npm ci and npm run build for a domain root. For the portfolio snapshot use NEXT_PUBLIC_BASE_PATH=/moto-specs npm run build and publish out/ under moto-specs/ on the portfolio Pages site with .nojekyll at the site root.

For independent hosting, enable GitHub Actions in Pages settings and allow deployments from core-refinement. Set the custom domain to moto.david-hale.dev before pointing the moto CNAME to mossymatrix.github.io. Rebuild after changing the domain so the base path matches. Verify HTTPS and all bike images before switching the portfolio links. The portfolio snapshot is independent and does not update automatically.
