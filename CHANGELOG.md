# Changelog
Every change bumps the version (`npm run bump -- patch|minor|major`) and replaces the placeholder line below its heading.

## v0.1.2, December 2, 2026
### Changed
- Publishing now works like Gymography's website: every push to main checks the version, builds, publishes to Firebase Hosting (free) and tags `v<version>`. It can still be run by hand. Needs the secret `FIREBASE_SERVICE_ACCOUNT` (see README).

## v0.1.1, December 2, 2026
### Changed
- Firebase project set: `splitmitra-77f01` (same project as the Android app). The site's address for now is https://splitmitra-77f01.web.app. The web app settings are in `src/firebaseConfig.ts` (public values).

## v0.1.0, November 22, 2026
### Added
- Home page from the approved design: hero with phone preview, features, how it works, languages, pricing (Free, Trip Pass ₹49, Pro ₹199), FAQ, closing band and footer.
- Draft Privacy Policy, Terms and Delete my account pages (to be checked before launch).
- Firebase Hosting setup (`/app` reserved for the web app) and a "Publish website" workflow that runs only by hand.
