/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://dragonguard.solutions',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.8,
  sitemapSize: 5000,
  
  transform: async (config, path) => {
    // Handle internationalized routes
    const defaultPriority = 0.8;
    const defaultChangefreq = 'weekly';
    
    // Root pages get higher priority
    if (path === '/' || path === '/en') {
      return {
        loc: path,
        changefreq: 'daily',
        priority: 1.0,
        lastmod: new Date().toISOString(),
        alternateRefs: [
          {
            href: `${config.siteUrl}/`,
            hreflang: 'zh-CN',
          },
          {
            href: `${config.siteUrl}/en`,
            hreflang: 'en-AU',
          },
          {
            href: `${config.siteUrl}/`,
            hreflang: 'x-default',
          },
        ],
      };
    }
    
    // Legal pages
    if (path.includes('/privacy') || path.includes('/terms')) {
      return {
        loc: path,
        changefreq: 'monthly',
        priority: 0.3,
        lastmod: new Date().toISOString(),
      };
    }
    
    return {
      loc: path,
      changefreq: defaultChangefreq,
      priority: defaultPriority,
      lastmod: new Date().toISOString(),
    };
  },
  
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dragonguard.solutions'}/sitemap.xml`,
    ],
  },
  
  exclude: [
    '/api/*',
    '/_next/*',
    '/admin/*',
    '/404',
    '/500',
  ],
  
  // Additional URLs to include
  additionalPaths: async (config) => {
    const result = [];
    
    // Add root path with proper alternates
    result.push({
      loc: '/',
      changefreq: 'daily',
      priority: 1.0,
      lastmod: new Date().toISOString(),
      alternateRefs: [
        {
          href: `${config.siteUrl}/`,
          hreflang: 'zh-CN',
        },
        {
          href: `${config.siteUrl}/en`,
          hreflang: 'en-AU',
        },
        {
          href: `${config.siteUrl}/`,
          hreflang: 'x-default',
        },
      ],
    });
    
    // Add English version
    result.push({
      loc: '/en',
      changefreq: 'daily',
      priority: 1.0,
      lastmod: new Date().toISOString(),
      alternateRefs: [
        {
          href: `${config.siteUrl}/`,
          hreflang: 'zh-CN',
        },
        {
          href: `${config.siteUrl}/en`,
          hreflang: 'en-AU',
        },
        {
          href: `${config.siteUrl}/`,
          hreflang: 'x-default',
        },
      ],
    });
    
    return result;
  },
};