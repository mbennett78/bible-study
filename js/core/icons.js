// The microphone and speaker, drawn as simple lines (original art). They take the color of the
// button or words around them, so they match every look, and their size from the text size.
const line = (body, cls = "") =>
  `<svg class="ico${cls ? ` ${cls}` : ""}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const HORN = `<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>`;
export const MIC = line(
  `<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>`,
);
export const SPEAKER = line(`${HORN}<path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/>`);
export const SPEAKER_ON = line(`${HORN}<path d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>`);
export const SPEAKER_OFF = line(`${HORN}<path d="m16 9.5 5 5m0-5-5 5"/>`);
// The study buddy talking.
export const TALK_ICON = `<svg class="talk-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M40 20c10 1 18 8 18 17 0 4-1.5 7.5-4 10.5l2 7-8-3c-2.5 1-5 1.5-8 1.5-8 0-15-4-17.5-10" class="ti-back"/><path d="M27 8C15 8 6 16 6 26c0 4.5 2 8.5 5 11.5L8 46l10-4c3 1.3 6 2 9 2 12 0 21-8 21-18S39 8 27 8z" class="ti-front"/><circle cx="17" cy="26" r="3" class="ti-dot"/><circle cx="27" cy="26" r="3" class="ti-dot"/><circle cx="37" cy="26" r="3" class="ti-dot"/></svg>`;
