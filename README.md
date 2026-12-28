# relnet docs

The documentation of [relnet](https://github.com/relnethq/relnet), at [docs.relnet.dev](https://docs.relnet.dev). Made with [Blume](https://useblume.dev). Needs Node.js 22.19 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # build, and check every link
```

`npm run build` writes a static site to `dist/`.

- `docs/`: the pages. `meta.ts` in each folder sets the order of the menu.
- `docs/es`, `docs/de`, `docs/fr`: the translations. The API reference is only in English.
- Do not indent `<Step>` and `<Tab>`: after a list, Blume 2.3.2 breaks the page without saying so.
- `openapi.yaml`: a copy of `api/openapi.yaml` of `relnethq/relnet`. Do not edit it. Update it with each release:
  `curl -fsSLo openapi.yaml https://raw.githubusercontent.com/relnethq/relnet/main/api/openapi.yaml`
- `overlays/docs.yaml`: what the site changes in that file.
- `components/` and `theme.css`: the header and the colours.

The pages describe the latest release. When a command, an option or a limit changes in relnet, change it here too.

After changing a page in English, update its translations and read the result. This uses your own Claude Code account:

```sh
npx blume translate --check     # what is missing or out of date
npx blume translate --claude
```

Found a mistake? Open an issue or a pull request.

## Deploying

Cloudflare deploys every push to `main` as a Worker with static files. Build command: `npm run build`. Deploy command:
`npx wrangler deploy`, with the settings in `wrangler.jsonc`.

## License

[Apache License 2.0](LICENSE)
