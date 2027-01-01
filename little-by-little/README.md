# 6th house

Formerly "little by little"; the folder, bundle ID and workflows keep that name.

A goals dashboard for iPhone, iPad and Mac. It is separate from Gradify and is not published on getgradify.com.

```
web/      the whole app: HTML, CSS and JavaScript, no build step
ios/      the iPhone and iPad app (Capacitor 8), which carries web/
native/   a small Xcode project that wraps web/ as a Mac app
```

Open `web/index.html` in a browser to try it. Add `?nointro` to skip the opening.

## iPhone, through TestFlight

The workflow **little by little to TestFlight** builds, signs and uploads it with the repository's Apple secrets.
Once, in App Store Connect, make the app: **Apps → + → New App**, platform iOS, bundle ID
`com.getgradify.littlebylittle`. Apple only lists that bundle ID after the workflow has run once and registered it.
Then each change to the number in `TESTFLIGHT` (or **Run workflow** in the Actions tab) sends a new build.

## iPhone, from Xcode

    cd little-by-little
    npm install
    npx cap sync ios
    npx cap open ios

Choose your team under **Signing & Capabilities**, plug in the phone and press Run.

## Mac

The TestFlight workflow also uploads the native Mac app. Or, without TestFlight:

In GitHub, open **Actions → little by little**, pick the latest run and download `little-by-little-mac`. It isn't
notarised, so the first time go to **System Settings → Privacy & Security** and press **Open Anyway**.
Or open `native/LittleByLittle.xcodeproj` and press Run.

## Using it

- It opens on your own year, with your two projects. The **More** tab holds the rest, in four groups: planning
  (week, calendar, tasks), growing (year, balance, reflect), life (money, meals, upkeep, gifts and birthdays,
  trips, wellbeing, routines) and keeping (vision, dreams, reading, content, notes).
- **Progress** draws the whole of it: rings, pie and bar charts, a flower for each good day, and levels.
- One change carries through: eight glasses ticks the water habit, a planned recipe fills the shopping list, a bought
  present shows in Money, a trip's savings pot follows its costs, and the same line on two lists ticks once.
- **Regimen** takes a long checklist from a text file or a paste (`###` headings, `- [ ]` lines). No list is
  built in; yours is saved only on your device.
- Money shows in pounds, euros or dollars; choose in settings. Nothing connects to a bank: you type what you spend.
- Press **6th house** (top left) for settings: your name, colours, backup, restore, erase and the example year.
- Your data stays on the device. iPhone and Mac do not sync; use backup and restore to move it across.
- On a Mac, ⌘K searches.

The ideas come from planner videos by other people (the first design is @sabrinaonai's); the code and drawings here are
new. Before putting it on the App Store for anyone else, give it a look and name of its own.
