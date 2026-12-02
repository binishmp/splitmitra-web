/** Everything on the site that the owner may want to change, in one place. */
export const SITE = {
  name: 'SplitMitra',
  playUrl: 'https://play.google.com/store/apps/details?id=com.splitmitra.app',   // Google Play page (the app's package id; it opens once the app is published)
  webAppUrl: '/app',      // the web app (PWA), copied from the app repo into public/app
  supportEmail: '',       // shown in the footer and on the legal pages (empty = hidden)
  legalUpdated: '3 December 2026',
};

/** Prices shown on the home page (decided Dec 2026: no subscriptions). */
export const PRICES = { tripPass: 49, pro: 199 };

export const FAQS: { q: string; a: string }[] = [
  { q: 'Is SplitMitra really free?', a: 'Your first group is free forever, with everything in it: bills, all split types, who pays whom, simplify debts and UPI settle-up. Joining a friend\'s group is always free. No ads, no daily limits.' },
  { q: 'What is a Trip Pass?', a: 'In groups after your first one, adding bills is still free. When the admin ends the trip, a Trip Pass (₹49 once, for the whole group) shows who pays whom and opens settle-up. Anyone in the group can buy it, and the admin can share the ₹49 as a group bill.' },
  { q: 'Is there a subscription?', a: 'No. Trip Pass is ₹49 once per group. Pro is ₹199 once and makes every group you make free, for life. Both are paid through Google Play.' },
  { q: 'Does SplitMitra hold my money?', a: 'No. Settle-up opens your own UPI app with the amount filled in. The money goes straight from you to your friend; SplitMitra only records it.' },
  { q: 'Do my friends need the app?', a: 'No. The group admin can share a link. Friends open it in any phone browser to see the bills and their share, with no sign-in.' },
  { q: 'Does it read my SMS or bank account?', a: 'No. SplitMitra stores only what you and your group type in.' },
  { q: 'Does it work without internet?', a: 'Yes. Add expenses offline on a trip; they sync when you are back online.' },
];

/** The three feature sections on the home page, each with an app screen (public/img/screens). */
export const FEATURE_ROWS: { eyebrow: string; title: string; text: string; points: string[]; img: string; alt: string; tint: string; crop?: number }[] = [
  { eyebrow: 'Add a bill', title: 'A bill in three taps.', text: 'Pick what it was for, type the amount, save. SplitMitra splits it equally, by exact amounts, or item by item from a scanned bill.',
    points: ['14 categories with icons, from breakfast to rent', 'Item by item: pick who had each dish; tax is shared fairly', 'Every split adds up to the last paisa'],
    img: '/img/screens/add.webp', alt: 'The Add expense screen', tint: 'warm', crop: 520 },
  { eyebrow: 'Settle up', title: 'Pay back with any UPI app.', text: 'Tap Pay and Google Pay, PhonePe or Paytm opens with the amount ready. The money goes straight to your friend. SplitMitra never holds it.',
    points: ['Fewest payments: debts are simplified for you', 'Paid in cash or in parts? Record it in one tap', 'A ready WhatsApp reminder for friends who owe you'],
    img: '/img/screens/settle.webp', alt: 'The Settle up screen', tint: 'green', crop: 380 },
  { eyebrow: 'My spending', title: 'See where your money goes.', text: 'Your own spending and your share of every group bill, by month or by year, in one chart.',
    points: ['Scan a shop bill to add it in seconds', 'Only you see your personal spending'],
    img: '/img/screens/spending.webp', alt: 'The My spending chart', tint: 'blue', crop: 560 },
];

export const STEPS: { title: string; text: string }[] = [
  { title: 'Make a group', text: 'Name it and send the invite card on WhatsApp. Friends without a Gmail can be added by name.' },
  { title: 'Add bills', text: 'Whoever pays adds it, even with no internet. Everyone sees their share right away.' },
  { title: 'Settle up', text: 'Pay with any UPI app or in cash. The group shows "All settled" when everyone is square.' },
];

/** Pricing cards. Prices are in PRICES above. */
export const PLANS = {
  free: ['Your first group, with everything in it', 'Join any group for free', 'Add bills in every group, all split types', 'Scan a bill, My spending'],
  trip: ['For one group, when the trip ends', 'Final who pays whom for everyone', 'Fewest payments and UPI settle-up', 'Share the ₹49 as a group bill'],
  pro: ['Every group you make, for life', 'No Trip Pass ever', 'Good for flats and families'],
};
