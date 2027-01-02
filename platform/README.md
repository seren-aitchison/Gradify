# Gradify platform: the 3D studios

Published at getgradify.com/universe/. TypeScript, React, Astro, Three.js (react-three-fiber), Motion and Tailwind, with
a Python step that lays out the course data.

| Page | What it does |
| --- | --- |
| `/universe/` | Every course, unit and lesson as a 3D map, with search and deep links into the courses |
| `/universe/molecules/` | The checked molecules in `kit/visuals/molecules/`, drawn live |
| `/universe/graph/` | `z = f(x, y, t)` surfaces from a typed function (no `eval`) |
| `/universe/waves/` | Two-source interference, computed per pixel in a GLSL shader |

```bash
npm ci
npm run build   # data/build_universe.py, then Astro, into ../universe/
npm run check   # types
```

`../universe/` is committed, because the site is published from committed files. CI rebuilds it and fails if it differs,
so rebuild after changing anything here or after `scripts/build-api.mjs` changes the course data.
