import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const image = z.object({ src: z.string(), alt: z.string() });
const caption = z.string();

/** One phone-sized screenshot or video in a row of them. */
const shot = z.union([
  image.extend({ caption, width: z.number(), height: z.number() }),
  z.object({
    video: z.object({ src: z.string(), poster: z.string(), width: z.number(), height: z.number() }),
    alt: z.string(),
    caption,
  }),
]);

// Every post is a Markdown file here (translations in a folder per language, see src/blog.ts) and is laid out by the one template, src/pages/[...lang]/blog/[slug].astro.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** <title> and meta description. */
    seoTitle: z.string(),
    description: z.string(),
    /** The standfirst under the headline. */
    dek: z.string(),
    kicker: z.string(),
    date: z.coerce.date(),
    readMinutes: z.number(),
    /** Drafts show on `npm run dev` only, never in the built site. */
    draft: z.boolean().default(false),
    /** Share-card image and the index card. */
    cover: image,
    /** The interactive route map: a file in src/data/routes plus the photos pinned on it. */
    route: z
      .object({
        id: z.string(),
        alt: z.string(),
        stats: z.array(z.object({ value: z.string(), label: z.string() })),
        pins: z.array(
          z.object({ time: z.string(), src: z.string(), alt: z.string(), caption, x: z.number(), y: z.number() }),
        ),
      })
      .optional(),
    /** A square grid of the walk's photos. */
    gallery: z.object({ images: z.array(image), caption }).optional(),
    /** Sections of screenshots and clips, each with a heading and short paragraphs. */
    sections: z
      .array(
        z.object({
          heading: z.string(),
          /** Trusted HTML: may hold links and emphasis. */
          paragraphs: z.array(z.string()),
          shots: z.array(shot).default([]),
          facts: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
        }),
      )
      .default([]),
    /** Questions and answers, shown after the sections and given FAQPage JSON-LD. */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    cta: z.object({ heading: z.string(), text: z.string() }),
    related: z.array(z.object({ href: z.string(), label: z.string(), note: z.string() })).default([]),
  }),
});

export const collections = { blog };
