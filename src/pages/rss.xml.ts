import type { APIRoute } from 'astro';
import { getSortedPosts } from '../data/posts';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://9to5internet.com').replace(/\/$/, '');
  const posts = getSortedPosts();

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/${post.slug}</link>
      <guid>${baseUrl}/${post.slug}</guid>
      <pubDate>${new Date(post.pubDate).toUTCString()}</pubDate>
      <description><![CDATA[${post.description}]]></description>
    </item>`
    )
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>9to5Internet</title>
    <link>${baseUrl}</link>
    <description>Tech News, AI, Apps &amp; Internet Culture</description>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
