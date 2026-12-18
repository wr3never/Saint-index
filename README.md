# Saint Index

**The world. Distilled.**

A focused news dashboard for following significant developments in artificial intelligence, science, medicine, space, public affairs, and Kansas news. It combines a lightweight feed interface with article normalization, ranking, and duplicate detection.

## Highlights

- Aggregation utilities for 16 RSS and Atom sources, including research publications and public agencies.
- Rule-based significance scoring and near-duplicate headline detection.
- Category filters, configurable significance threshold, and a personal keyword watchlist.
- Chronological daily editions with browser-local persistence and Central Time rollover.
- Periodic refresh and links to original reporting; arXiv preprints are identified as such.

## Architecture

| Component | Responsibility |
| --- | --- |
| `app/feed.js` | React feed, daily edition persistence, filters, watchlist |
| `app/api/news/route.js` | Server-side API that reads article records from Supabase |
| `lib/news.js` | RSS/Atom collection, cleaning, ranking, and deduplication utilities |
| Supabase / PostgreSQL | Article storage consumed by the API |
| Next.js 15 / React 19 | Application framework and interface |

The current API reads the configured database. The RSS collector is implemented separately; this repository does not include a scheduled ingestion worker or database migration.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check the production build:

```bash
npm run build
npm start
```

The feed requires access to the configured Supabase project and populated article records. The scoring system is a heuristic, not an AI fact-checker or a substitute for reading the original sources.

## Project notes

Saint Index is an AI-assisted personal software project exploring information retrieval, prioritization, and practical data integration.
