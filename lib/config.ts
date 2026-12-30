// Single place for every link and contact used across the site.
// Override per environment in Vercel (Settings > Environment Variables).
export const SITE = {
  name: "LiftON",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lifton.app",
  tagline: "Gym workout planner & AI meal scanner",
  description:
    "LiftON Gym is your gym coach: it plans every workout, tells you how much to lift each set, tracks calories with a meal scan and shows your progress. Free on iPhone.",
  // Real App Store page. Once the AppsFlyer OneLink exists, set NEXT_PUBLIC_APP_STORE_URL to it in Vercel.
  appStore:
    process.env.NEXT_PUBLIC_APP_STORE_URL ??
    "https://apps.apple.com/us/app/lifton-gym-workout-planner/id6760906651",
  appStoreId: "6760906651",
  // AppsFlyer OneLink: counts installs from the website. Override per environment if it ever changes.
  oneLink: process.env.NEXT_PUBLIC_ONELINK_URL ?? "https://lifton.onelink.me/vPVK/web",
  // Support bot (visitors message the team, replies come back through the bot).
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/LiftONSupportBot",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@lifton.app",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "",
};

/** Download link with attribution: pid = media source, c = which button was clicked. */
export function storeLink(where: string) {
  if (!SITE.oneLink) return SITE.appStore;
  const u = new URL(SITE.oneLink);
  // Use the long OneLink (template id only). A short link like /vPVK/web keeps its own saved
  // media source + campaign ("LiftON Website" / "web_untagged") and ignores our pid/c.
  const templateId = u.pathname.split("/").filter(Boolean)[0];
  u.pathname = `/${templateId}`;
  u.search = "";
  u.searchParams.set("pid", "website");
  u.searchParams.set("c", where);
  return u.toString();
}

/** Byline for blog posts. Set name/role/bio to a real person (the founder) for stronger trust signals in Google and AI search. */
export const BLOG_AUTHOR = {
  name: process.env.NEXT_PUBLIC_BLOG_AUTHOR ?? "Ronald",
  role: process.env.NEXT_PUBLIC_BLOG_AUTHOR_ROLE ?? "Founder of LiftON · 5 years lifting",
  bio:
    process.env.NEXT_PUBLIC_BLOG_AUTHOR_BIO ??
    "I've been lifting for 5 years and spent too many of them on random workouts that went nowhere. I built LiftON to fix that: a gym coach in your pocket that plans every workout and tells you what to lift each set.",
  isPerson: true,
};
