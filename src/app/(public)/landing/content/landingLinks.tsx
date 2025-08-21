import React from "react";

export const ROUTES = {
  signIn: "/sign-in",
  signUp: "/sign-up",
  dashboard: "/dashboards/welcome",
} as const;

export type Locale = "EN" | "FR";

export interface I18nText {
  EN: string;
  FR: string;
}

export interface ResourceLink {
  key: string;
  href: string;
  icon: React.ReactNode;
  label: I18nText;
  desc: I18nText;
  external?: boolean;
}

export const FOOTER_RESOURCES: ResourceLink[] = [
  {
    key: "Official-website",
    href: "https://www.sante.gov.ma/Pages/Accueil.aspx",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M3 5c0-1.1 3.6-2 9-2s9 .9 9 2-3.6 2-9 2-9-.9-9-2Zm0 7c0-1.1 3.6-2 9-2s9 .9 9 2m-18 0c0 1.1 3.6 2 9 2s9-.9 9-2m-18 0v7c0 1.1 3.6 2 9 2s9-.9 9-2v-7" />
      </svg>
    ),
    label: { EN: "Official website", FR: "Site web Officiel" },
    desc: {
      EN: "The official website of the Ministry of Health and Social Protection.",
      FR: "Le site web officiel du Ministère de la Santé et de la Protection Sociale.",
    },
  },
  {
    key: "facebook",
    href: "https://web.facebook.com/msps.gov.ma/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-2.9h2.2V9.3c0-2.2 1.3-3.4 3.3-3.4.95 0 1.95.17 1.95.17v2.1h-1.08c-1.07 0-1.4.66-1.4 1.34v1.6h2.38l-.38 2.9h-2v7A10 10 0 0022 12z" />
      </svg>
    ),
    label: { EN: "Facebook", FR: "Facebook" },
    desc: {
      EN: "Follow us on Facebook for updates.",
      FR: "Suivez-nous sur Facebook pour les mises à jour.",
    },
    external: true,
  },
  {
    key: "twitter",
    href: "https://x.com/msps_gov_ma",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22.46 5.924c-.793.352-1.646.59-2.542.698a4.48 4.48 0 0 0 1.963-2.475 8.93 8.93 0 0 1-2.828 1.082A4.48 4.48 0 0 0 16.11 4c-2.485 0-4.5 2.014-4.5 4.5 0 .353.04.697.116 1.027C7.728 9.37 4.1 7.575 1.67 4.95a4.48 4.48 0 0 0-.61 2.263c0 1.563.796 2.944 2.008 3.755a4.48 4.48 0 0 1-2.037-.563v.057c0 2.183 1.553 4.005 3.617 4.422a4.52 4.52 0 0 1-2.03.077c.573 1.788 2.236 3.09 4.205 3.125A9.01 9.01 0 0 1 2 19.54a12.73 12.73 0 0 0 6.92 2.03c8.302 0 12.846-6.876 12.846-12.846 0-.196-.004-.392-.013-.586A9.22 9.22 0 0 0 24 4.59a8.97 8.97 0 0 1-2.54.697z" />
      </svg>
    ),
    label: { EN: "Twitter", FR: "Twitter" },
    desc: {
      EN: "Follow us on Twitter for updates.",
      FR: "Suivez-nous sur Twitter pour les mises à jour.",
    },
    external: true,
  },
];

export interface LegalLink {
  key: string;
  href: string;
  label: I18nText;
}

export const LEGAL_LINKS: LegalLink[] = [
  {
    key: "privacy",
    href: "#",
    label: { EN: "Privacy Policy", FR: "Politique de confidentialité" },
  },
  {
    key: "imprint",
    href: "#",
    label: { EN: "Legal Notice", FR: "Mentions légales" },
  },
  {
    key: "sitemap",
    href: "#",
    label: { EN: "Sitemap", FR: "Plan du site" },
  },
];
