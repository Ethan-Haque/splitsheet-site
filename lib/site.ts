/**
 * Every outbound link and every number the page quotes, in one place, so a
 * repo going public or a URL moving is a one-line change.
 */

/** Where this site is served. Used for canonical URLs, the sitemap and OG tags. */
export const SITE_URL = 'https://splitsheet.ethanhaque.ca'

/** The product itself. */
export const APP_URL = 'https://trip.ethanhaque.ca'

/** Opens the app on "Create account" instead of "Sign in" (see splitsheet-web's AuthScreen). */
export const SIGNUP_URL = `${APP_URL}/?signup`

export const AUTHOR = {
  name: 'Ethan Haque',
  portfolio: 'https://ethanhaque.ca',
  github: 'https://github.com/Ethan-Haque',
  linkedin: 'https://linkedin.com/in/ethan-haque',
}

export type Repo = {
  name: string
  url: string
}

export const REPOS = {
  web: {
    name: 'splitsheet-web',
    url: 'https://github.com/Ethan-Haque/splitsheet-web',
  },
  api: {
    name: 'splitsheet-api',
    url: 'https://github.com/Ethan-Haque/splitsheet-api',
  },
  site: {
    name: 'splitsheet-site',
    url: 'https://github.com/Ethan-Haque/splitsheet-site',
  },
} satisfies Record<string, Repo>

/** Why the money math is copied in rather than reimplemented. */
export const VENDOR_ADR_URL = `${REPOS.site.url}/blob/master/docs/adr/0002-vendor-the-money-math.md`

/** Why this page is plain files behind nginx, with no Node server. */
export const STATIC_ADR_URL = `${REPOS.site.url}/blob/master/docs/adr/0001-static-export.md`

/**
 * Currencies an expense can be paid in, each converted at the ECB reference
 * rate for its date. The length of `CURRENCIES` in splitsheet-web's lib/currency.ts.
 */
export const CURRENCY_COUNT = 30

export const LICENSE = 'MIT'
