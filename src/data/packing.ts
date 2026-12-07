/**
 * ============================================================
 *  PABLO'S PACKING LIST — shown in "Before You Arrive".
 *  `comment` appears when the item is checked.
 *  Tip: if you change an `id`, its saved tick resets.
 * ============================================================
 */

export type PackingItem = { id: string; label: string; comment: string }

export const packingList: PackingItem[] = [
  { id: 'id-card', label: 'KTP / ID card', comment: 'Airport security has no sense of humor. Neither do I.' },
  { id: 'charger', label: 'Phone charger & power bank', comment: 'Dead phone means no photos. No photos means a failed quest.' },
  { id: 'shoes', label: 'Comfortable shoes', comment: 'There will be walking. I checked.' },
  { id: 'sunscreen', label: 'Sunscreen & sunglasses', comment: 'Pekanbaru is hot. Like, actually hot.' },
  { id: 'toiletries', label: 'Toiletries & skincare', comment: 'Hotel shampoo is a gamble.' },
  { id: 'meds', label: 'Any medicine you usually need', comment: 'Just in case. I am not a pharmacist.' },
]

export const packingAllDone = 'All packed. Impressive. Now go to sleep, the flight is early.'
