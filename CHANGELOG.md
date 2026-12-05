# Changelog
Every change bumps the version (`npm run bump -- patch|minor|major`) and replaces the placeholder line below its heading.

## v0.6.7, December 5, 2026
### Changed
- Web app v0.14.3: Round 13 (group page, settle up, member icons, Fuel, My spending tabs, friendly notifications).

## v0.6.6, December 5, 2026
### Changed
- Web app v0.13.2: new login, admin area, maintenance mode, force update, blocking, one free group per Gmail.

## v0.6.5, December 5, 2026
### Changed
- Privacy, Terms and Delete account pages: app version is saved, admins can see profiles and block misuse, one free group per Gmail (we keep only the Gmail and "free group used").

## v0.6.4, December 5, 2026
### Changed
- The web app is updated to v0.12.0: two-tone icons, new categories, currency, reminder card, fixed headers.

## v0.6.3, December 4, 2026
### Changed
- The web app is updated to v0.11.0: the new layout (Home, group types, Trip guide, shorter Add expense, more than one payer, archive, charts).

## v0.6.2, December 4, 2026
### Changed
- Shared group page: a group still waiting for its Trip Pass shows each person paid and the trip total, not who pays whom (that is what the pass unlocks, as in the app).
- "Who are you?" is a dropdown now, not chips.

## v0.6.1, December 3, 2026
### Changed
- The web app is updated to v0.10.1: the same header and ☰ menu on every page.

## v0.6.0, December 3, 2026
### Changed
- Pricing now matches the app: your first group is free forever; later groups need a Trip Pass (₹49 once per group) when the trip ends; Pro is ₹199 once. New FAQ answers about Trip Pass and subscriptions, and the Terms say the same.
- The web app is updated to v0.10.0 (End trip, Trip Pass screen).

## v0.5.0, December 3, 2026
### Changed
- The site now uses Urbanist, the same font as the app, in lighter weights for a cleaner look.
- The phone pictures are now screenshots of the real app in its new look.
- Web app updated to v0.9.0 (new look, all five split types).

## v0.4.0, December 2, 2026
### Changed
- New, more professional home page: a stronger top section with two phones showing the new app look, a strip of three numbers, three feature sections with real app screens (Add a bill, Settle up, My spending), How it works, languages, pricing, FAQ, a closing Google Play section and a full footer.
- Wording now matches the app: three ways to split (Equally, Exact amounts, Item by item, all free); friends see the group from a link (they settle in their own UPI app).

## v0.3.2, December 2, 2026
### Changed
- The Google Play button now says "Get it on Google Play" and links to the Play Store page (no more "Coming soon").

## v0.3.1, December 2, 2026
### Changed
- Web app updated to v0.8.0 (new Add expense, item by item split, Year and Month filters).

## v0.3.0, December 2, 2026
### Added
- Shared group page at /g/<code>: friends see the bills, who pays whom and their own share in any browser, with no sign-in and no UPI. Search engines are told not to list these pages.
- Web app updated to v0.7.0 (add people, invite card, share as a link).

## v0.2.1, December 2, 2026
### Changed
- Added `package-lock.json` (the publish workflow installs exact versions with `npm ci`, as in Gymography).

## v0.2.0, December 2, 2026
### Changed
- The web app (PWA) v0.6.0 from the app repo is now in `public/app`: open https://splitmitra-77f01.web.app/app (installable). `/app` without a slash opens it too.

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
