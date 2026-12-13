# DompetKu — Daily Expense Tracker (IDR)

Personal daily expense tracker built from the Figma/HTML prototype.
One web codebase (`src/`), wrapped as a native app by **Capacitor 9**, so the same code can ship to **iOS** later.

## What's in the app
- **First open:** asks for your name, payday date (1–31), and usual salary (optional). Remembered after that.
- **Main page:** date pill at the top center opens a calendar (today is ringed, 💰 marks payday, dots mark days with expenses).
  ⋮ opens the drawer (Main Page / Monthly Summary). Tap a category and you get 3 fields: **date & time (auto = today + current time)**, **amount**, **remarks**.
  Tap an expense to edit it, or tap 🗑 to delete it (with a confirmation).
- **Payday prompt:** from your payday onward, the app asks *"Has your salary come in?"* until you log it
  (Yes → enter the amount · Not yet → it asks again tomorrow · No salary this month → stops asking this month).
- **Summary:** Earned vs Spent, remaining balance, top category, donut chart and per-category bars. *Add Income* covers bonuses or freelance income.
- Light (Flo pink) / Dark (navy + electric blue) themes, custom categories (20 icons, deletable),
  Android back button support, and **fully offline**: fonts, icons and CSS are bundled, so there are no CDN calls.
- Data is stored on the phone (Capacitor Preferences). Android's auto-backup also covers it.

## Building the APK — option A: GitHub Actions (no Android Studio needed)
1. Create a **private** GitHub repo, then push this folder:
   ```bash
   git init && git add . && git commit -m "DompetKu v1.0.0"
   git branch -M main
   git remote add origin https://github.com/<you>/dompetku.git
   git push -u origin main
   ```
2. Open GitHub → **Actions** → *Build Android APK*. Once it turns green (about 5–8 minutes), download the **DompetKu-apk** artifact (a zip with `DompetKu.apk` inside).
3. To get a direct link that's easy to open on a phone: `git tag v1.0.0 && git push --tags`. The APK will then appear under **Releases**.
4. On the phone: open the APK and allow *Install unknown apps* for your browser or file manager.

## Building the APK — option B: on your laptop
Requirements: Node ≥ 24, JDK 21, and Android Studio (SDK).
```bash
npm ci
npm run apk          # → android/app/build/outputs/apk/release/app-release.apk
# or: npm run sync && npm run open:android   (then Run ▶ to a phone over USB)
```

## Changing the app
Edit `src/index.html`, `src/app.js` or `src/styles.css`, then run `npm run sync` (or just push; CI rebuilds it).
Bump `versionCode` / `versionName` in `android/app/build.gradle` for each new release.

## Signing key
`android/app/dompetku.keystore` (password `dompetku2026`, alias `dompetku`) signs every build,
so a new APK installs **over** the old one and your data is kept. Keep the repo **private**, and don't lose this file:
an APK signed with a different key can't update the app without an uninstall, which wipes its data.
To use your own passwords, set the `DOMPETKU_STORE_PASSWORD` / `DOMPETKU_KEY_PASSWORD` env vars or CI secrets.

## iOS (later)
The same project works for iOS: on a Mac with Xcode, run `npx cap add ios && npx cap open ios`.
Without a Mac, the iOS build can also come from CI (GitHub macOS runner), but installing it on an iPhone needs an Apple Developer account or sideloading.
