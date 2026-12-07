/**
 * ============================================================
 *  ITINERARY — edit freely.
 *  Add, remove, or reorder activities. Components update automatically.
 * ============================================================
 *
 *  Everything below is a DRAFT placeholder. Replace [bracketed] parts
 *  with real places after reviewing her questionnaire answers.
 *
 *  Fields:
 *   time         Free text: "14:00", "Afternoon", "After lunch"…
 *   title        Activity name
 *   location     Place name (shown with a pin icon)
 *   description  One or two short lines
 *   notes        Optional — shown as a handwritten note
 *   locationUrl  Optional — Google Maps link, shows a "View Location" button
 *   tentative    Optional — true shows a small "TBC" stamp
 *   icon         Optional — one of the IconName values below
 */

export type IconName =
  | 'plane'
  | 'hotel'
  | 'food'
  | 'coffee'
  | 'camera'
  | 'walk'
  | 'sunset'
  | 'shopping'
  | 'movie'
  | 'heart'
  | 'sleep'

export type Activity = {
  time: string
  title: string
  location: string
  description: string
  notes?: string
  locationUrl?: string
  tentative?: boolean
  icon?: IconName
}

export type Day = {
  id: string
  label: string
  /** ISO date (YYYY-MM-DD), used to auto-select today's tab during the trip */
  date: string
  theme: string
  /** Optional Pablo comment shown on the live "Today" card during the trip */
  pabloNote?: string
  activities: Activity[]
}

export const itinerary: Day[] = [
  {
    id: 'day-1',
    label: 'Day 1',
    date: '2026-12-11',
    theme: 'The Long-Awaited Reunion',
    pabloNote: "The human is at work until 7. Until then, I'm in charge.",
    activities: [
      {
        time: '07:00',
        title: 'Airport pickup',
        location: 'Pekanbaru airport · arrivals',
        description: 'Hug first, luggage later. Then the human has to go to work. Tragic.',
        notes: "If the flight's late, Grab straight to the hotel. We'll meet later.",
        icon: 'plane',
      },
      {
        time: '07:45',
        title: 'Check in & sleep',
        location: '[Hotel name — see voucher]',
        description: 'You woke up at 3 a.m. Pablo insists on a nap. This is not negotiable.',
        icon: 'sleep',
      },
      {
        time: '13:00',
        title: 'Brunch & coffee at Bean There',
        location: 'Bean There All Day · Jl. Soekarno-Hatta',
        description: "Late brunch after the big nap. Grab there, order whatever, it's on the human.",
        notes: 'Table reserved by the human. Allegedly.',
        locationUrl: 'https://www.google.com/maps/search/?api=1&query=Bean%20There%20All%20Day&query_place_id=ChIJwav60_-r1TERhysyx0ISpDg',
        icon: 'coffee',
      },
      {
        time: 'Afternoon',
        title: 'Me time',
        location: '[Place TBA]',
        description: 'The human is at work until 7. Pablo is in charge. Rest, wander, or do absolutely nothing.',
        tentative: true,
        icon: 'heart',
      },
      {
        time: '19:30',
        title: 'Dinner at Koikoi',
        location: 'Koikoi Coffee & Eatery · Jl. Soekarno-Hatta',
        description: 'Koi pond, good food, and finally the human, fresh out of the office.',
        locationUrl: 'https://www.google.com/maps/search/?api=1&query=Koikoi%20Coffee%20%26%20Eatery&query_place_id=ChIJa2o6Rvqr1TER_JxXfsVTtRU',
        icon: 'food',
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    date: '2026-12-12',
    theme: 'Our Little Adventure',
    pabloNote: 'Full day together. Try to keep up.',
    activities: [
      {
        time: 'Morning',
        title: 'Slow breakfast',
        location: '[Place TBA]',
        description: 'No alarms before 8. That is a rule, not a suggestion.',
        tentative: true,
        icon: 'coffee',
      },
      {
        time: '11:00',
        title: 'Celupin Cat Cafe',
        location: 'Celupin Cat Cafe · Jl. Garuda',
        description: 'Cats. Real ones. Pablo is pretending not to be jealous.',
        notes: 'Opens at 11. Pablo will not be attending.',
        locationUrl: 'https://www.google.com/maps/search/?api=1&query=Celupin%20Cat%20Cafe&query_place_id=ChIJJXu1hsqr1TERyHc_CEF0oV4',
        icon: 'heart',
      },
      {
        time: '13:00',
        title: 'Lunch: Bakmi Mas Gong',
        location: 'Mie Ayam Sahabat Mas Gong · Jl. Bayan, Sukajadi',
        description: 'Mie ayam, bakso, crunchy pangsit. The cat cafe only does bread, so this is the real lunch.',
        notes: "Closed on Sundays, so it's today or never.",
        locationUrl: 'https://www.google.com/maps/search/?api=1&query=Mie%20Ayam%20Sahabat%20Mas%20Gong&query_place_id=ChIJh1yOQgCv1TERhtF-ycOCW0U',
        icon: 'food',
      },
      {
        time: 'Afternoon',
        title: 'Something fun',
        location: '[Place TBA]',
        description: 'To be decided after Pablo reads your answers.',
        tentative: true,
        icon: 'camera',
      },
      {
        time: 'Evening',
        title: 'Sunset, then dinner',
        location: '[Place TBA]',
        description: 'Weather permitting. Pablo cannot control the sky. Yet.',
        tentative: true,
        icon: 'sunset',
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    date: '2026-12-13',
    theme: 'One More Day Together',
    pabloNote: 'Last day. Flight at 19:00. I am fine. Totally fine.',
    activities: [
      {
        time: 'Morning',
        title: 'Lazy breakfast & pack',
        location: '[Hotel name — see voucher]',
        description: 'Pack slowly. Leave nothing behind. Except maybe Pablo.',
        icon: 'hotel',
      },
      {
        time: 'Late morning',
        title: 'Souvenir run',
        location: '[Place TBA]',
        description: 'Snacks for the people back home. And for the flight. Mostly the flight.',
        tentative: true,
        icon: 'shopping',
      },
      {
        time: 'Lunch',
        title: 'Last meal (of this trip)',
        location: '[Place TBA]',
        description: 'Your pick. No complaints allowed from the other party.',
        tentative: true,
        icon: 'food',
      },
      {
        time: '17:00',
        title: 'Airport drop-off',
        location: 'Pekanbaru airport · departures',
        description: 'Flight at 19:00. The least fun part. We will keep it short.',
        icon: 'plane',
      },
    ],
  },
]
