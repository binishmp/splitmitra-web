# SplitMitra website
The public site for SplitMitra: home page, Privacy Policy, Terms and Delete my account, built with React + Vite and
served by Firebase Hosting (free plan). The web app (PWA) is built in the app repo
([splitmitra-react-native-app](https://github.com/binishmp/splitmitra-react-native-app)) and copied into `public/app`, so it is served at `/app`.

## Edit
- Texts, links, prices, FAQ: `src/content.ts` (Play Store link, support email, Pro price).
- Home page: `src/pages/Home.tsx` · legal pages: `src/pages/Legal.tsx` (drafts: get them checked before launch) · styles: `src/styles.css`.
- Logo and icons: `public/img`, `public/favicon.ico`.

## Run and build
```
npm install
npm run dev      # http://localhost:5173
npm run build    # type check + build into dist/
```

## Publish (Firebase Hosting, free)
Every push to `main` builds the site, publishes it to Firebase Hosting and tags the commit `v<version>`, as in Gymography.
Live at https://splitmitra-77f01.web.app (until there is a domain).

One-time setup:
1. Firebase console (project `splitmitra-77f01`) → **Build › Hosting › Get started** (click through; no commands needed).
2. ⚙️ Project settings › **Service accounts** › **Generate new private key** (a JSON file).
3. This repo → **Settings › Secrets and variables › Actions › New repository secret**: name `FIREBASE_SERVICE_ACCOUNT`, value = the whole JSON file. Then delete the file from your phone/computer.
4. Actions → **Publish website** → Run workflow (or just push).

## Versions
Every change: `npm run bump -- patch|minor|major`, then describe it in `CHANGELOG.md`.
