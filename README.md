# wp-to-nextjs-migration-starter

### [📖 Read the full guide: Migrating WordPress to Next.js on Vercel →](https://www.ultraredesign.com/blog/wordpress-to-nextjs-guide)

A reference companion to the 15-step guide above — the actual code patterns
for fetching WordPress content via the REST API and rendering it in a
Next.js App Router project, extracted as standalone files you can copy into
your own migration.

This repo is documentation, not a packaged app — there's no `package.json`
to install here. The [full guide](https://www.ultraredesign.com/blog/wordpress-to-nextjs-guide)
walks through every step; this repo just holds the reference files so you
don't have to copy-paste out of the article.

---

## Quickstart

Clone this repo to get the reference files locally, then start your own
Next.js project and copy the patterns in:

```bash
git clone https://github.com/higgipop/wp-to-nextjs-migration-starter.git
cd wp-to-nextjs-migration-starter

# In a separate directory, scaffold your actual project:
npx create-next-app@latest my-migrated-site --typescript --app --eslint
cd my-migrated-site

# Copy the reference files from examples/ into your new project's
# matching paths (examples/lib/wp.ts -> lib/wp.ts, etc.), then:
npm install
npm run dev
```

## Architecture Overview

```
examples/
├── lib/
│   └── wp.ts                  # Typed WP REST API fetch helpers (ISR-cached)
├── app/
│   ├── layout.tsx              # Root layout + metadata defaults
│   └── blog/
│       └── [slug]/
│           └── page.tsx        # Post template — generateStaticParams,
│                                # generateMetadata, and the post render
└── next.config.ts              # 301 redirect map (old URLs -> new routes)
```

**`lib/wp.ts`** — Wraps `fetch()` calls to `/wp-json/wp/v2/posts` with a
1-hour ISR revalidation window, so pages stay static and fast without a
manual rebuild every time content changes. Set `WP_API_URL` to your
existing WordPress site's REST API root.

**`app/blog/[slug]/page.tsx`** — `generateStaticParams` pre-builds every
post at deploy time; `generateMetadata` carries your title and description
over per-page, which is the piece most DIY migrations forget and lose SEO
value on.

**`next.config.ts`** — Where your accumulated 301 redirects live. Every
old URL that doesn't map 1:1 to a new route needs an entry here, or you're
giving up existing backlink equity and rankings.

## Who This Is For

Developers migrating a WordPress site to Next.js themselves. If you'd
rather skip the 40+ hours of rebuilding templates, forms, and redirect
maps by hand, [ULTRA Redesigned](https://www.ultraredesign.com) does this
exact migration for $0 upfront — see the
[full guide](https://www.ultraredesign.com/blog/wordpress-to-nextjs-guide)
for the complete comparison.

---

Maintained and engineered by [ULTRA Redesigned](https://www.ultraredesign.com) —
rebuilding WordPress to Next.js for $0 upfront.
