/**
 * The company's public profiles. Fill in a link and it appears in the footer
 * and in the Organization details search engines and AI answers read
 * (schema.org sameAs). Leave a link empty to hide it.
 */
export const SOCIAL: { name: "LinkedIn" | "X" | "GitHub" | "YouTube" | "Instagram"; href: string }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/113330158/" },
  { name: "X", href: "" },
  { name: "GitHub", href: "" },
  { name: "YouTube", href: "" },
  { name: "Instagram", href: "" },
];

/** Only the profiles that have a link. */
export const socialLinks = SOCIAL.filter((s) => s.href.length > 0);
