# SportGradify Body Intelligence

**Live page:** `sportgradify/body.html` (getgradify.com/sportgradify/body.html), linked as **My body** in SportGradify's navigation.

The user's body in 3D, coloured by their own training data. It uses the existing BodyParts3D anatomy model; no new 3D asset was bought (decision 4 in `docs/VISUAL-STUDIO-AND-ECOSYSTEM-PLAN.md`).

## What it does

- **3D model:** the 17 tracked muscle groups (34 left/right meshes) from BodyParts3D, plus the skeleton, the heart and lungs, and a skin layer.
  - **Look:** studio lighting with key, fill and two coloured rim lights, soft shadows and ACES filmic tone mapping. Muscles use a clearcoat, sheen and muscle-fibre bump material.
  - **Controls:** drag or one finger to turn, scroll or pinch to zoom (toward the cursor), right-drag or two fingers to pan. Tap a muscle to inspect it; double-tap to fly in. Front, back, left and right views; zoom buttons; reset; slow turntable.
  - **Layers:** skeleton, heart and lungs (an x-ray view that makes the muscles see-through), and skin.
- **Four heat-map modes.** Each is labelled on screen with what it actually is:

| Mode | Source | Computation (`kit/sport/body-intel.js`) |
|---|---|---|
| Training stimulus | Logged sets | Effective sets = muscle weight × intensity (from RPE, or 0.85 when RPE isn't logged), with a 7-day half-life. The total × ln 2 reads as "effective sets per week". The top of the scale is 20, from the common evidence-based guidance of roughly 10–20 hard sets per muscle per week |
| Development | Logged sets | Best estimated 1RM (Epley, sets of 1–12 reps) or best reps for bodyweight moves, last 4 weeks vs the 8 weeks before, averaged over the exercises that load the muscle (weight ≥ 0.4). No history means grey. **Never labelled as muscle size** |
| Recovery | Logged sets + soreness check-ins | Load from the last 7 days with a 36-hour decay, plus reported soreness (0–3). Shows recovered, recovering or fatigued, with estimated hours to recover. Labelled as an estimate, not a medical assessment |
| Fitness | Measured tests only | Change from the user's own first result, in the right direction for each test (a faster 5 km is an improvement). Cardiovascular tests colour the heart and lungs |

- **Tap a muscle:**
  - anatomy and what the muscle does
  - effective sets per week, sessions in the last 4 weeks, last trained, recovery state
  - a left/right imbalance flag (from unilateral sets)
  - a 12-week bar chart, the strength trend with its evidence, and measured results
  - what trained it recently, and the exercises that train it
- **Exercise explorer:** pick an exercise and the model lights up its primary, secondary and stabiliser muscles.
- **Date slider:** shows the body as of any day in the last year; data after that day is ignored.
- **Logging:**
  - workouts (exercise, sets, reps, kg, optional RPE, side for unilateral moves)
  - soreness check-ins
  - fitness tests (10 types)
  - workout history with delete, and JSON export

## Layers

Every mesh in the figure has exactly one classification in the view's layer registry (`kit/sport/body-view.js`), and each toggle only changes the visibility of its own meshes:

| Layer | Meshes |
|---|---|
| **Muscles** | The 34 tracked muscle-group meshes, split into individual muscles (92 meshes in all), plus untracked hand, foot and intercostal muscles |
| **Skeleton** | The 28 bones, including the skull, mandible and teeth |
| **Head** | The skin surface above the jaw, opaque and neutral. The anatomy model has no head or face muscles (its head is only the skull, organs and skin), so without this layer the muscle figure is headless whenever the skeleton is hidden |
| **Heart & lungs** | Heart and both lungs. Inside the body, so they're only visible with X-ray on or with muscles hidden |
| **Skin** | The full translucent skin surface |

**X-ray** is a separate setting that makes muscles and bones see-through; it changes nothing else. Fitness mode turns on Heart & lungs and X-ray together, with both boxes visibly ticked.

**Bug fixed (31 October 2026):** "Heart & lungs" used to switch on x-ray as a side effect, making every muscle and bone see-through. That was one toggle changing other layers' materials. `scripts/check-body-layers.cjs` now checks all 32 layer combinations in a real browser.

## Individual muscles (added 31 October 2026)

- **What it is:** turn on **Individual muscles**, or pick one from a muscle's panel, to tap and colour single muscles, such as rectus femoris, the biceps femoris short head, the lateral deltoid, the upper trapezius, supraspinatus or the gluteus medius.
- **Where they come from:** they are the existing model's own separate surfaces, identified by geometric rules and checked visually (`docs/ANATOMY-AUDIT.md`). Groups whose surfaces can't be identified reliably stay whole.
- **How part values are estimated:** the group's sets are weighted by how each exercise loads each part (`PART_FACTORS` in `kit/sport/exercises.js`). For example, Romanian deadlifts barely load the biceps femoris short head because it doesn't cross the hip; incline pressing favours the clavicular head of the chest; lateral raises favour the lateral deltoid. These values are labelled *estimated*.

## Recommendations

`kit/sport/recommend.js` makes suggestions only from logged data, and each one shows the numbers behind it and whether it is *calculated*, *estimated* or *measured*:
- still recovering
- ready to train
- not trained for 14+ days
- below or well above the common 10–20 sets/week guidance
- about once a week (suggests splitting the sets over two sessions)
- push vs pull balance
- quadriceps vs hamstrings balance
- left vs right differences
- strength dropping, flat or rising (estimated 1RM)
- tests due for a retest

**Show** lights up the muscles a suggestion concerns.

## Provenance labels

Every number in the panel carries one of four tags:
- **logged:** what the user entered
- **calculated:** arithmetic on the logs
- **estimated:** a model on top of the logs (recovery, individual muscles, e1RM trends)
- **measured:** test results

## Files

| File | Role |
|---|---|
| `kit/sport/exercises.js` | The 17 muscle groups (mapped to anatomy mesh names), 40 exercises with muscle weights, part factors per exercise, 10 fitness tests |
| `kit/sport/anatomy-parts.js` | Individual muscles inside the group meshes: names, functions and identification rules |
| `kit/sport/recommend.js` | Recommendations from logged data |
| `kit/sport/body-intel.js` | Pure calculations (no DOM), tested in `tests/body.test.mjs` |
| `kit/sport/body-store.js` | Storage: this browser when signed out, the Gradify account (Supabase) when signed in. Browser data moves into the account on first sign-in |
| `kit/sport/body-view.js` | The Three.js view (reuses `kit/models/anatomy-glb.js` and the viewer's texture helpers) |
| `kit/sport/body-app.js` | The page UI |
| `kit/styles/body.css` | Styles, responsive down to phone width |
| `supabase/migrations/20261031120000_sport_body_intelligence.sql` | `workouts` (sets as jsonb), `body_checkins`, `fitness_tests`, all owner-only RLS |

## Shared Gradify systems it uses

- **One account:** the same Supabase sign-in as every Gradify site (`kit/data/store.js`).
- **XP and activity:** saving a workout (+15 XP), a fitness test (+10) or a check-in (+3) writes to `public.activity` with `site = 'SportGradify'`. That is the same table that drives XP, streaks and the activity heatmap for Learn, so Sport counts in the one personal development system. XP is only ever added through activity rows (the existing `guard_xp` trigger).

## Switching on account storage

Run the new migration in the Supabase SQL editor, after the two existing ones (see `docs/SETUP.md`). It has been verified on Postgres (PGlite) with a stand-in `auth` schema: the migrations apply in order, each user only sees and changes their own rows, a user can't insert rows for another, invalid values are rejected, and workouts add XP to the shared profile. **The live site has no Supabase project configured yet** (`gradify.config.js` is empty), so today everyone uses browser storage. Signed-in persistence needs the project URL and anon key added before it can be tested end to end.

## Known limitations and next steps

- **Muscle-weight model:** muscle weights are an educational model from standard exercise-science descriptions of each lift, not a measurement of a person's muscle activation.
- **Mesh grouping:** back, forearms, calves, shins, neck and the shoulder girdle are still selectable only as groups. Importing BodyParts3D's per-muscle meshes would fix that at no licence cost (`docs/ANATOMY-AUDIT.md`).
- **Visual quality:** the asset is untextured scan geometry. The materials and lighting push it as far as a procedural approach allows. The next quality steps, without buying anything, are screen-space ambient occlusion and a subtle depth of field for close-ups. Assess a premium replacement after user testing (decision 4).
- **Possible extensions:** workout templates and editing past workouts, and wearable or Apple Health import (needed for the iOS app).

## Fitness · Progress screen (the app's Fitness layer)

**Where:** `app.html#/fitness` (sidebar: Fitness › Progress). The old study-recovery card moved to `#/recovery` (Fitness › Recovery). Code: `kit/app/fitness-progress.js`, `kit/sport/ranks.js` (pure, tested in `tests/fitness-ranks.test.mjs`), styles at the end of `kit/app/app.css`.

A phone-style, always-dark screen built on the same 3D model as the Body Intelligence page (`mountBody(stage, { look: "app", frame })` gives a transparent canvas, no stage rings and the skeleton hidden):

- **Muscle ranks:** each muscle group is coloured by tier from its hard sets a week (the stimulus number above): grey Unranked, blue Novice (1+), purple Intermediate (6+), red Advanced (12+), gold Elite (18+). **Calculated from logged sets, never muscle size.** Tap a muscle to see its tier and what the next one needs.
- **"N new ranks":** ranks higher than the last time the learner opened the list (`learner.fitness.ranksSeen`).
- **Body weight and goal:** weigh-ins, goal and weekly workout target live in `learner.fitness` (synced with the account). Progress runs from the first weigh-in to the goal, in either direction.
- **Strength · 30 days:** mean change in estimated one-rep max (Epley) on lifts logged in both the last 30 days and the 30 before; `–` until there is something to compare.
- **Workouts this week:** distinct days logged since Monday against the weekly target (default 3).
- **Progress photo:** stored on this device only (downscaled, localStorage `gradify.fitness.photos.v1`); never uploaded.
- **Connect Health:** a web page can't read Apple Health or Health Connect, so the button says so and offers manual weight logging. A real connection needs the native app.
- **Ask bar:** hands the question to Gradify AI (`#/ai/<question>`); the mic uses the browser's speech recognition where it exists.
- **Tab bar:** Nutrition (not built yet, shown disabled), Training (the Body Intelligence page, where workouts are logged), GL (back to Today), Progress, Profile (account).

## Fitness app (five tabs)

`#/fitness/<tab>` is a dark, mobile-first app inside Gradify: **Home, Training, Nutrition, Progress, Coach**
(`kit/app/fitness/*.js`, styles in `kit/app/fitness.css`). Same stack as the rest of the site (HTML/CSS/vanilla
ES modules, wrapped by Capacitor for iOS — see `docs/APP-STORE.md`); no build step.

- **Progress** is the hero: the 3D body (male / female, `anatomy-<sex>.glb`, both open-anatomy-3d, CC BY 4.0) with
  Rank / Volume / Recovery / Balance modes and Front / Back / Side views. Everything else sits in accordions.
  `look:"app"` renders with MSAA, GTAO ambient occlusion (high tier only) and an opaque studio gradient.
- **Engines** (pure, tested in `tests/fitness-engine.test.mjs`): `kit/sport/stats.js` (XP, streaks, PRs, balance, weight
  trend, badges), `kit/sport/coach.js` (readiness, today's plan, programmes, rule-based Q&A), `kit/sport/nutrition.js`
  (Mifflin-St Jeor targets, food/water log, suggestions only from foods the user logged).
- **Honesty rules:** every number is calculated or estimated from the user's own logs and labelled so. The coach is
  rule-based, not an LLM; questions it cannot answer go to `#/ai`.
- **Not built:** wearables sync, barcode/photo food recognition, exercise videos, camera exercise ID, form analysis,
  3D body scanning, social. These need native plugins or paid services.
- Polygon count is that of BodyParts3D (~1.2M tris per sex). A higher-detail asset needs Blender subdivision
  (`scripts/build-anatomy-hd.sh`) or a licensed model.

### Smooth muscle layer

`anatomy-<sex>-smooth.glb` (built by `scripts/build-anatomy-smooth.sh` → `scripts/subdivide-anatomy.py`) is the standard
model with every muscle and the head skin under 24k triangles Loop-subdivided once and given smooth normals
(male 1.02M → 1.57M triangles, female 1.17M → 1.71M; about 10 MB each). It loads on the same devices as the HD skull
(`wantsHD()`; `?hd=0` forces the standard file). Subdivision rounds silhouettes and removes faceting; it cannot add
detail the scan never had (no tendons, fascia or skin texture).

### Z-Anatomy muscle layer (both sexes, CC BY-SA 4.0)

`anatomy-<sex>-smooth.glb` swaps all 41 muscle meshes for Z-Anatomy's individually modelled muscles
(`scripts/build-anatomy-zmuscles.sh` → `scripts/blender/build-muscles.py`, then `scripts/build-anatomy-smooth.sh`).
Z-Anatomy objects are grouped into the same catalog keys (`back_muscles_l`, `quadriceps_r`…), so selection, ranks and
the exercise → muscle map are unchanged. Result: separate pec, abs with the linea alba, individual quad heads, glutes,
lats, calves. 900k triangles for the layer (Z-Anatomy has 1.57M; the build decimates to a budget). Left out: facial, eye,
tongue and throat muscles, bursae, ligaments and the large fascial sheets (they would bury the muscles); the Achilles tendon, linea alba, palmar and plantar aponeuroses and the shin tendon are included. Z-Anatomy is an écorché (every muscle at its leanest), so `scripts/fuller-zmuscles.py` scales thighs, upper arms, forearms and calves outward from the limb centre line with a belly-peaked profile and pushes glutes, deltoids and chest along their normals (strength argument, default 1.0). No free female muscle set exists (Z-Anatomy and
BodyParts3D are male; female muscle models are paid marketplace assets), so the female is the same muscles warped
onto the female body (`scripts/warp-zmuscles-female.py`): female proportions, male musculature. Licence: both
smooth files are CC BY-SA 4.0 (see `kit/vendor/anatomy/LICENSE-MODELS.md`). Memory: the Blender step needs about 12 GB; run it alone.

### Head and face

The male model's own head (BodyParts3D skin: 20k triangles, no ears) is coarse, so `anatomy-male-smooth.glb` carries an extra
mesh, `head_surface`: a scanned male head (Lee Perry-Smith's "Infinite" scan, CC BY 3.0, `scripts/vendor/`) scaled to the male
skull (crown to chin, cranium width, back of the head), with its forward-tipped neck straightened onto the body's neck axis and
thickened, trimmed below the jaw and Loop-subdivided twice (`scripts/make-male-head-scan.py`, run by `build-anatomy-zmuscles.sh`).
The scan has closed eyes. The earlier route (the female MakeHuman head warped onto the male skull and "masculinised",
`scripts/make-male-head.py`) is kept as a fallback and for the female-derived proportions code; it could not reach a clean
male face, because its lips and eyelids are fixed by the mesh. The body view uses `head_surface` when the model has one. Both heads are matte (no clearcoat) and, below the jaw, only a neck-sized
cylinder is kept, so the shoulder-slope skin does not show as thin flaps; the rest fades out.

### Male sculpt (arms, legs, face) and muscle growth

The male layer is built in two passes so the female stays proportionate: `fuller-zmuscles.py` (shared, written to
`zmuscles-base.glb`, which the female is warped from) and the same script with `--male`. There is no V-taper: the trunk
keeps its natural width. The male pass makes the arms deep front-to-back (anisotropic radial growth, so they read as big
from the side without widening the frame), keeps deltoids and trapezius modest, thickens the neck, and shapes the legs
(quad sweep, diamond calves, fuller hamstrings and glutes). The face (`masculinise()` in `make-male-head.py`) is long and
narrow rather than bulbous: a raised nose bridge, light brow ridges, thinner lips, a softly defined jaw and a chin that
drops a little. The head surface runs about 9 cm below the jaw and fades out by alpha (`transparent` head material), so
the neck blends into the trapezius.

The male proportions are tuned at load time by `fitY()` in `kit/models/anatomy-glb.js`: one smooth vertical warp applied to every mesh (bones, muscles, skin, organs, head) that lengthens the legs by about 4% and compresses the torso to match, leaving the neck and standing height unchanged. Hands get 3.5 mm of extra muscle so the fingers read as solid rather than stringy.

**Muscles grow as you train.** `growth(workouts)` in `kit/sport/ranks.js` totals the effective sets per muscle over all
logged workouts (cumulative, never decays; 1 - exp(-sets/120)). `mountBody(...).grow(map)` eases each muscle mesh from a
lean size (0.92x) to up to 1.07x about its own centre, with less change in height than in girth. The Progress screen
calls it on load, and says that it is a picture of logged training volume, not a measurement of muscle size.
