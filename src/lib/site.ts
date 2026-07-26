/**
 * Single source of truth for site identity, used by the sitemap, robots,
 * structured data, and Open Graph metadata.
 *
 * IMPORTANT: set NEXT_PUBLIC_SITE_URL (or edit the fallback below) to the
 * real production domain before going live. Every canonical URL, sitemap
 * entry, and schema.org block derives from it.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://helioxsolutions.com"
).replace(/\/$/, "")

export const SITE_NAME = "Heliox Solutions"

export const SITE_TAGLINE = "AI That Gets Real Work Done"

export const SITE_DESCRIPTION =
  "Heliox Solutions is an applied AI studio. 40+ AI specialists building custom AI systems, automations, and assistants — trained on your data, private by design, live in weeks."

export const CONTACT_EMAIL = "HelioxSolutions@protonmail.com"

export const TEAM_EMAIL = "hadiabbas.tech@gmail.com"
