/**
 * ============================================================
 *  PABLO'S LITTLE QUEST — checklist items and badges.
 *  Progress is saved in the browser (localStorage) on her phone.
 * ============================================================
 *
 *  Tip: if you change a quest `id`, its saved progress resets.
 */

export type Quest = {
  id: string
  title: string
  description: string
}

export const quests: Quest[] = [
  { id: 'first-hug', title: 'First Hug', description: 'Airport rules: hug first, luggage later.' },
  { id: 'clay-date', title: 'Clay Date', description: 'Make something with our hands. Lopsided counts.' },
  { id: 'photo', title: 'Take a Photo Together', description: 'At least one where both of us have our eyes open.' },
  { id: 'explore', title: 'Explore Pekanbaru', description: "See a part of the city that isn't the hotel lobby." },
  { id: 'quality-time', title: 'Quality Time', description: 'Phones down. Yes, both of us.' },
  { id: 'last-day', title: 'Last Day Memory', description: 'Do one thing worth talking about on the flight home.' },
]

export type Badge = {
  id: string
  title: string
  /** Number of completed quests needed to unlock */
  needs: number
  caption: string
}

export const badges: Badge[] = [
  { id: 'rookie', title: 'Rookie', needs: 1, caption: 'Started. Barely.' },
  { id: 'halfway', title: 'Halfway Hero', needs: 3, caption: 'Pablo noticed.' },
  { id: 'approved', title: 'Pablo Approved', needs: 6, caption: 'Highest honor. Do not frame it.' },
]

/** What Pablo says depending on progress (0–6 done). */
export function pabloQuestLine(done: number, total: number): string {
  if (done === 0) return 'Your assignments. Try not to disappoint me.'
  if (done >= total) return 'All done. Fine. I am proud. Let\'s not make it weird.'
  if (done === total - 1) return 'One left. Don\'t choke now.'
  if (done >= Math.ceil(total / 2)) return 'Halfway there. I am cautiously impressed.'
  return 'A start. I have seen worse.'
}
