/**
 * ============================================================
 *  PABLO'S REACTIONS — what he says when someone taps him.
 *  Add or edit lines freely.
 * ============================================================
 */
import type { PabloExpression } from '../components/Pablo'

export type PokeLine = { text: string; expression: PabloExpression }

export const pokeLines: PokeLine[] = [
  { text: "I'm working.", expression: 'idle' },
  { text: "That's my face.", expression: 'idle' },
  { text: 'Do you poke all your supervisors?', expression: 'idle' },
  { text: 'I was napping. Professionally.', expression: 'sleepy' },
  { text: "Okay, that one tickled. Don't tell anyone.", expression: 'excited' },
  { text: "One more tap and I'm filing a complaint.", expression: 'idle' },
  { text: 'This is not in the itinerary.', expression: 'idle' },
  { text: '...fine, that was nice. Once.', expression: 'happy' },
  { text: 'Pablo is currently unavailable. Please leave a message.', expression: 'sleepy' },
  { text: 'Personal space. Look it up.', expression: 'excited' },
]

/** Shown after 10 quick taps in a row. */
export const pokeFinale: PokeLine = {
  text: "Fine. You win. Here's a heart. Now leave me alone.",
  expression: 'heart',
}

/** How many quick taps in a row unlock the finale. */
export const POKES_FOR_FINALE = 10
