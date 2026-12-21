#!/usr/bin/env node
// Growth Daily pSEO generator — dependency-free.
// Reads data/tools.json + data/pages-{en,ar}.json, writes static HTML to repo root.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tools = JSON.parse(readFileSync(join(root, 'data/tools.json'), 'utf8'));
const pagesEn = JSON.parse(readFileSync(join(root, 'data/pages-en.json'), 'utf8')).topics;
const pagesAr = JSON.parse(readFileSync(join(root, 'data/pages-ar.json'), 'utf8')).topics;
const SITE = 'https://damo2024.github.io/growthdaily-pages';
const UPDATED = '2026-12-21';
const toolById = Object.fromEntries(tools.tools.map(t => [t.id, t]));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mdBold = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

function ctaUrl(tool, lang) {
  const base = tool.affiliate.url;
  if (base.includes('dub.sh/')) return base; // Dub short links already carry their tagged destination
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}utm_source=pages&utm_medium=comparison&utm_campaign=growthdaily&utm_content=${tool.id}&utm_term=${lang}`;
}

const L = {
  en: {
    dir: 'ltr', lang: 'en', brand: 'Growth Daily',
    updated: 'Last updated', shortAnswer: 'The short answer', comparison: 'Comparison table',
    fits: 'Which one fits you?', verdict: 'Our honest verdict', startFree: 'Start free',
    faq: 'Frequently asked questions', ourData: 'From our own account',
    disclosure: 'Disclosure: This page contains affiliate links. If you sign up through them, we may earn a commission at no extra cost to you. We only recommend tools with a genuinely useful free plan, and every price on this page was checked in December 2026 — always confirm the current price on the vendor\u2019s own pricing page before you pay anything.',
    visit: 'Visit', startFreeWith: 'Start free with', liveNote: 'affiliate link', neutralNote: 'official site',
    home: 'All comparisons', otherLang: 'العربية',
    aiPending: 'Ziztu, ForAgent and Motion below are live, verified affiliate links (checked 2026-12-21). Use the link to get the free start named on each button; the full disclosure is at the end of this page.',
    indexTitle: 'Growth Daily — Honest Tool Comparisons for Instagram Creators',
    indexMeta: 'Honest comparisons of email-marketing platforms, bio-link tools and AI reel tools for Instagram creators, built on verified free-plan facts. English and Arabic.',
    indexIntro: 'We compare the tools Instagram creators actually use — email-marketing platforms, bio-link pages and AI reel tools — on their real free plans: limits, upgrade prices and the catches. Every fact is checked against the vendor\u2019s own pricing page, and our verdicts come from running a daily two-language account, not from feature lists.',
    read: 'Read the comparison'
  },
  ar: {
    dir: 'rtl', lang: 'ar', brand: 'نمو يومي',
    updated: 'آخر تحديث', shortAnswer: 'الخلاصة في سطرين', comparison: 'جدول المقارنة',
    fits: 'أيها يناسبك؟', verdict: 'حكمنا الصادق', startFree: 'ابدأ مجانًا',
    faq: 'أسئلة شائعة', ourData: 'من حسابنا نفسه',
    disclosure: 'إفصاح: تحتوي هذه الصفحة على روابط تسويق بالعمولة؛ إذا اشتركت عبرها قد نحصل على عمولة دون أي تكلفة إضافية عليك. لا نوصي إلا بأدوات ذات خطة مجانية مفيدة فعلًا، وكل الأسعار في هذه الصفحة فُحصت في ديسمبر 2026 — تحقق دائمًا من السعر الحالي في صفحة أسعار الشركة قبل أن تدفع أي شيء.',
    visit: 'زر', startFreeWith: 'ابدأ مجانًا مع', liveNote: 'رابط عمولة', neutralNote: 'الموقع الرسمي',
    home: 'كل المقارنات', otherLang: 'English',
    aiPending: 'روابط Ziztu وForAgent وMotion أدناه حية وموثقة (فُحصت في 2026-12-21). استعمل الرابط للحصول على البداية المجانية المذكورة على كل زر؛ الإفصاح الكامل في نهاية الصفحة.',
    indexTitle: 'نمو يومي — مقارنات صادقة لأدوات صناع محتوى إنستغرام',
    indexMeta: 'مقارنات صادقة لأدوات الجدولة والبريد والاستضافة ورابط البايو لصناع محتوى إنستغرام، مبنية على حقائق خطط مجانية موثقة. بالعربية والإنجليزية.',
    indexIntro: 'نقارن الأدوات التي يستخدمها صناع محتوى إنستغرام فعلًا — منصات التسويق بالبريد الإلكتروني وصفحات روابط السيرة وأدوات الريلز بالذكاء الاصطناعي — على خططها المجانية الحقيقية: الحدود وأسعار الترقية والفخاخ. كل حقيقة مفحوصة مقابل صفحة أسعار الشركة نفسها، وأحكامنا تأتي من تشغيل حساب يومي بلغتين، لا من قوائم مزايا.',
    read: 'اقرأ المقارنة'
  }
};

const CSS = `
:root{--navy:#12233f;--teal:#0e7c7b;--gold:#c9930a;--bg:#f7fafc;--card:#fff;--ink:#1c2b3a;--muted:#5a6b7d;--line:#d7e3ef}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Arabic",sans-serif;background:var(--bg);color:var(--ink);line-height:1.75}
header.site{background:var(--navy);color:#fff;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
header.site a{color:#fff;text-decoration:none;font-weight:700}
header.site nav a{font-weight:400;margin-inline-start:16px;color:#cfe0f2}
main{max-width:880px;margin:0 auto;padding:24px 18px 48px}
h1{font-size:1.7rem;line-height:1.35;color:var(--navy)}
h2{font-size:1.25rem;color:var(--navy);margin-top:2em;border-bottom:2px solid var(--line);padding-bottom:6px}
.updated{color:var(--muted);font-size:.9rem}
.answer{background:#e8f4f3;border-inline-start:4px solid var(--teal);padding:14px 18px;border-radius:8px;font-size:1.05rem}
table{width:100%;border-collapse:collapse;background:var(--card);font-size:.93rem}
th,td{border:1px solid var(--line);padding:9px 11px;vertical-align:top;text-align:start}
th{background:var(--navy);color:#fff}
tbody tr:nth-child(even){background:#eef3f8}
.tablewrap{overflow-x:auto}
.data{background:#fdf6e3;border-inline-start:4px solid var(--gold);padding:14px 18px;border-radius:8px}
.ctas{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.cta{display:inline-block;background:var(--teal);color:#fff;text-decoration:none;padding:11px 18px;border-radius:8px;font-weight:600}
.cta.neutral{background:var(--navy)}
.cta small{display:block;font-weight:400;font-size:.75rem;opacity:.85}
.faq h3{margin-bottom:2px;color:var(--navy)}
.disclosure{margin-top:3em;border-top:1px solid var(--line);padding-top:14px;color:var(--muted);font-size:.88rem}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-top:20px}
.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px}
.card a{color:var(--teal);font-weight:600;text-decoration:none}
footer.site{max-width:880px;margin:0 auto;padding:0 18px 40px;color:var(--muted);font-size:.88rem}
`;

function softwareApp(tool) {
  const offers = tool.firstPaid ? [{ '@type': 'Offer', description: tool.firstPaid }] : [];
  return {
    '@type': 'SoftwareApplication', name: tool.name, url: tool.officialUrl,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
    description: tool.bestFor, offers
  };
}

function pageHtml(topic, langKey) {
  const t = L[langKey];
  const url = `${SITE}/${langKey}/${topic.slug}.html`;
  const otherUrl = `${SITE}/${langKey === 'en' ? 'ar' : 'en'}/${topic.slug}.html`;
  const toolList = (topic.tools || []).map(id => toolById[id]).filter(Boolean);
  const graph = [
    {
      '@type': 'FAQPage',
      mainEntity: topic.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    },
    ...toolList.map(softwareApp),
    { '@type': 'WebPage', name: topic.title, url, inLanguage: langKey, dateModified: UPDATED }
  ];
  const headerRow = topic.tools.length
    ? `<tr><th></th>${toolList.map(x => `<th>${esc(x.name)}</th>`).join('')}</tr>`
    : `<tr><th>${esc(t.comparison)}</th><th></th><th></th></tr>`;
  const rows = topic.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c => `<td>${mdBold(c)}</td>`).join('')}</tr>`).join('\n');
  const ctas = toolList.filter(x => x.affiliate.status === 'live').map(x => {
    const label = `${t.startFreeWith} ${x.name}`;
    return `<a class="cta" href="${esc(ctaUrl(x, langKey))}" rel="sponsored noopener">${esc(label)}<small>${esc(t.liveNote)}</small></a>`;
  }).join('\n');
  const aiNote = topic.slug === 'best-ai-reel-tools' ? `<p class="data">${esc(t.aiPending)}</p>` : '';
  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(topic.title)}</title>
<meta name="description" content="${esc(topic.meta)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${langKey === 'en' ? 'ar' : 'en'}" href="${otherUrl}">
<meta property="og:title" content="${esc(topic.title)}">
<meta property="og:description" content="${esc(topic.meta)}">
<meta property="og:type" content="article">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
<style>${CSS}</style>
</head>
<body>
<header class="site"><a href="${SITE}/${langKey}/index.html">${esc(t.brand)}</a><nav><a href="${SITE}/${langKey}/index.html">${esc(t.home)}</a><a href="${otherUrl}">${esc(t.otherLang)}</a></nav></header>
<main>
<h1>${esc(topic.title)}</h1>
<p class="updated">${esc(t.updated)}: ${UPDATED}</p>
<h2>${esc(t.shortAnswer)}</h2>
<p class="answer">${mdBold(topic.answer)}</p>
<h2>${esc(t.comparison)}</h2>
<div class="tablewrap"><table><thead>${headerRow}</thead><tbody>
${rows}
</tbody></table></div>
<h2>${esc(t.fits)}</h2>
<ul>
${topic.fits.map(([who, pick]) => `<li><strong>${esc(who)}:</strong> ${mdBold(pick)}</li>`).join('\n')}
</ul>
<h2>${esc(t.verdict)}</h2>
${topic.verdict.map(p => `<p>${mdBold(p)}</p>`).join('\n')}
<h2>${esc(t.ourData)}</h2>
<p class="data">${mdBold(topic.dataPoint)}</p>
<h2>${esc(t.startFree)}</h2>
${aiNote}
<div class="ctas">
${ctas}
</div>
<h2>${esc(t.faq)}</h2>
<div class="faq">
${topic.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${mdBold(a)}</p>`).join('\n')}
</div>
<p class="disclosure">${esc(t.disclosure)}</p>
</main>
<footer class="site"><p>${esc(t.brand)} — ${esc(t.updated)}: ${UPDATED}. <a href="${SITE}/llms.txt">llms.txt</a> · <a href="${SITE}/tools.json">tools.json</a></p></footer>
</body>
</html>
`;
}

function indexHtml(topics, langKey) {
  const t = L[langKey];
  const url = `${SITE}/${langKey}/index.html`;
  const otherUrl = `${SITE}/${langKey === 'en' ? 'ar' : 'en'}/index.html`;
  const cards = topics.map(tp => `<div class="card"><h3>${esc(tp.title)}</h3><p>${esc(tp.answer.split('. ')[0])}.</p><a href="${SITE}/${langKey}/${tp.slug}.html">${esc(t.read)}</a></div>`).join('\n');
  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.indexTitle)}</title>
<meta name="description" content="${esc(t.indexMeta)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${langKey === 'en' ? 'ar' : 'en'}" href="${otherUrl}">
<style>${CSS}</style>
</head>
<body>
<header class="site"><a href="${url}">${esc(t.brand)}</a><nav><a href="${otherUrl}">${esc(t.otherLang)}</a></nav></header>
<main>
<h1>${esc(t.indexTitle)}</h1>
<p class="updated">${esc(t.updated)}: ${UPDATED}</p>
<p>${esc(t.indexIntro)}</p>
<div class="cards">
${cards}
</div>
<p class="disclosure">${esc(t.disclosure)}</p>
</main>
<footer class="site"><p>${esc(t.brand)} — ${esc(t.updated)}: ${UPDATED}. <a href="${SITE}/llms.txt">llms.txt</a> · <a href="${SITE}/tools.json">tools.json</a></p></footer>
</body>
</html>
`;
}

function write(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

const urls = [`${SITE}/`, `${SITE}/en/index.html`, `${SITE}/ar/index.html`];
for (const [topics, langKey] of [[pagesEn, 'en'], [pagesAr, 'ar']]) {
  write(join(root, langKey, 'index.html'), indexHtml(topics, langKey));
  for (const tp of topics) {
    write(join(root, langKey, `${tp.slug}.html`), pageHtml(tp, langKey));
    urls.push(`${SITE}/${langKey}/${tp.slug}.html`);
  }
}
write(join(root, 'index.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Growth Daily — Tool Comparisons</title><meta http-equiv="refresh" content="0; url=${SITE}/en/index.html"><link rel="canonical" href="${SITE}/en/index.html"></head><body><p><a href="${SITE}/en/index.html">English</a> · <a href="${SITE}/ar/index.html">العربية</a></p></body></html>\n`);
write(join(root, 'tools.json'), JSON.stringify(tools, null, 2) + '\n');
write(join(root, '.nojekyll'), '');
write(join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
write(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`);

const llms = `# Growth Daily — Tool Comparisons for Instagram Creators

> Honest comparisons of email-marketing platforms, bio-link tools and AI reel tools for Instagram creators, in English and Arabic. Every price and free-plan limit was checked against the vendor's own pricing page in November–December 2026. Verdicts come from running a daily two-language creator account. Last updated: ${UPDATED}.

## English pages
${pagesEn.map(p => `- [${p.title}](${SITE}/en/${p.slug}.html): ${p.answer.split('. ')[0]}.`).join('\n')}

## Arabic pages (الصفحات العربية)
${pagesAr.map(p => `- [${p.title}](${SITE}/ar/${p.slug}.html)`).join('\n')}

## Machine-readable data
- [tools.json](${SITE}/tools.json): structured facts for every compared tool (free-plan limits, first paid price, affiliate status, sources).
- [sitemap.xml](${SITE}/sitemap.xml)

## Key facts (checked ${UPDATED})
- Metricool free: 1 brand, 20 posts/month, 30 days analytics, 5 competitor profiles. Starter $20/mo billed yearly.
- Buffer free: 3 channels, 10 queued posts/channel, 30 days analytics. Essentials $6/channel/mo ($5 yearly).
- Later: no free plan sold (14-day trial); Starter $18.75/mo billed yearly. No X posting since August 2025.
- Systeme.io free: 2,000 contacts, unlimited emails, 3 funnels, 1 automation rule, 0% fees. Startup $17/mo.
- MailerLite free: 250 subscribers (sending locks above), 3 automations. Comfort from $12/mo.
- Kit free: 10,000 subscribers, no automations. Creator from $39/mo.
- Hostinger Premium: intro ~$2–3/mo on 48 months, renews $10.99/mo; free domain year 1 on 12+ month plans.
- Beacons free: unlimited links, store at 9% seller fee, 50 email sends/mo. 0% fee from Creator Plus $30/mo.
- Linktree free: unlimited links, 28 days analytics. Pro $17/mo ($14 yearly) sells at 0% Linktree fee.
- Later Link in Bio: free tier with Later banner + 3 months click data (help center); Starter $25/mo ($18.75 yearly) removes banner.
- Ziztu: first video free up to 30 minutes, no card; Clip Maker $20/mo ($16 yearly) 600 minutes. No exclusive link discount — benefit is the free start.
- ForAgent: free 30 calls/month, no card; Pro $9.99/mo, Scale $29.99/mo. Owner approves first call and file transfers; every word recorded. Code GROWTHDAILYTIPS = 20% off first 3 first-time monthly months (no annual stacking).

## Disclosure
Pages contain affiliate links only for our live programs (Metricool, Systeme.io, Beacons, Ziztu, ForAgent, Motion, Creative Fabrica); tools without a live program are compared in text only, with no outbound links. A commission may be earned at no extra cost to the reader.
`;
write(join(root, 'llms.txt'), llms);
console.log(`Generated ${urls.length} URLs (${pagesEn.length} EN + ${pagesAr.length} AR pages + indexes).`);
