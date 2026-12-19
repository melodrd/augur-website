export const site = {
  name: 'Augur',
  description: 'Real-world answers for onchain apps, controlled by no one.',
  // A dismissed bar stays closed until `id` changes: give each new message a new id.
  announcement: { id: '2027-01-q4-2026-report', enabled: true, until: null as string | null },
  // GA4 property of the old augur.net, kept (jubalm, 30 October 2026). PageLayout loads it on the canonical host only.
  analyticsId: 'G-4VLMY3QMC9',
  // Open Graph and Twitter card for every page, at the URL the old site used. Its text, for the alt.
  shareImage: { path: '/og-image.png', width: 1200, height: 630, alt: 'Augur. The frontier of decentralized truth.' },
} as const;
