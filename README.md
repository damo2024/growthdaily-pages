# Growth Daily — Tool Comparisons (pSEO)

Honest comparisons of email-marketing platforms, bio-link tools and AI reel tools for Instagram creators, in English and Arabic. Every price and free-plan limit is checked against the vendor's own pricing page (November–December 2026). Verdicts come from running a daily two-language creator account. The scheduling comparison section was removed by owner order on 2026-12-21.

**Live site:** https://damo2024.github.io/growthdaily-pages/

## Structure

- `data/tools.json` — structured facts for every compared tool (free-plan limits, first paid price, affiliate status, sources). Published at the site root as `tools.json`.
- `data/pages-en.json` / `data/pages-ar.json` — page copy (answer-first summary, comparison table, verdict, FAQ).
- `scripts/generate.mjs` — dependency-free Node generator. Run `node scripts/generate.mjs` to rebuild all pages, `sitemap.xml`, `robots.txt`, `llms.txt`.
- `en/` + `ar/` — generated static pages (6 comparisons + 2 indexes).

## Pages

| Topic | EN | AR |
|---|---|---|
| Systeme.io vs MailerLite | `en/systeme-io-vs-mailerlite.html` | `ar/systeme-io-vs-mailerlite.html` |
| Best bio-link tools | `en/best-bio-link-tools.html` | `ar/best-bio-link-tools.html` |
| Best AI reel tools | `en/best-ai-reel-tools.html` | `ar/best-ai-reel-tools.html` |

## Rules baked into the generator

- Answer-first: a direct answer in the first 50 words of every page.
- FAQPage + SoftwareApplication JSON-LD schema on every comparison.
- Affiliate CTAs carry UTMs (`utm_source=pages&utm_medium=comparison&utm_campaign=growthdaily&utm_content=<offer>`); live programs only (Metricool, Systeme.io, Beacons, Ziztu, ForAgent, Motion, Creative Fabrica) — tools without a live program are compared in text only, with no outbound links (owner rule, 2026-12-21).
- The affiliate disclosure is the **last block** of every page.
- AI reel tools enter `data/tools.json` only after verification from official pages (see `aiReelTools` extension point). Ziztu and ForAgent verified live 2026-12-19 (Dub short links; ForAgent code terms founder-confirmed).

Last updated: 2026-12-21.
