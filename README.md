# Portfolio

Use Node.js 24 and npm. Run `npm ci` from the folder containing package.json.

## Cloudflare static hosting

Run `npm run lint` and `npm run build:static`. Upload the contents of
`out/` at the domain root, with index.html at the top level. Cloudflare
Pages accepts this directory or a ZIP of its contents. For a connected
Pages project, use `npm run build:static` as the build command and `out`
as the output directory.

For a Cloudflare Workers static assets deployment, run the same static
build first. The included wrangler.jsonc points at `out/`. Verify the
target account and Worker name before publishing with `npx wrangler deploy`.

## Next.js hosting

Use `npm run build` followed by `npm start` for a Node.js server.
Run `npm run dev` for local development.

The site uses local assets and requires no environment variables. The
contact form opens a draft in the visitor's email application. Direct
email and WhatsApp links are available alongside it.