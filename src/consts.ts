export const SITE_TITLE = 'Bonjour Brissie';
export const SITE_TAGLINE = 'French food, Aussie kitchen';
export const SITE_DESCRIPTION =
  'French recipes and food traditions, adapted for Australian kitchens and seasons. Written by a French marketer moving to Brisbane.';
export const AUTHOR = 'Marie Peretti';
export const PORTFOLIO_URL = 'https://perettimarie19-ux.github.io/portfolio/en/';

export const CATEGORIES = {
  recipes: { label: 'Recipes', blurb: 'Classic French dishes that work with what you can buy in Australia.' },
  traditions: { label: 'French traditions', blurb: 'The stories behind French food, and how to bring them down under.' },
  'behind-the-blog': { label: 'Behind the blog', blurb: 'The marketing side: SEO, analytics and ads, shared openly as the blog grows.' },
} as const;
export type CategoryKey = keyof typeof CATEGORIES;

export const REGIONS = {
  landes: 'Landes',
  'basque-country': 'Basque Country',
  gascony: 'Gascony',
  perigord: 'Périgord',
  provence: 'Provence',
  brittany: 'Brittany',
} as const;
export type RegionKey = keyof typeof REGIONS;

export const DIETS = {
  vegetarian: { label: 'Vegetarian', short: 'V', schema: 'https://schema.org/VegetarianDiet' },
  vegan: { label: 'Vegan', short: 'VG', schema: 'https://schema.org/VeganDiet' },
  'gluten-free': { label: 'Gluten-free', short: 'GF', schema: 'https://schema.org/GlutenFreeDiet' },
  'dairy-free': { label: 'Dairy-free', short: 'DF', schema: 'https://schema.org/LowLactoseDiet' },
} as const;
export type DietKey = keyof typeof DIETS;

/** Join a path to the site base (handles the GitHub Pages sub-folder). */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
