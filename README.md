# Rhode Island Harbor

**News, Culture and Life from the Ocean State.**

A statewide Rhode Island news publication built with Next.js (App Router), TypeScript, Tailwind
CSS, and a Markdown content system. No database, no CMS, no authentication, no paid APIs.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

## Git & GitHub

```bash
git init
git add .
git commit -m "Initial Rhode Island Harbor website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, click **New Project** and import the repository.
3. Vercel auto-detects Next.js — no build configuration is required.
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` — the production URL of your deployment (e.g.
     `https://rhode-island-harbor.vercel.app` or your custom domain). If omitted, the site falls
     back to `http://localhost:3000` for local development, and metadata/canonical URLs will be
     generated from whatever this value is set to in each environment.
5. Deploy. Every subsequent push to `main` triggers a redeploy.

## Publishing a New Article

The site supports an **unlimited number of Markdown articles** — there is no hardcoded article
cap, and publishing a standard article never requires editing application source code.

1. Create a new `.md` file inside `content/articles/`, e.g. `content/articles/my-new-story.md`.
2. Add valid YAML frontmatter:

   ```yaml
   ---
   title: "Your Headline Here"
   slug: "your-headline-here"
   excerpt: "A one- or two-sentence summary of the story."
   date: "2026-08-01"
   author: "Rhode Island Harbor Staff"
   category: "rhode-island"
   location: "Providence"
   region: "Providence Metro"
   image: "https://images.unsplash.com/photo-example"
   featured: false
   breaking: false
   tags:
     - Rhode Island
     - Communities
   ---
   ```

   - `category` must be one of: `rhode-island`, `politics`, `business`, `technology`,
     `communities`, `food-culture`, `culture`, `environment`, `travel`, `beauty-wellness`,
     `sports`, `opinion`.
   - `location` and `region` are optional but recommended for local reporting (see
     `src/lib/locations.ts` for the full list of supported places and regions).
   - `image` must be hosted on an approved remote domain (`images.unsplash.com` or
     `images.pexels.com` by default — see `next.config.ts` to add more).
   - `tags` are optional and free-form.

3. Write the article body in Markdown below the frontmatter (paragraphs, `##`/`###` headings,
   lists, blockquotes, links, bold/italic, images).
4. Commit the file and push to GitHub.
5. Vercel automatically redeploys, and the new article immediately appears in:
   - The relevant category archive (`/category/[category]`)
   - The relevant local and regional archives (`/local/[location]`), if `location`/`region` are set
   - Search (`/search` and `/api/search`)
   - Tag pages (`/tag/[tag]`), for each tag listed
   - The sitemap (`/sitemap.xml`)
   - Related-articles suggestions on other relevant articles

**Important:** Homepage sections (Lead Story, The Daily Tide, Across Rhode Island, etc.) only
display a curated selection of recent or featured articles. This is a *display* limit, not a
*publishing* limit — the full archive, category pages, local pages, tag pages, and search always
provide access to every valid article, with pagination keeping large collections easy to browse.

## Project Structure

```text
app/                 Routes (App Router)
components/          Reusable UI components
content/articles/    Markdown article source files
lib/                 Data access, parsing, and utility functions
types/               Shared TypeScript types
public/images/       Static fallback images
scripts/             One-time content-generation script (not part of the running app)
```

## Content System

- Articles are plain Markdown files with YAML frontmatter, parsed with `gray-matter`.
- `lib/articles.ts` reads every `.md` file in `content/articles/` at request time (with an
  in-process cache) — nothing is manually imported or registered.
- Dates are validated and formatted defensively (`lib/dates.ts`); an invalid or missing date never
  crashes rendering, sorting, metadata, or the production build — it falls back to
  `"Date unavailable"` and sorts after valid dates.
- Images are validated against an allowlist of remote hosts (`lib/images.ts`); missing or
  malformed image values fall back to a local placeholder image.
- Search (`lib/search.ts`), pagination (`lib/pagination.ts`), and related-articles logic
  (`lib/related.ts`) all operate over the complete article collection, not just homepage-visible
  content.

## Notes

- Sample content: 70 original Rhode Island articles ship with the project across all categories
  and communities, purely as demonstration content. This is not a publishing limit.
- The **Sports** section includes one article of clearly labeled sample schedule/results data, per
  the "no required sports API" requirement — it is explicitly marked as illustrative.
- No live weather, tide, sports, or search API is required or used anywhere in the project.
