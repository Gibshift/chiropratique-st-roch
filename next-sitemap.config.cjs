const rawSiteUrl =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  'https://www.chiropratiquestroch.com'

const SITE_URL = rawSiteUrl.startsWith('http') ? rawSiteUrl : `https://${rawSiteUrl}`

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,

  exclude: [
    '/admin/*',
    '/api/*',
    '/next/*',
    '/posts',
    '/posts/*',
    '/search',
    '/pages-sitemap.xml',
    '/posts-sitemap.xml',
    // Ni les images d'aperçu (Facebook) ni robots.txt ne sont des pages (2026-12-10).
    '/robots.txt',
    '/opengraph-image*',
    '/*/opengraph-image*',
  ],

  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/*', '/api/*', '/next/*'],
      },
    ],
    additionalSitemaps: [`${SITE_URL}/pages-sitemap.xml`, `${SITE_URL}/posts-sitemap.xml`],
  },
}