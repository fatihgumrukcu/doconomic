export const siteConfig = {
  name: "Doconomic",
  description: "AI-powered document intelligence platform.",
  url: "https://doconomic.com",
  ogImage: "https://doconomic.com/og.png",
  links: {
    twitter: "https://twitter.com/doconomic",
    github: "https://github.com/doconomic",
  },
} as const;

export type SiteConfig = typeof siteConfig;
