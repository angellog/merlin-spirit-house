/** @type {import('next-sitemap').IConfig} */

// One source of truth for robots.txt and the sitemap.
//
// Next can generate both from app/robots.ts and app/sitemap.ts, and this repo
// used to carry those too — but next-sitemap writes public/robots.txt and
// public/sitemap.xml, and a file in public/ shadows the app route of the same
// name. The app routes were dead code, and the robots.txt that actually
// shipped was missing their Disallow rules, so /studio (the CMS login) and
// /api/ were open to crawlers. Both app routes are gone; this file is the
// only thing that writes either.
//
// next-sitemap enumerates the real build output, so the sitemap cannot drift
// from the routes the way a hand-written list does. What it cannot know is
// which of those routes are pages — hence the exclusions below.

// Deliberately NOT NEXT_PUBLIC_SITE_URL: that one is set to
// http://localhost:3000 in .env.local, and reading it here would bake
// localhost URLs into the sitemap of any build made on a developer's
// machine. SITE_URL is set only when a build really is for somewhere else,
// such as a staging domain.
const siteUrl = process.env.SITE_URL || 'https://merlinspirithouse.com'

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.8,
  sitemapSize: 5000,

  // Routes that exist in the build but are not pages. Every pattern is
  // written twice because trailingSlash: true means next-sitemap sees some
  // paths with the slash and some without, and a pattern that misses is
  // silent — the earlier config excluded '/privacy-policy/' and shipped it
  // anyway.
  exclude: [
    '/opengraph-image*', '/opengraph-image*/',   // the OG image route
    '/robots.txt', '/robots.txt/',               // this file, in its own sitemap
    '/sitemap.xml', '/sitemap.xml/',             // likewise
    '/thank-you', '/thank-you/',                 // reached only after a form post
    '/pay', '/pay/',                             // noindex: reached only from a link the practice sends
    '/studio', '/studio/*',                      // the Sanity CMS
    '/api/*',
  ],

  // next-sitemap enumerates statically generated pages, so a route rendered
  // per request vanishes from the sitemap. /pricing/ is dynamic on purpose
  // (it reads the PayPal switch at runtime) and is one of the pages people
  // actually search for, so it is added back by hand. Anything listed here
  // is also checked by tests/e2e/crawl.spec.ts, which asserts every URL in
  // the sitemap answers 200.
  additionalPaths: async (config) => [
    await config.transform(config, '/pricing/'),
  ],

  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        // Crawling the CMS login or the API gains nothing and exposes both.
        disallow: ['/studio', '/api/'],
      },
    ],
  },
}
