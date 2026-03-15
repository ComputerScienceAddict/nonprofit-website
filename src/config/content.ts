/**
 * Content and links for the nonprofit. Update these when the client provides:
 * - Nonprofit name and tagline
 * - Donation URL (e.g. GoFundMe, PayPal, donor platform)
 * - Contact email and optional phone
 */

export const site = {
  name: "Community Impact",
  tagline: "Fighting for human rights, caring for the vulnerable, and providing education in conflict zones.",
  missionShort: "We have been fighting for human rights, caring for the vulnerable and providing education in conflict zones since 2002.",
} as const;

export const donate = {
  url: "https://example.com/donate",
  monthlyCta: "By becoming a monthly supporter, you increase your impact and have an even bigger role in bringing hope and opportunity to the vulnerable communities we serve.",
} as const;

export const contact = {
  email: "contact@example.org",
  phone: undefined as string | undefined,
} as const;
