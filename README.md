# splitsheet-site

The landing page for [Splitsheet](https://trip.ethanhaque.ca), a group trip expense splitter: one shared sheet, live balances, and a settle-up plan that tells everyone who to pay. Its hero is a working demo: edit a three-person trip and watch the balances and settle-up payments recompute, using the **app's own money math**, in the browser, with no backend.

![The landing page hero: headline on the left, the live splitter on the right showing three expenses, balances, and a two-payment settle-up plan](docs/hero.webp)

Built with Next.js 16 (App Router, static export), React 19, TypeScript `strict`, Tailwind v4, and Vitest.

## What's worth a look

- **The demo runs production code, not a mock.** `lib/expense-data.ts` and `lib/insights.ts` are copied unedited from [`splitsheet-web`](https://github.com/Ethan-Haque/splitsheet-web), with their test suites. `tools/verify-vendor.mjs` pins them by SHA-256 and CI fails if a copy is touched. See [ADR 0002](docs/adr/0002-vendor-the-money-math.md).
- **The opening numbers are asserted twice.** The demo trip is the same one `splitsheet-web`'s Playwright smoke test types into the deployed app. `test/demo.test.ts` pins the same balances (+$119.99 / −$65.00 / −$54.99) here, so the landing page and production can't quietly disagree.
- **Almost everything is a Server Component.** Only the demo and a single reveal-on-scroll IntersectionObserver ship JavaScript. The FAQ uses native `<details>`, and the Open Graph image is rendered at build time from the vendored math.

## Page map

The page is written for someone planning a group trip first, with the engineering story in a short section after the closing call to action.

| Section | File |
| --- | --- |
| Sticky nav | `components/sections/nav.tsx` |
| Hero + live splitter | `components/sections/hero.tsx`, `components/demo/live-splitter.tsx`, `lib/demo.ts` |
| How it works: three steps beside app screenshots | `components/sections/how-it-works.tsx` |
| Features, grouped by job, plus an "and also" list | `components/sections/features.tsx` |
| FAQ | `components/sections/faq.tsx` |
| Closing CTA and footer | `components/sections/closing.tsx` |
| How it's built (stack, live sync, offline, vendored math) | `components/sections/built-with.tsx` |

Every outbound link and quoted figure lives in `lib/site.ts`.

## Scripts

```sh
npm install
npm run dev              # http://localhost:3000
npm run build            # static site in out/
npm start                # serve out/ locally
npm run lint
npm test                 # vendored suites + demo tests
npm run verify:vendor    # vendored files match their pinned digests
npm run verify:vendor -- --against ../trip-expense-splitter   # ...and the app's checkout
```

**Windows note:** where Application Control blocks the native SWC binaries, use `npm run dev -- --webpack` and `npm run build -- --webpack`. CI and Docker (Linux) use the default toolchain.

## Deployment

`next build` writes plain files to `out/`, and the `Dockerfile` serves them with nginx (see `nginx.conf` for caching and content types). On Coolify it runs as a Dockerfile app next to the product. There are no build variables: the one URL that varies, `SITE_URL`, is a constant in `lib/site.ts`. [ADR 0001](docs/adr/0001-static-export.md) explains why there's no Node server.

## Related repos

- [`splitsheet-web`](https://github.com/Ethan-Haque/splitsheet-web): the app (Next.js)
- [`splitsheet-api`](https://github.com/Ethan-Haque/splitsheet-api): Express 5 + PostgreSQL backend

## License

[MIT](./LICENSE)
