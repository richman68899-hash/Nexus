# Personal Project — Deployment Guide

## Current deployment target

- Repository: `richman68899-hash/Nexus`
- Hosting: GitHub Pages
- Build: Vite
- App path: `/Nexus/`
- Expected URL: https://richman68899-hash.github.io/Nexus/

## Deploy

1. Open repository Settings → Pages.
2. Under Build and deployment, set Source to **GitHub Actions**.
3. Open Actions → Deploy Personal Project.
4. Select **Run workflow** on the main branch.
5. Wait for the build and deployment jobs to finish successfully.
6. Open the published URL above.

The workflow also deploys on later pushes to `main`.

## Install on mobile

### Android (Chrome)
1. Open the published URL in Chrome.
2. Open the browser menu.
3. Choose **Install app** or **Add to Home screen** (wording varies).
4. Confirm and launch it from the home screen.

### iPhone/iPad (Safari)
1. Open the published URL in Safari.
2. Tap Share.
3. Choose **Add to Home Screen**.
4. Confirm the app name and add it.

The app shell is cached for repeat/offline loading after the first successful visit. Some external resources, such as web fonts, may still require connectivity.

## Data and privacy limitations

- The app currently stores its records in browser `localStorage`.
- Records remain in that browser profile on that device; they are not uploaded to GitHub Pages.
- The repository and deployed application URL are public.
- There is no user authentication or cloud synchronization in this release.
- Opening the app on another device creates a separate local dataset.
- Use the app's JSON export/import feature to move a backup between devices.
- Do not store highly sensitive information on a shared or unlocked device.
- Never commit personal diary entries, health data, exports, or backups to this repository.

For automatic laptop/mobile synchronization, implement a separate authenticated backend and conflict-safe sync layer. Do not treat a public static site as a private cloud database.

## Build verification

The GitHub Actions workflow runs:
- `npm install`
- `npm run build`
- GitHub Pages artifact upload
- GitHub Pages deployment

A successful workflow run is required before calling the site deployed.
