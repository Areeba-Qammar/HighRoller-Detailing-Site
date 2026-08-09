import site from '@/config/site';

export default function sitemap() {
  return [
    {
      url: site.SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
