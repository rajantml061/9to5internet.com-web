/**
 * Automated AI News Research & WordPress Draft Publisher
 * Usage:
 *   WP_URL=https://cms.9to5internet.com WP_USER=admin WP_APP_PASS=xxxx_xxxx OPENAI_API_KEY=sk-... node automation/ai-publisher.mjs "https://techcrunch.com/feed/"
 */

const WP_URL = process.env.WP_URL || 'https://cms.9to5internet.com';
const WP_USER = process.env.WP_USER;
const WP_APP_PASS = process.env.WP_APP_PASS;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const FEED_URL = process.argv[2] || 'https://www.theverge.com/rss/index.xml';

if (!WP_USER || !WP_APP_PASS || !OPENAI_API_KEY) {
  console.error('Missing required env vars: WP_USER, WP_APP_PASS, OPENAI_API_KEY');
  process.exit(1);
}

async function fetchLatestFeedItem(url) {
  const res = await fetch(url);
  const xml = await res.text();
  const itemMatch = xml.match(/<item>([\s\S]*?)<\/item>/) || xml.match(/<entry>([\s\S]*?)<\/entry>/);
  if (!itemMatch) throw new Error('No feed items found');

  const block = itemMatch[1];
  const title = (block.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '').trim();
  const link = (block.match(/<link[^>]*href="([^"]+)"/)?.[1] || block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '').trim();
  const summary = (block.match(/<description[^>]*>([\s\S]*?)<\/description>/)?.[1] || block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>?/gm, '').trim();

  return { title, link, summary };
}

async function generateArticle(source) {
  const prompt = `You are a senior tech journalist writing for 9to5Internet.com in the crisp, informative style of 9to5Google.
Based on this news tip, write an original, SEO-optimized news article in clean HTML (<p>, <h2>, <ul>, <li> only—no <h1> or <html> tags).
Include a "9to5Internet's Take" concluding section.

Source Headline: ${source.title}
Source URL: ${source.link}
Source Summary: ${source.summary}

Return strictly valid JSON with keys: "title", "excerpt", "content".`;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  const data = await res.json();
  return JSON.parse(data.choices[0].message.content);
}

async function pushDraftToWordPress(article) {
  const auth = Buffer.from(`${WP_USER}:${WP_APP_PASS}`).toString('base64');
  const res = await fetch(`${WP_URL}/wp-json/wp/v2/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify({
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      status: 'draft',
    }),
  });

  if (!res.ok) {
    throw new Error(`WordPress API Error ${res.status}: ${await res.text()}`);
  }
  const created = await res.json();
  console.log(`Draft created successfully! ID: ${created.id} | Edit URL: ${WP_URL}/wp-admin/post.php?post=${created.id}&action=edit`);
}

(async () => {
  const item = await fetchLatestFeedItem(FEED_URL);
  console.log(`Researching: ${item.title}`);
  const article = await generateArticle(item);
  await pushDraftToWordPress(article);
})();
