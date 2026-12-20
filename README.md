# Growth Daily — Tool Comparisons (pSEO)

Honest comparisons of scheduling, email-marketing, hosting and bio-link tools for Instagram creators, in English and Arabic. Every price and free-plan limit is checked against the vendor's own pricing page (November–December 2026). Verdicts come from running a daily two-language creator account.

**Live site:** https://damo2024.github.io/growthdaily-pages/

## Structure

- `data/tools.json` — structured facts for every compared tool (free-plan limits, first paid price, affiliate status, sources). Published at the site root as `tools.json`.
- `data/pages-en.json` / `data/pages-ar.json` — page copy (answer-first summary, comparison table, verdict, FAQ).
- `scripts/generate.mjs` — dependency-free Node generator. Run `node scripts/generate.mjs` to rebuild all pages, `sitemap.xml`, `robots.txt`, `llms.txt`.
- `en/` + `ar/` — generated static pages (12 comparisons + 2 indexes).

## Pages

| Topic | EN | AR |
|---|---|---|
| Metricool vs Buffer | `en/metricool-vs-buffer.html` | `ar/metricool-vs-buffer.html` |
| Metricool vs Later | `en/metricool-vs-later.html` | `ar/metricool-vs-later.html` |
| Systeme.io vs MailerLite | `en/systeme-io-vs-mailerlite.html` | `ar/systeme-io-vs-mailerlite.html` |
| Best Instagram scheduling tools | `en/best-instagram-scheduling-tools.html` | `ar/best-instagram-scheduling-tools.html` |
| Best bio-link tools | `en/best-bio-link-tools.html` | `ar/best-bio-link-tools.html` |
| Best AI reel tools | `en/best-ai-reel-tools.html` | `ar/best-ai-reel-tools.html` |

## Rules baked into the generator

- Answer-first: a direct answer in the first 50 words of every page.
- FAQPage + SoftwareApplication JSON-LD schema on every comparison.
- Affiliate CTAs carry UTMs (`utm_source=pages&utm_medium=comparison&utm_campaign=growthdaily&utm_content=<offer>`); live programs only (Metricool, Systeme.io, Beacons, Ziztu, ForAgent) — everything else is a neutral official link until its program is approved.
- The affiliate disclosure is the **last block** of every page.
- AI reel tools enter `data/tools.json` only after verification from official pages (see `aiReelTools` extension point). Ziztu and ForAgent verified live 2026-12-19 (Dub short links; ForAgent code terms founder-confirmed).

Last updated: 2026-12-19.
