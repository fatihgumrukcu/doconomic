export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  auth: {
    login: "/login",
    register: "/register",
    forgotPassword: "/forgot-password",
  },
  tools: {
    pdf: "/tools/pdf",
    ocr: "/tools/ocr",
    summarize: "/tools/summarize",
    chat: "/tools/chat",
    export: "/tools/export",
    scrape: "/tools/scrape",
  },
  settings: {
    root: "/settings",
    profile: "/settings/profile",
    billing: "/settings/billing",
    team: "/settings/team",
  },
} as const;
