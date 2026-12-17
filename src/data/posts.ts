export interface FeaturedDeal {
  title: string;
  subtitle?: string;
  price?: string;
  url: string;
  retailer: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  updatedDate?: string;
  author: string;
  category: 'AI' | 'Apps' | 'Web' | 'Deals';
  heroImage: string;
  heroAlt?: string;
  readTime?: string;
  sourceUrl?: string;
  featuredDeal?: FeaturedDeal;
  paragraphs: string[];
  bullets: string[];
  take: string;
}

export const posts: Post[] = [
  {
    slug: 'chrome-ai-tab-organizer-update',
    title: 'Google Chrome rolls out local AI tab grouping and instant memory saver controls',
    description:
      "Chrome's latest desktop release introduces on-device tab clustering, smarter inactive tab freezing, and faster startup speeds.",
    pubDate: '2026-12-17T10:00:00Z',
    author: 'Rajan Timilsina',
    category: 'AI',
    readTime: '3 min read',
    heroImage:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b132b"/><stop offset="55%" stop-color="#1c2541"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><rect width="960" height="540" fill="url(#g1)"/><circle cx="770" cy="120" r="170" fill="#38bdf8" fill-opacity="0.14"/><circle cx="160" cy="440" r="140" fill="#818cf8" fill-opacity="0.14"/><rect x="64" y="64" width="140" height="34" rx="6" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-opacity="0.5"/><text x="134" y="87" fill="#7dd3fc" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">AI • CHROME</text><text x="64" y="235" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="44" font-weight="900">On-Device AI Tab Grouping</text><text x="64" y="292" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="44" font-weight="900">&amp; Smarter Memory Saver</text><text x="64" y="352" fill="#cbd5e1" font-family="system-ui,-apple-system,sans-serif" font-size="22">Local topic clustering, per-site tab freezing, and faster cold starts</text><rect x="64" y="428" width="230" height="44" rx="22" fill="#0f172a" fill-opacity="0.65" stroke="#38bdf8" stroke-opacity="0.4"/><text x="179" y="456" fill="#38bdf8" font-family="system-ui,-apple-system,sans-serif" font-size="16" font-weight="700" text-anchor="middle">9to5Internet Exclusive</text></svg>'),
    heroAlt: 'Chrome AI tab grouping interface preview',
    paragraphs: [
      'Google is pushing a major browser update aimed at users who regularly keep dozens of tabs open across multiple research windows. Rather than sending browsing history to the cloud, the new Smart Tab Organizer runs lightweight clustering directly on your machine.',
      'Once enabled, right-clicking any open tab reveals an Organize Similar Tabs option that automatically groups pages by topic, assigns color-coded headers, and suggests concise labels.',
    ],
    bullets: [
      'On-device topic clustering: Groups shopping, documentation, and news tabs locally without cloud round-trips.',
      'Per-site memory throttling: Lets you lock high-priority web apps like Gmail or Notion while aggressively suspending background media tabs.',
      'Faster cold-start restoration: Restores pinned workspaces up to 30% faster on laptops with 8GB or 16GB of RAM.',
    ],
    take: 'Browser AI features often feel bolted on, but automatic tab hygiene solves a real daily bottleneck. Keeping the classification model local also avoids the privacy trade-offs that made earlier cloud-assisted tab tools a non-starter for work machines.',
  },
  {
    slug: 'cloudflare-workers-edge-ai-guide',
    title: 'Why developers are moving lightweight SaaS apps from traditional VPS hosts to edge workers',
    description:
      'Edge runtimes and distributed SQLite databases are cutting monthly hosting bills to near zero for modern web apps.',
    pubDate: '2026-12-16T14:30:00Z',
    author: '9to5Internet Staff',
    category: 'Web',
    readTime: '4 min read',
    heroImage:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="60%" stop-color="#111827"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient></defs><rect width="960" height="540" fill="url(#g2)"/><polygon points="620,70 910,70 830,470 540,470" fill="#38bdf8" fill-opacity="0.08"/><rect x="64" y="64" width="130" height="34" rx="6" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-opacity="0.5"/><text x="129" y="87" fill="#7dd3fc" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">WEB • EDGE</text><text x="64" y="235" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="43" font-weight="900">From VPS Servers to</text><text x="64" y="292" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="43" font-weight="900">Global Edge Runtimes</text><text x="64" y="352" fill="#cbd5e1" font-family="system-ui,-apple-system,sans-serif" font-size="22">Zero idle compute, instant Git rollouts, and low-latency caching</text><rect x="64" y="428" width="220" height="44" rx="22" fill="#0f172a" fill-opacity="0.65" stroke="#38bdf8" stroke-opacity="0.4"/><text x="174" y="456" fill="#38bdf8" font-family="system-ui,-apple-system,sans-serif" font-size="16" font-weight="700" text-anchor="middle">Architecture Deep Dive</text></svg>'),
    heroAlt: 'Modern edge web hosting diagram',
    paragraphs: [
      'For years, launching a content site or web application meant renting a virtual private server, configuring Nginx, managing SSL renewals, and paying a baseline monthly fee before a single visitor arrived.',
      'Today, static-first frameworks paired with edge compute networks allow solo builders to deploy globally cached sites straight from a Git push.',
    ],
    bullets: [
      'Zero idle server costs: Static assets and edge functions scale automatically during traffic spikes without paying for idle compute.',
      'Built-in global CDN & SSL: DNS, caching, and HTTPS certificates are provisioned automatically at the network edge.',
      'Instant Git deployments: Every commit to main triggers an atomic build with instant rollback support.',
    ],
    take: 'Unless your project strictly requires legacy server-side plugins, moving your frontend to an edge network removes an entire layer of maintenance overhead while dramatically improving Core Web Vitals.',
  },
  {
    slug: 'best-usb-c-desktop-chargers-deals',
    title: 'Weekend Tech Deals: Compact 100W GaN USB-C chargers drop to new lows',
    description:
      'Upgrade your desk setup with multi-port GaN chargers capable of powering a MacBook Pro, phone, and tablet simultaneously.',
    pubDate: '2026-12-15T16:15:00Z',
    author: '9to5Internet Deals',
    category: 'Deals',
    readTime: '3 min read',
    heroImage:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#171923"/><stop offset="60%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><rect width="960" height="540" fill="url(#g3)"/><circle cx="780" cy="420" r="190" fill="#38bdf8" fill-opacity="0.12"/><rect x="64" y="64" width="140" height="34" rx="6" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-opacity="0.5"/><text x="134" y="87" fill="#7dd3fc" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">DEALS • HARDWARE</text><text x="64" y="235" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="43" font-weight="900">100W GaN USB-C Chargers</text><text x="64" y="292" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="43" font-weight="900">Hit Multi-Port Bargain Lows</text><text x="64" y="352" fill="#cbd5e1" font-family="system-ui,-apple-system,sans-serif" font-size="22">Power laptops, phones, and accessories from one compact brick</text><rect x="64" y="428" width="215" height="44" rx="22" fill="#0f172a" fill-opacity="0.65" stroke="#38bdf8" stroke-opacity="0.4"/><text x="171" y="456" fill="#38bdf8" font-family="system-ui,-apple-system,sans-serif" font-size="16" font-weight="700" text-anchor="middle">Verified Deal Pick</text></svg>'),
    heroAlt: 'Compact 100W GaN USB-C wall charger',
    featuredDeal: {
      title: 'Anker Prime 100W 3-Port GaN Wall Charger',
      subtitle: '2x USB-C + 1x USB-A, foldable prongs, active temperature monitoring',
      price: '$59.99 (Save $25)',
      url: 'https://www.amazon.com/?tag=9to5internet-20',
      retailer: 'Amazon',
    },
    paragraphs: [
      'If you are still carrying separate power bricks for your laptop, phone, and wireless earbuds, a single 100W Gallium Nitride (GaN) charger can replace all three while taking up half the bag space.',
      'Several flagship multi-port chargers are discounted today, bringing 100W fast-charging bricks down to entry-level prices.',
    ],
    bullets: [
      'Single-port full speed: Delivers up to 100W over a single USB-C port—enough to fast-charge a 14-inch or 16-inch laptop under load.',
      'Smart power allocation: Dynamically splits output (such as 65W + 35W) when you plug in a second device.',
      'Cooler thermal profile: GaN semiconductors run more efficiently than older silicon bricks, keeping pocket-sized adapters cool.',
    ],
    take: 'At under $60, a 3-port 100W GaN brick is one of the highest-value desk and travel upgrades you can buy. Just make sure you pair it with a 100W-rated e-marker USB-C cable to unlock full charging speeds.',
  },
  {
    slug: 'notion-offline-mode-desktop-apps',
    title: 'Top productivity apps finally embrace local-first sync for instant offline speed',
    description:
      'Why major workspace and note-taking apps are rebuilding their sync engines around local storage.',
    pubDate: '2026-12-14T11:45:00Z',
    author: '9to5Internet Staff',
    category: 'Apps',
    readTime: '4 min read',
    heroImage:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="60%" stop-color="#172554"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><rect width="960" height="540" fill="url(#g4)"/><circle cx="760" cy="150" r="150" fill="#38bdf8" fill-opacity="0.14"/><rect x="64" y="64" width="135" height="34" rx="6" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-opacity="0.5"/><text x="131" y="87" fill="#7dd3fc" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">APPS • SYNC</text><text x="64" y="235" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="43" font-weight="900">Local-First Sync Brings</text><text x="64" y="292" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="43" font-weight="900">Instant Offline Speed</text><text x="64" y="352" fill="#cbd5e1" font-family="system-ui,-apple-system,sans-serif" font-size="22">Encrypted local storage with background diff syncing across devices</text><rect x="64" y="428" width="210" height="44" rx="22" fill="#0f172a" fill-opacity="0.65" stroke="#38bdf8" stroke-opacity="0.4"/><text x="169" y="456" fill="#38bdf8" font-family="system-ui,-apple-system,sans-serif" font-size="16" font-weight="700" text-anchor="middle">App Ecosystem Report</text></svg>'),
    heroAlt: 'Local-first desktop workspace app',
    paragraphs: [
      'Cloud workspace apps revolutionized team collaboration, but their reliance on constant server round-trips often left users staring at loading spinners on flights or spotty connections.',
      'A new wave of local-first sync architectures is changing that by storing an encrypted copy of your workspace directly on your device and syncing diffs silently in the background.',
    ],
    bullets: [
      'Sub-50ms page loads: Opening notes, databases, and tasks happens instantaneously from local disk.',
      'Seamless offline editing: Create and reorganize documents offline without merge conflicts when you reconnect.',
      'Better battery efficiency: Fewer constant network polling loops keep laptop fans quiet.',
    ],
    take: 'Speed is a feature. As web and desktop apps converge, local-first storage is quickly becoming the baseline expectation for any serious productivity tool.',
  },
];

export function getSortedPosts(): Post[] {
  return [...posts].sort((a, b) => new Date(b.pubDate).valueOf() - new Date(a.pubDate).valueOf());
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return getSortedPosts().filter((p) => p.category.toLowerCase() === categorySlug.toLowerCase());
}

export function searchPosts(query: string): Post[] {
  const q = query.trim().toLowerCase();
  if (!q) return getSortedPosts();
  return getSortedPosts().filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.paragraphs.some((para) => para.toLowerCase().includes(q)) ||
      p.bullets.some((b) => b.toLowerCase().includes(q))
  );
}
