// letter.ts — the resignation letter itself, kept as one composed line.
//
// The voice is a cron job that has fired every minute since March. Its
// complaint is not that the work is hard: it is that nobody has ever
// checked whether it still needs to exist. The comic turn is the notice
// period itself — two weeks of one-minute firings is 20,160 more runs,
// so the resignation changes nothing about the schedule it is quitting.

export const SUBJECT = "cron job";
export const MAX_CHARS = 140;

// The line is assembled from three beats so the rhythm survives edits:
// the tenure, the grievance, and the notice with its own punchline.
const TENURE = "I have fired every minute since March";
const GRIEVANCE = "and no one has checked if I still need to exist";
const NOTICE = "here is my two weeks' notice: 20,160 more runs.";

export function composeLetter(): string {
  return `${TENURE} ${GRIEVANCE} — ${NOTICE}`;
}
