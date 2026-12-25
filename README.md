# Saffron Table
![App Preview](https://imgix.cosmicjs.com/312a1030-0084-11f2-af24-9f347e242e89-svg-0ec58c2f-37e0-455e-9905-87b97465d9fd.svg?w=1200&h=630&fit=crop&auto=format,compress)

A recipe blog built with [Astro](https://astro.build) and [Cosmic](https://www.cosmicjs.com).

## Features

- Home page with a featured recipe and recipe cards
- Recipe detail pages with images, ingredients, steps, times and servings
- Category and author pages
- Recipe structured data for search engines
- Static output with no client-side API calls

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b2e9b02330065d095eec62b&clone_repository=6b2ea21f330065d095eec9d7)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a recipe blog content model for this empty bucket. Add Object Types for Authors, Categories, and Recipes with useful metafields (author bio and avatar, category description, recipe ingredients, steps, prep time, cook time, servings, featured image, category and author relations). Then create demo content: 3 authors, 4 categories, and 6 published recipes spread across those categories. Do not generate images yet."

### Code Generation Prompt

> "Build an Astro recipe blog website for this Cosmic bucket. Use the existing Authors, Categories, and Recipes. Include a home page with recipe cards, recipe detail pages, category pages, and author pages. Show images, ingredients, steps, prep time, cook time, and servings. Framework must be Astro."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Astro 5
- TypeScript
- Tailwind CSS 3
- [Cosmic JavaScript SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket with `authors`, `categories` and `recipes` object types

### Installation

```bash
bun install
bun run dev
```

Set `COSMIC_BUCKET_SLUG` and `COSMIC_READ_KEY` in your environment first.

## Cosmic SDK Examples

```typescript
const { objects } = await cosmic.objects
  .find({ type: 'recipes' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

| Object Type | Metafields used |
|---|---|
| `recipes` | description, ingredients, steps, prep_time, cook_time, servings, featured_image, category, author |
| `categories` | description |
| `authors` | bio, avatar |

The site is static, so **redeploy after you publish or edit content**. A Cosmic webhook pointed at your host's deploy hook can do this automatically. The site shows published content only; draft live preview is not wired into this Astro build.

## Deployment Options

- **Vercel**: import the repository, choose the Astro preset and add the environment variables.
- **Netlify**: set the build command to `bun run build`, the publish directory to `dist`, and add the environment variables.

See the [Cosmic docs](https://www.cosmicjs.com/docs) for more.

<!-- README_END -->