# Bonjour Brissie: editorial and technical guide

French food blog for Australian home cooks, written by Marie Peretti (a French digital marketer moving to Brisbane). It is also her public marketing portfolio: recruiters read it. Quality and honesty matter more than volume.

Live site: https://perettimarie19-ux.github.io/bonjour-brissie/ (Astro, deployed by GitHub Actions on every push to `main`).

## Adding a recipe (the daily task)

1. List `src/content/blog/` and read 2 existing recipes (for example `ratatouille-recipe.md` and `galette-des-rois-recipe.md`) to copy their structure and tone exactly.
2. Pick ONE French dish that is not already on the blog (check titles, `cover` and `keyword` of every post). Prefer:
   - dishes in season in Australia right now (southern hemisphere: Dec–Feb summer, Mar–May autumn, Jun–Aug winter, Sep–Nov spring) or tied to an upcoming French date (Epiphany 6 Jan, La Chandeleur 2 Feb, Easter, Bastille Day 14 July…);
   - variety: alternate mains, sides, desserts, baking, regions of France, and diets. Aim for regular vegan, vegetarian and gluten-free options.
3. Write `src/content/blog/<dish-slug>-recipe.md` with the same frontmatter fields as the others: `title`, `description` (max 160 chars), `pubDate` (today's date in Australia/Brisbane, YYYY-MM-DD), `category: recipes`, `region` (landes, basque-country, gascony, perigord, provence or brittany, when the dish clearly belongs to one), `cover` (short dish name), `keyword` (main search phrase), `colour` (tomato, pink, butter or pistachio; vary from the latest posts), `diets`, optional `photo`, and `recipe` (`prepTime`, `cookTime`, `totalTime` as ISO 8601 durations, `course`, `servings`, `ingredients`, `steps`).
4. `diets` must be exactly true for the recipe as written (vegetarian, vegan, gluten-free, dairy-free). When in doubt, leave a tag out and explain the swap in the text.
5. Run `npm ci` (first time) and `npm run build`. It must succeed with no errors.
6. Commit with a message like `Add recipe: <dish>` and push to `main`. The GitHub Action publishes the site.

## Writing rules

- Australian English (colour, flavour, capsicum, zucchini, eggplant, coriander), metric units, °C with the fan-forced temperature too.
- Natural, warm first-person voice, short sentences. No marketing fluff, no emoji, no "In this article we will…", no "Let's dive in".
- Structure: short intro (what the dish is, where it comes from) → why it suits Australian kitchens/seasons → where to find ingredients in Australia (stay generic: supermarkets, butchers, Asian grocers, markets; never invent shop names) → technique tips → one `> **My tip:**` blockquote → diet swaps (vegan / gluten-free / dairy-free) → `## Common questions` with 2–3 `###` questions people really search for.
- Recipes must be accurate and cookable: realistic quantities, temperatures and times. Write every duration as "N minutes" / "N hours" (the site turns them into timers). Start ingredients with the quantity when there is one (the site scales them).
- Link to related posts already on the blog with relative links like `[duck confit](../duck-confit-recipe/)`.
- Honesty, always:
  - Personal anecdotes come ONLY from `STORIES.md` (read its rules). Facts about Marie that are true: grew up in a family that loves cooking; her grandfather Papi Jacko (from the Landes, still alive) was a chef in Paris and a master saucier in Parisian palace hotels, and she was his commis from a young age (big meals with friends, associations, Christmas, birthdays); French; lives near Brive-la-Gaillarde (south-west France); digital marketer; worked on marketing for a Périgord gourmet hamper business; spent 4 months in Australia and worked in a pub in Canberra; is preparing to move to Brisbane. Do not invent anything else about her or her family (no extra memories, no names, no "my grandmother", no trips, no restaurants she visited, nothing about her grandfather beyond STORIES.md).
  - No made-up statistics, studies, prices or shop names.
  - Food safety warnings where needed (raw eggs, undercooked meat, allergens).

## Regions: get them right

- Papi Jacko and the family's cooking are from the **Landes**. Never describe him, his food or Marie's roots as Périgord. The Landes and the Périgord are different areas with different identities.
- Always attribute a dish to its real region (pommes sarladaises = Périgord; garbure = Gascony; piperade, axoa, gâteau basque = Basque Country…).
- The Basque Country is the Landes' neighbour, with its own culture and language: present them as neighbours and friendly rivals, never as the same thing.
- **Current focus (set by Marie, December 2026): only recipes from the Landes and the Basque Country**, until she says otherwise. Alternate between the two. Ideas not yet on the blog: garbure, poulet des Landes rôti, asperges des Landes, pastis landais, salade landaise, tourtière, axoa, ttoro, merlu koskera, chipirons à l'encre or à la plancha, pintxos, txangurro, fromage de brebis with black cherry jam, gâteau basque aux cerises, talo, marmitako. Check that each dish is not already published.
- Editorial priority: regularly feature dishes from the Landes (duck, poulet des Landes, asperges des sables, pastis landais, croustade, garbure) and from the Basque Country (piperade, axoa, gâteau basque, dishes with piment d'Espelette). Link to `landes-food-culture` when relevant.

## Photos

- Only free-licence photos with attribution. Use the Wikimedia Commons API (`https://commons.wikimedia.org/w/api.php`, `generator=categorymembers` on categories like `Category:<Dish name>`, `prop=imageinfo`, `iiprop=url|extmetadata`, `iiurlwidth=1280`, send a User-Agent header, wait 2 seconds between requests; on HTTP 429 wait and retry).
- Accept only these licences: CC0, Public domain, CC BY, CC BY-SA. Record author, licence, licence URL and the file page URL in the `photo` frontmatter (see existing posts).
- The photo must clearly show the dish (not a different dish, not a menu, no people's faces). Save it as `src/assets/photos/<dish-slug>.jpg`.
- Never use photos from restaurants, Instagram, Pinterest, other blogs or stock sites without a free licence. Every recipe MUST have a photo before it is published (Marie's rule). If you can't find a good free photo for a dish, pick another dish instead. If a recipe is written but its photo is missing, set `draft: true` in its frontmatter so it stays offline.

## Never

- Never edit `src/data/places.ts` (Eat out only lists places Marie has really visited).
- Never touch the "Behind the blog" posts, the design, components or config unless asked.
- Never publish a post that fails the build.
