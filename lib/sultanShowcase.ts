// Live product photography from the Sultan of Statues Shopify store.
// Served from the Shopify CDN (allow-listed in next.config.js) rather than
// copied into /public, so replacing a product photo in Shopify replaces it
// here too. Deliberately no prices: they change, and a stale price on the
// holding company's site is worse than none.
//
// If a piece is ever deleted from Shopify outright its CDN URL can stop
// resolving, so if a tile ever shows blank, swap in a current product here.

export const sultanShowcase = [
  {
    title: 'Red Roc Luffy',
    studio: 'Monkey D Studio',
    src: 'https://cdn.shopify.com/s/files/1/1073/9721/8645/files/sos-red-roc-luffy-01-red-roc-cover.jpg?v=1796085534',
    alt: 'Red Roc Luffy resin statue by Monkey D Studio, from the Sultan of Statues collection',
  },
  {
    title: 'Gear 5 Luffy',
    studio: 'Anikingdom × Jimei Palace',
    src: 'https://cdn.shopify.com/s/files/1/1073/9721/8645/files/sos-gear-5-luffy-09-front-lightning-and-plinth.jpg?v=1796085521',
    alt: 'Gear 5 Luffy resin statue by Anikingdom and Jimei Palace, from the Sultan of Statues collection',
  },
  {
    title: 'Trafalgar Law',
    studio: 'Monkey D Studio, 1/6 scale',
    src: 'https://cdn.shopify.com/s/files/1/1073/9721/8645/files/sos-statue-law.jpg?v=1794475833',
    alt: 'Trafalgar Law 1/6 scale resin statue by Monkey D Studio, from the Sultan of Statues collection',
  },
]
