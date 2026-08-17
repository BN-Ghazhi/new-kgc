import type { Testimony } from "@/types";

/**
 * TESTIMONIES — currently PLACEHOLDER data (see the warning below).
 *
 * The Testimonies page shows a polished empty state whenever this array is
 * empty, so emptying it again is always a safe fallback.
 *
 * SHAPE OF A VERIFIED TESTIMONY
 * -----------------------------------
 * Add a new object to the array following the `Testimony` type, e.g.:
 *
 * {
 *   id: "t1",
 *   name: "Verified name, or omit and set isAnonymous: true",
 *   excerpt: "A short, verified, consented quote.",
 *   fullText: "The full verified, consented testimony.",
 *   isAnonymous: false,
 *   dateSubmitted: "2026-04-12",
 * }
 *
 * Only add a testimony once it has been verified and the submitter has
 * consented to publication. Do not invent any of these fields.
 */
/**
 * ⚠️ PLACEHOLDER CONTENT — REPLACE BEFORE LAUNCH ⚠️
 *
 * These are NOT real testimonies. No one has given these accounts and no one
 * has consented to publication — they exist only so the testimonies page and
 * homepage carousel can be reviewed with content in place.
 *
 * Because a testimony is a statement attributed to a real person, every entry
 * below is deliberately marked `isAnonymous: true` and labelled "Sample
 * testimony" rather than carrying an invented name. Publishing a fabricated
 * account under a real or invented member's name would misrepresent them.
 *
 * TO REPLACE: delete every entry here and add only testimonies that have been
 * submitted, verified, and explicitly consented to for publication. The page
 * falls back to a polished empty state whenever this array is empty.
 */
export const testimonies: Testimony[] = [
  {
    id: "placeholder-1",
    name: "Sample testimony (placeholder)",
    excerpt:
      "[PLACEHOLDER — not a real testimony] Sample text showing how a short testimony excerpt appears in the card and carousel layout.",
    fullText:
      "[PLACEHOLDER — not a real testimony. Replace with a verified, consented submission.] This paragraph exists to show how a longer testimony renders on the testimonies page, including line length and spacing across a few sentences of body copy. Nothing here reflects an actual account from any member of Kingdom Grace Chapel.",
    isAnonymous: true,
    dateSubmitted: "2026-01-01",
  },
  {
    id: "placeholder-2",
    name: "Sample testimony (placeholder)",
    excerpt:
      "[PLACEHOLDER — not a real testimony] A second sample excerpt, useful for checking how multiple cards sit together in the grid.",
    fullText:
      "[PLACEHOLDER — not a real testimony. Replace with a verified, consented submission.] A second sample entry so the layout can be reviewed with more than one record present — column balance, card heights and the carousel's paging behaviour.",
    isAnonymous: true,
    dateSubmitted: "2026-01-01",
  },
  {
    id: "placeholder-3",
    name: "Sample testimony (placeholder)",
    excerpt:
      "[PLACEHOLDER — not a real testimony] A third sample excerpt, included so odd-numbered grid layouts can be checked.",
    fullText:
      "[PLACEHOLDER — not a real testimony. Replace with a verified, consented submission.] A third sample entry, present so the grid can be reviewed with an odd number of records and the final row's alignment confirmed.",
    isAnonymous: true,
    dateSubmitted: "2026-01-01",
  },
];
