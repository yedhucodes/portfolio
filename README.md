# Portfolio

Use Node.js 24 and npm. Run `npm ci` from the folder containing package.json.

## Cloudflare Workers

Set the build command to `npm run build` and the deploy command to
`npx wrangler deploy`. Run both from the folder containing wrangler.jsonc.
The default build exports the site into `out/`. Check it locally with
`npx wrangler deploy --dry-run` after building.

## Cloudflare Pages

Run `npm run lint` and `npm run build`. Upload the contents of
`out/` at the domain root, with index.html at the top level. Cloudflare
Pages accepts this directory or a ZIP of its contents. For a connected
Pages project, use `npm run build` as the build command and `out`
as the output directory.

## Next.js hosting

Use `npm run build:server` followed by `npm start` for a Node.js server.
Run `npm run dev` for local development.

The site uses local assets and requires no environment variables. The
contact form opens a draft in the visitor's email application. Direct
email and WhatsApp links are available alongside it.
