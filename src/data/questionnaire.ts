/**
 * ============================================================
 *  BEFORE YOU ARRIVE — questionnaire content.
 * ============================================================
 *
 *  If you use the Google Form pre-fill option, the `value` of each option
 *  must match the option text in your Google Form EXACTLY
 *  (same spelling, same capitals, same punctuation).
 */

export type Option = { value: string; hint: string }

export const moodQuestion = {
  title: "What's your mood for this trip?",
  options: [
    { value: 'Relaxing and cozy', hint: 'Slow mornings. Zero alarms.' },
    { value: 'Fun and adventurous', hint: 'Say yes first, think later.' },
    { value: 'Romantic date', hint: 'Nice dinners. Dressing up. The works.' },
    { value: 'A little bit of everything', hint: "Can't decide. Respect." },
  ] satisfies Option[],
}

export const foodQuestion = {
  title: 'What kind of food would you like to eat?',
  options: [
    { value: 'Local Indonesian food', hint: 'Pekanbaru has opinions about food.' },
    { value: 'Cafe and dessert', hint: 'Sugar counts as a food group.' },
    { value: 'Japanese / Korean food', hint: 'Ramen, bibimbap, the classics.' },
    { value: 'Anything delicious!', hint: "Pablo's favorite answer." },
  ] satisfies Option[],
}

export const activitiesQuestion = {
  title: "Choose THREE things you'd love to do",
  pick: 3,
  options: [
    'Explore cute cafes',
    'Try local Pekanbaru food',
    'Watch a movie together',
    'Go shopping',
    'Take cute pictures together',
    'Enjoy sunset together',
    'Try something new',
    'Spend quality time indoors',
  ],
}

export const extraQuestion = {
  title: "Is there anything else you'd like to do?",
  placeholder: 'Requests, wishes, complaints about Pablo…',
}
