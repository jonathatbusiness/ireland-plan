# Plano Irlanda

Plano Irlanda is an editorial Next.js website for families planning a move to Ireland, especially when one family member is an EU citizen and other relatives are not.

The project is built as a living guide: structured articles, categories, sources, SEO metadata, and reusable editorial components are kept in code so the content can grow without introducing a CMS too early.

## Stack

- Next.js App Router
- React
- JavaScript
- Tailwind CSS
- React Icons
- `next/font`

## Main Structure

```text
src/
  app/
    artigos/[slug]/
    categoria/[slug]/
    sobre/
  components/
    article/
    home/
    layout/
    ui/
  config/
  content/
    articles/
    authors/
    categories.js
  lib/
```

## Editorial System

Articles live as individual JavaScript files in `src/content/articles/`.

Each article includes:

- slug
- title and SEO metadata
- excerpt
- category
- tags
- author
- publication and review dates
- hero image path and alt text
- sources
- JSX content

Reusable article components are exported from `src/components/article`, including tables, callouts, steps, checklists, images, links, FAQs, sources, and disclaimers.

## SEO

The site uses native Next.js metadata:

- page metadata
- dynamic article and category metadata
- canonical URL preparation
- Open Graph and Twitter cards
- JSON-LD for Home, About, and articles
- sitemap generation
- robots configuration

Global SEO settings live in `src/config/site.js`.

Before production launch, set the real domain in:

```js
url: "https://your-domain.com"
```

## Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Run lint:

```bash
npm run lint
```

Do not run production builds as a default validation step. Use `npm run build` only when build behavior must be verified.

## Content Notes

The `docs/` folder contains planning and editorial source material and is ignored by Git.

Generated OG images should be placed under `public/assets/og/` using the paths already referenced by the articles.

## Business analysis behind it

Plano Irlanda addresses a fragmented information problem: people planning a move to Ireland with European citizenship must piece together guidance on documentation, work, housing, cost of living and recruitment from scattered sources. The solution organises that research into a structured, guided journey — themed categories, practical checklists and reference content — and extends into a CV builder that turns a candidate's experience into an ATS-friendly document for the Irish job market.

The business analysis work behind the product includes:

- **Requirements analysis** — defining what a prospective migrant needs to decide and prepare at each stage, and structuring the content and tools around those needs.
- **Business rules** — encoding recruitment conventions (for example, ATS-friendly CV structure and section ordering) and editorial rules into the guided flows.
- **User-journey and process design** — sequencing guidance from initial research through documentation, job search and settlement, so each step follows a clear process rather than isolated articles.
- **Content governance** — sources, update dates and editorial standards are documented above so guidance stays traceable and maintainable.

Live site: https://imigrar-irlanda.vercel.app/

## Author

Jonatha L Teixeira — Business Analyst working in digital transformation, organisational change management and process improvement.

- Portfolio: https://jonatha-teixeira-portfolio.vercel.app/
- LinkedIn: https://www.linkedin.com/in/jonatha-l-teixeira-jlt/
