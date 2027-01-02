# Astro trial: the GCSE and A level Biology lesson pages

A test of rebuilding the public search pages with [Astro](https://astro.build). **Nothing here is published**: the live site
is still built by `scripts/build-seo.mjs`, and `astro/` is left out of the site build.

    npm ci                     # in the repository root (the lesson generator needs it)
    cd astro && npm ci
    npm run build              # type check, then astro/dist
    npx astro preview          # look at it

The words, search titles, descriptions and structured data come from the same generator as the live pages
(`scripts/seo/lessons.mjs`), so only the page around them differs. Pages are marked `noindex` while this is a trial.
