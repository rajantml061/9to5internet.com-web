import type { APIRoute } from 'astro';
import { getLatestPosts } from '../lib/wordpress';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://9to5internet.com').replace(/\/$/, '');
  const posts = await getLatestPosts(25);

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title.rendered.replace(/<[^>]*>?/gm, '')}]]></title>
      <link>${baseUrl}/${post.slug}</link>
      <guid>${baseUrl}/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.excerpt.rendered.replace(/<[^>]*>?/gm, '')}]]></description>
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
