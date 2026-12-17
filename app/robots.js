export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://www.ilk-er.com/sitemap.xml',
    host: 'https://www.ilk-er.com',
  };
}
