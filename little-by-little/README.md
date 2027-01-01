# little by little

A goals dashboard for iPhone, iPad and Mac. It is separate from Gradify and is not published on getgradify.com.
The design follows a dashboard shown in a TikTok by @sabrinaonai; the code and drawings here are new.

```
web/      the whole app: HTML, CSS and JavaScript, no build step
native/   one Xcode project that wraps web/ as an iPhone/iPad app and a Mac app
```

Open `web/index.html` in a browser to try it. Add `?nointro` to skip the opening.

## Put it on your Mac

**Without Xcode:** in GitHub, open **Actions → little by little**, pick the latest run and download
`little-by-little-mac`. Unzip it and drag the app to Applications. It isn't notarised by Apple, so the first time
macOS will refuse to open it: go to **System Settings → Privacy & Security** and press **Open Anyway**.

**With Xcode:** open `native/LittleByLittle.xcodeproj`, choose **My Mac** and press Run.

## Put it on your iPhone

This needs a Mac with Xcode and your Apple ID.

1. Open `native/LittleByLittle.xcodeproj`.
2. Click the project, then **Signing & Capabilities**, and choose your team (a free Apple ID works).
3. Plug in your iPhone, choose it at the top of the window and press Run.
4. If the phone asks, turn on **Developer Mode** (Settings → Privacy & Security), and trust your certificate under
   Settings → General → VPN & Device Management.

With a free Apple ID the app stops opening after 7 days until you press Run again. A paid Apple Developer
account lasts a year and is what TestFlight and the App Store need.

## Using it

- It opens on the **example year**. Press **Example** at the top to switch to your own, which starts empty.
- Press **little by little** (top left) for settings: your name, backup, restore and erase.
- Your data stays on the device. iPhone and Mac do not sync; use backup and restore to move it across.
- On a Mac, ⌘K searches and ⌘1 to ⌘0 switch screens.

Before publishing it to the App Store, give it your own name and look: these are someone else's design.
