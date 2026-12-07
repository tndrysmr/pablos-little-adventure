/**
 * ============================================================
 *  PABLO'S LITTLE ADVENTURE — main configuration
 *  Edit this file to fill in your real details.
 *  No component code needs to change.
 * ============================================================
 *
 *  ⚠️ PRIVACY
 *  This website is public to anyone who has the link.
 *  - Never put ticket PDFs or hotel vouchers inside this project
 *    (not in /public, not in /src). They would become public.
 *  - Upload them to Google Drive, set sharing to "Restricted" and
 *    add only her email, then paste the link here.
 *  - Don't type booking codes / PNR / ID numbers into the
 *    `details` fields below. Those fields are shown on the page.
 */

export type DetailRow = { label: string; value: string }

export type TravelDocument = {
  /**
   * Link that opens the document. Either:
   *  - a Google Drive FILE link (https://drive.google.com/file/d/FILE_ID/view)
   *    → shows "Open" + "Download" buttons, or
   *  - a Google Drive FOLDER link (https://drive.google.com/drive/folders/ID)
   *    → shows one "Open" button; she downloads from inside the folder.
   * Leave empty "" to show the "Coming soon" state.
   */
  openUrl: string
  /**
   * Optional direct download link. If left empty and `openUrl` is a
   * Google Drive file link, a download link is generated automatically.
   */
  downloadUrl: string
  /** Rows shown on the card. Keep them non-sensitive. */
  details: DetailRow[]
}

export const config = {
  trip: {
    title: "Pablo's Little Adventure",
    subtitle: 'Our Pekanbaru Days ♡',
    dateLabel: 'December 11–13, 2026',
    /** Countdown target. Pekanbaru time = WIB (UTC+7). Change the time to her landing time if you like. */
    start: '2026-12-11T00:00:00+07:00',
    /** End of the last day. */
    end: '2026-12-13T23:59:59+07:00',
  },

  people: {
    /** Her name or nickname. Used in the letter greeting. Leave "" to use "Hey you". */
    her: '',
    /** Your name, used to sign the letter. */
    me: 'Jordan',
  },

  documents: {
    flight: {
      openUrl: 'https://drive.google.com/drive/folders/1MJm9Y19zjjL6wTO8f2smhmQs0Pq2fwkf',
      downloadUrl: '',
      details: [
        { label: 'Airline', value: '[TBA]' },
        { label: 'Flight', value: '[TBA]' },
        { label: 'Departs', value: '[City · time TBA]' },
        { label: 'Arrives', value: 'Pekanbaru · [time TBA]' },
      ],
    } satisfies TravelDocument,

    hotel: {
      openUrl: 'https://drive.google.com/drive/folders/1MJm9Y19zjjL6wTO8f2smhmQs0Pq2fwkf',
      downloadUrl: '',
      details: [
        { label: 'Hotel', value: '[Hotel name TBA]' },
        { label: 'Area', value: 'Pekanbaru · [area TBA]' },
        { label: 'Check-in', value: 'Fri, 11 Dec 2026 · [time TBA]' },
        { label: 'Check-out', value: 'Sun, 13 Dec 2026 · [time TBA]' },
      ],
    } satisfies TravelDocument,
  },

  /**
   * QUESTIONNAIRE SUBMISSION
   * The cute questionnaire runs on the website. Her answers are then
   * delivered through ONE OR MORE of these channels. Fill at least one.
   * If all are empty, the site shows a friendly "not connected yet" note.
   */
  questionnaire: {
    /**
     * Option A (recommended): Google Form with pre-filled answers.
     * She taps the button, the form opens with everything filled in,
     * she presses Submit, and responses land in your Google Form / Sheet.
     * Setup steps are in README.md ("Connect the questionnaire").
     */
    googleForm: {
      /** e.g. https://docs.google.com/forms/d/e/XXXXXXXX/viewform */
      viewUrl: '',
      /** Entry IDs from the form's "Get pre-filled link", e.g. 'entry.123456789' */
      entries: {
        mood: '',
        food: '',
        activities: '',
        extra: '',
      },
    },

    /** Option B: WhatsApp. International format, digits only, e.g. '6281234567890'. */
    whatsappNumber: '6282297615725',

    /**
     * Option C: any external form (Tally, Google Forms, etc.) without pre-fill.
     * Shown as an "Open the form" button.
     */
    externalFormUrl: '',

    /**
     * Optional: embed URL of a form (e.g. Tally embed link or Google Form
     * link ending in ?embedded=true). Shown as an expandable embedded form.
     */
    embedUrl: '',
  },

  /**
   * THE LETTER (Section "A Little Message For You").
   * Draft text — rewrite it in your own words. Each string is one paragraph.
   */
  message: {
    /**
     * The envelope stays locked until this moment (Pekanbaru time, WIB).
     * Default: Wednesday 9 Dec 2026, 21:30 — two days before she flies.
     * Set to '' to remove the lock.
     * Note: this is a playful lock, not real security. Someone who digs into
     * the page code, or changes their phone's clock, could get around it.
     */
    unlockAt: '2026-12-09T21:30:00+07:00',
    /** First line of the letter. Leave '' to use "Hey <her name>," or "Hey you,". */
    greeting: 'sengggggg',
    paragraphs: [
      'so this is actually happening, UNREAALLLL!!!, after months of video calls, "have you eaten?" texts, and saying "soon" a little too oftenn',
      'i dont need these three days to be perfect, just want them to be ourss',
      'makasi ya sayangg, see u soonnn!!!',
    ],
    /** Optional extra closing line in pink handwriting. Leave '' to hide it. */
    closing: '',
  },
}
