import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string().max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['recipes', 'traditions', 'behind-the-blog']),
    keyword: z.string(),
    cover: z.string().optional(),
    photo: z
      .object({
        src: image(),
        alt: z.string(),
        credit: z.string(),
        source: z.string().url(),
        license: z.string(),
        licenseUrl: z.string().url().optional(),
      })
      .optional(),
    colour: z.enum(['tomato', 'pink', 'butter', 'pistachio']).default('pink'),
    region: z.enum(['landes', 'basque-country', 'gascony', 'perigord', 'provence', 'brittany']).optional(),
    diets: z.array(z.enum(['vegetarian', 'vegan', 'gluten-free', 'dairy-free'])).default([]),
    draft: z.boolean().default(false),
    recipe: z
      .object({
        prepTime: z.string(),
        cookTime: z.string(),
        totalTime: z.string(),
        servings: z.string(),
        course: z.string().default('Main course'),
        ingredients: z.array(z.string()),
        steps: z.array(z.string()),
      })
      .optional(),
  }),
});

export const collections = { blog };
