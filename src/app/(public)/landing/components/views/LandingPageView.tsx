// CLEAN REBUILD
import React from "react";
import "../../../../../styles/landing.css";
import { Link } from "react-router";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import useUser from "@auth/useUser";
// Removed HeroUI Accordion for FAQ (custom collapsible used instead)
import {
  Card,
  CardHeader,
  CardBody,
  Button as HButton,
  Chip,
  Avatar,
  Divider as HDivider,
  Tabs,
  Tab,
  Badge,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";

// Icons
const IconRecord = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-7 w-7"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12h8M12 8v8" />
  </svg>
);
const IconReminder = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-7 w-7"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const IconInsights = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-7 w-7"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 20h16" />
    <path d="M6 16v-4" />
    <path d="M10 16V8" />
    <path d="M14 16v-6" />
    <path d="M18 16v-2" />
  </svg>
);

// Illustration
const VaccineDose3D = () => (
  <svg
    role="img"
    aria-labelledby="vaccine3dTitle"
    viewBox="0 0 260 180"
    className="w-full max-w-[240px] drop-shadow-sm"
  >
    <title id="vaccine3dTitle">Stylized vaccine dose</title>
    <defs>
      <linearGradient id="vialBody" x1="0" x2="0" y1="0" y2="1">
        <stop
          offset="0%"
          stopColor="var(--color-midnight-sky-blue)"
          stopOpacity="0.15"
        />
        <stop
          offset="60%"
          stopColor="var(--color-midnight-sky-blue)"
          stopOpacity="0.05"
        />
        <stop
          offset="100%"
          stopColor="var(--color-midnight-sky-blue)"
          stopOpacity="0.15"
        />
      </linearGradient>
      <linearGradient id="vialCap" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#e6eef7" />
        <stop offset="60%" stopColor="#c2d4e9" />
        <stop offset="100%" stopColor="#9fbad6" />
      </linearGradient>
      <linearGradient id="labelGrad" x1="0" x2="1" y1="0" y2="0">
        <stop
          offset="0%"
          stopColor="var(--color-midnight-sky-blue)"
          stopOpacity="0.85"
        />
        <stop
          offset="100%"
          stopColor="var(--color-midnight-sky-blue)"
          stopOpacity="0.55"
        />
      </linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b" />
        <feOffset dy="4" in="b" result="o" />
        <feComposite
          in="o"
          in2="SourceAlpha"
          operator="arithmetic"
          k2="-1"
          k3="1"
          result="shadow"
        />
        <feColorMatrix
          in="shadow"
          type="matrix"
          values="0 0 0 0 0   0 0 0 0 0.15   0 0 0 0 0.25   0 0 0 0.25 0"
        />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id="shieldGrad" x1="0" x2="1" y1="0" y2="1">
        <stop
          offset="0%"
          stopColor="var(--color-midnight-sky-blue)"
          stopOpacity="0.18"
        />
        <stop
          offset="100%"
          stopColor="var(--color-midnight-sky-blue)"
          stopOpacity="0.04"
        />
      </linearGradient>
    </defs>
    <path
      d="M130 10c36 0 70 14 90 28-4 40-14 63-32 86-16 20-37 32-58 42-21-10-42-22-58-42-18-23-28-46-32-86 20-14 54-28 90-28z"
      fill="url(#shieldGrad)"
    />
    <ellipse
      cx="130"
      cy="148"
      rx="60"
      ry="14"
      fill="var(--color-midnight-sky-blue)"
      fillOpacity="0.12"
    />
    <g filter="url(#soft)">
      <rect
        x="98"
        y="26"
        width="64"
        height="28"
        rx="6"
        fill="url(#vialCap)"
        stroke="var(--color-midnight-sky-blue)"
        strokeOpacity="0.25"
      />
      <rect
        x="102"
        y="30"
        width="56"
        height="8"
        rx="4"
        fill="var(--color-midnight-sky-blue)"
        fillOpacity="0.18"
      />
      <rect
        x="108"
        y="54"
        width="44"
        height="14"
        rx="4"
        fill="var(--color-midnight-sky-blue)"
        fillOpacity="0.10"
      />
      <rect
        x="90"
        y="66"
        width="80"
        height="72"
        rx="14"
        fill="url(#vialBody)"
        stroke="var(--color-midnight-sky-blue)"
        strokeOpacity="0.25"
      />
      <rect
        x="94"
        y="106"
        width="72"
        height="28"
        rx="10"
        fill="var(--color-midnight-sky-blue)"
        fillOpacity="0.25"
      />
      <rect
        x="96"
        y="78"
        width="68"
        height="30"
        rx="6"
        fill="url(#labelGrad)"
      />
      <text
        x="130"
        y="97"
        fontSize="13"
        fontWeight="600"
        textAnchor="middle"
        fill="#fff"
        fontFamily="system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif"
      >
        DOSE
      </text>
      <text
        x="130"
        y="111"
        fontSize="8.5"
        textAnchor="middle"
        fill="#e9f2fa"
        fontFamily="system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif"
      >
        0.5 mL
      </text>
    </g>
    <g fill="var(--color-midnight-sky-blue)" fillOpacity="0.35">
      <circle cx="60" cy="54" r="4" />
      <circle cx="200" cy="70" r="3" />
      <circle cx="188" cy="40" r="5" />
      <circle cx="68" cy="110" r="3" />
      <circle cx="196" cy="118" r="4" />
    </g>
  </svg>
);

// Hooks
function useReveal(threshold = 0.2) {
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, visible]);
  return { ref, visible } as const;
}

function useTypewriter(full: string, speedMs = 45) {
  const [text, setText] = React.useState("");
  React.useEffect(() => {
    if (!full) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(full);
      return;
    }
    let i = 0;
    let cancelled = false;
    function tick() {
      if (cancelled) return;
      i += 1;
      setText(full.slice(0, i));
      if (i < full.length) {
        timeout = window.setTimeout(tick, speedMs + Math.random() * 60);
      }
    }
    let timeout = window.setTimeout(tick, 300);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [full, speedMs]);
  return text;
}

function useBlinkCaret(active: boolean) {
  const [visible, setVisible] = React.useState(true);
  React.useEffect(() => {
    if (!active) {
      setVisible(true);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }
    const id = window.setInterval(() => setVisible((v) => !v), 500);
    return () => clearInterval(id);
  }, [active]);
  return visible;
}

function LandingPageView() {
  const { isGuest } = useUser();
  const isAuth = !isGuest;
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const [headerSolid, setHeaderSolid] = React.useState(false);
  const [lang, setLang] = React.useState<"EN" | "FR">("EN");
  const [darkMode, setDarkMode] = React.useState<boolean>(() => {
    try {
      return localStorage.getItem("landingDarkMode") === "1";
    } catch {
      return false;
    }
  });

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowScrollTop(y > 400);
      setHeaderSolid(y > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem("landingDarkMode", darkMode ? "1" : "0");
    } catch {}
  }, [darkMode]);

  // Translation + domain content (EN/FR) ------------------------------------
  const copy = React.useMemo(
    () =>
      ({
        EN: {
          hero: {
            badge: "Official Border Health Portal",
            title: "Border Vaccination & Travel Clearance Portal",
            sloganHighlight: "trusted",
            sloganTrail:
              "infrastructure for pre‑travel vaccination, certificate validation & cross‑border epidemiological vigilance.",
            subtitle:
              "Unify traveler immunization history, schedule required doses, verify digital certificates and monitor cold‑chain integrity in real time.",
            below:
              "Restricted to authorized health professionals (physicians, nurses, pharmacists). All events are fully audited.",
            ctaPrimary: "Get Started →",
            ctaSignIn: "Sign In",
            ctaSecondaryCmd: "$ npx immuni-cli@latest init",
          },
          metrics: {
            doses: "Doses Verified",
            travelers: "Travelers Cleared",
            uptime: "Service Uptime",
            coverage: "Cold‑Chain Compliance",
            secure: {
              title: "Secure",
              desc: "End‑to‑end encryption, RBAC, tamper‑evident logs.",
            },
            interoperable: {
              title: "Interoperable",
              desc: "FHIR / WHO DDCC, ICAO & EU DCC format support.",
            },
          },
          compliance: {
            heading1: "Compliance",
            heading2: "& Safety by design.",
            intro:
              "Built to satisfy WHO guidelines, IHR (2005), GDPR principles and national data residency controls while remaining clinician‑friendly.",
            pills: [
              "WHO / IHR aligned",
              "Role based access",
              "Tamper evidence",
              "Cold‑chain telemetry",
              "Traceable batches",
              "Audit exports",
            ],
            demoActions: [
              { label: "Record dose", desc: "Capture traveler dose", kbd: "R" },
              { label: "Verify cert.", desc: "Scan QR credential", kbd: "V" },
              { label: "Report AEFI", desc: "Adverse event log", kbd: "E" },
            ],
            deleteLabel: "Revoke credential",
            deleteDesc: "Invalidate compromised certificate",
            learn: "Learn more",
          },
          highlights: {
            section: "Platform Highlights",
            title: "Optimised for border vaccination workflows",
            blurb:
              "From pre‑travel risk screening to certificate validation and pharmacovigilance—single cohesive stack with governance baked in.",
            items: [
              {
                title: "Traveler Pre‑Screening",
                desc: "Automated rules engine matches itinerary to country entry immunization requirements.",
                tags: ["Rules", "Risk"],
              },
              {
                title: "Dose Scheduling",
                desc: "Clinical calendars auto‑resolve minimal intervals & catch‑up logic.",
                tags: ["Intervals", "Reminders"],
              },
              {
                title: "Cold Chain Monitoring",
                desc: "Sensor ingestion & anomaly flags keep potency protected.",
                tags: ["Telemetry", "Alerts"],
              },
              {
                title: "Inventory Analytics",
                desc: "Expiry, wastage & forecast dashboards reduce stockouts.",
                tags: ["Forecast", "Wastage"],
              },
              {
                title: "Certificate Validation",
                desc: "Cryptographically signed QR credentials (DDCC / ICAO).",
                tags: ["DDCC", "PKI"],
              },
              {
                title: "AEFI Reporting",
                desc: "Structured capture & escalation of adverse events.",
                tags: ["Safety", "Escalation"],
              },
            ],
          },
          features: {
            headingOver: "Why choose us",
            heading: "Purpose‑built for clinicians at points of entry",
            cards: [
              {
                icon: <IconRecord />,
                title: "Unified Traveler Record",
                desc: "Consolidated longitudinal immunization profile with provenance.",
              },
              {
                icon: <IconReminder />,
                title: "Smart Scheduling",
                desc: "Automatic computation of required & booster doses pre‑departure.",
              },
              {
                icon: <IconInsights />,
                title: "Operational Intelligence",
                desc: "Real‑time dashboards for throughput, coverage & cold‑chain deviations.",
              },
            ],
          },
          testimonials: {
            over: "Field Impact",
            title: "Validated in high‑volume corridors",
          },
          faq: {
            over: "Questions fréquentes",
            title: "FAQ & Support d'adoption",
          },
          cta: {
            title: "Accelerate safe cross‑border movement",
            subtitle:
              "Launch a pilot or speak with our deployment team regarding certificate interoperability & analytics.",
            primary: "Launch Pilot",
            secondary: "Talk to Team",
          },
          footer: {
            communityTitle: "Community",
            communityDesc:
              "Engage with product and public health teams. Feedback drives safer borders.",
          },
        },
        FR: {
          hero: {
            badge: "Portail Officiel Santé Frontières",
            title: "Portail Vaccination Frontalière & Autorisations de Voyage",
            sloganHighlight: "fiable",
            sloganTrail:
              "pour la pré‑vaccination des voyageurs, la validation des certificats et la vigilance épidémiologique transfrontalière.",
            subtitle:
              "Unifie l'historique vaccinal du voyageur, planifie les doses requises, vérifie les certificats numériques et surveille la chaîne du froid en temps réel.",
            below:
              "Accès réservé aux professionnels de santé autorisés (médecins, infirmiers, pharmaciens). Tous les événements sont tracés.",
            ctaPrimary: "Commencer →",
            ctaSignIn: "Se connecter",
            ctaSecondaryCmd: "$ npx immuni-cli@latest init",
          },
          metrics: {
            doses: "Doses Vérifiées",
            travelers: "Voyageurs Autorisés",
            uptime: "Disponibilité Service",
            coverage: "Conformité Chaîne Froid",
            secure: {
              title: "Sécurisé",
              desc: "Chiffrement bout‑en‑bout, rôles, journaux infalsifiables.",
            },
            interoperable: {
              title: "Interopérable",
              desc: "Formats FHIR / WHO DDCC, ICAO & EU DCC pris en charge.",
            },
          },
          compliance: {
            heading1: "Conformité",
            heading2: "& Sécurité intégrées.",
            intro:
              "Conforme aux directives OMS, RSI (2005), principes RGPD et exigences nationales de résidence des données tout en restant centré soignant.",
            pills: [
              "Aligné OMS / RSI",
              "Accès par rôles",
              "Traçabilité",
              "Télémétrie chaîne froid",
              "Lots traçables",
              "Exports audit",
            ],
            demoActions: [
              {
                label: "Enregistrer dose",
                desc: "Saisir dose voyageur",
                kbd: "R",
              },
              {
                label: "Vérif. cert.",
                desc: "Scanner QR certificat",
                kbd: "V",
              },
              { label: "Déclarer EMAI", desc: "Effet indésirable", kbd: "E" },
            ],
            deleteLabel: "Révoquer certificat",
            deleteDesc: "Invalider certificat compromis",
            learn: "En savoir plus",
          },
          highlights: {
            section: "Atouts Plateforme",
            title: "Optimisée pour les flux vaccinaux frontaliers",
            blurb:
              "De l'évaluation préalable du risque à la validation des certificats et la pharmacovigilance—pile unifiée avec gouvernance intégrée.",
            items: [
              {
                title: "Pré‑dépistage Voyageur",
                desc: "Moteur de règles associe itinéraire & exigences vaccinales pays.",
                tags: ["Règles", "Risque"],
              },
              {
                title: "Planification Doses",
                desc: "Calendriers cliniques calculent intervalles & rattrapage.",
                tags: ["Intervalles", "Rappels"],
              },
              {
                title: "Surveillance Chaîne Froid",
                desc: "Ingestion capteurs & alertes anomalies protègent la puissance vaccinale.",
                tags: ["Télémétrie", "Alertes"],
              },
              {
                title: "Analytique Stocks",
                desc: "Péremption, gaspillage & prévisions réduisent ruptures.",
                tags: ["Prévision", "Gaspillage"],
              },
              {
                title: "Validation Certificats",
                desc: "QR signés cryptographiquement (DDCC / ICAO).",
                tags: ["DDCC", "PKI"],
              },
              {
                title: "Déclaration EMAI",
                desc: "Capture structurée & escalade des effets indésirables.",
                tags: ["Sécurité", "Alerte"],
              },
            ],
          },
          features: {
            headingOver: "Pourquoi nous",
            heading: "Conçu pour les cliniciens aux points d'entrée",
            cards: [
              {
                icon: <IconRecord />,
                title: "Dossier Voyageur Unifié",
                desc: "Profil vaccinal longitudinal consolidé avec provenance.",
              },
              {
                icon: <IconReminder />,
                title: "Planification Intelligente",
                desc: "Calcul automatique des doses requises & rappels pré‑départ.",
              },
              {
                icon: <IconInsights />,
                title: "Intelligence Opérationnelle",
                desc: "Tableaux temps réel: débit, couverture & anomalies chaîne froid.",
              },
            ],
          },
          testimonials: {
            over: "Impact terrain",
            title: "Validé sur corridors à fort volume",
          },
          faq: {
            over: "Questions fréquentes",
            title: "FAQ & Support d'adoption",
          },
          cta: {
            title: "Accélérez des passages frontaliers sûrs",
            subtitle:
              "Lancez un pilote ou échangez avec notre équipe sur l'interopérabilité certificats & analytique.",
            primary: "Lancer Pilote",
            secondary: "Contacter Équipe",
          },
          footer: {
            communityTitle: "Communauté",
            communityDesc:
              "Échangez avec les équipes produit & santé publique. Vos retours renforcent la sécurité.",
          },
        },
      })[lang],
    [lang]
  );

  const features = copy.features.cards as readonly {
    icon: React.ReactNode;
    title: string;
    desc: string;
  }[];

  // Enhanced stats config for animated count-up (valueNum + suffix/prefix)
  const stats = [
    { target: 12, suffix: "M+", label: copy.metrics.doses, decimals: 0 },
    { target: 3.2, suffix: "M+", label: copy.metrics.travelers, decimals: 1 },
    { target: 99.98, suffix: "%", label: copy.metrics.uptime, decimals: 2 },
    { target: 97.2, suffix: "%", label: copy.metrics.coverage, decimals: 1 },
  ] as const;

  const heroReveal = useReveal(0.4);
  const unifiedReveal = useReveal(0.25); // merged metrics + qualities
  const accessibilityReveal = useReveal(0.25);
  const highlightReveal = useReveal(0.2); // new animated feature highlight cards
  const featureReveal = useReveal(0.15); // existing features section
  const faqReveal = useReveal(0.2);
  const [openFaq, setOpenFaq] = React.useState<string | null>(null);

  // Floating hero illustration subtle animation
  const floatRef = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    if (!floatRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame: number;
    const start = performance.now();
    const animate = (t: number) => {
      const elapsed = t - start;
      // create a slow sinusoidal float & slight parallax based on scroll
      const y = Math.sin(elapsed / 2400) * 8; // px
      const rotate = Math.sin(elapsed / 5000) * 1.5; // deg
      const scrollFactor = window.scrollY * 0.02;
      floatRef.current!.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg) translateY(${scrollFactor}px)`;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Count-up animation hook inline (scoped) for stats section
  const useCountUp = (
    target: number,
    start: boolean,
    duration = 1400,
    decimals = 0
  ) => {
    const [val, setVal] = React.useState(0);
    React.useEffect(() => {
      if (!start) return;
      let raf: number;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        setVal(target * eased);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    }, [target, start, duration]);
    const formatted = React.useMemo(() => {
      const factor = Math.pow(10, decimals);
      return (Math.round(val * factor) / factor).toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    }, [val, decimals]);
    return formatted;
  };

  const fullHeroTitle = copy.hero.title;
  const typedHeroTitle = useTypewriter(fullHeroTitle, 38);
  const caretBlink = useBlinkCaret(
    typedHeroTitle.length < fullHeroTitle.length + 1
  );

  const footerLinks = {
    legal: [
      { label: "Politique de confidentialité", href: "#" },
      { label: "Mentions légales", href: "#" },
      { label: "Plan du site", href: "#" },
    ],
  } as const;

  // Cursor follower (soft spotlight) state
  const cursorRef = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      id="top"
      className={`landing-root relative flex min-h-screen flex-col overflow-hidden ${darkMode ? "dark" : ""}`}
      role="main"
      aria-labelledby="landing-hero-title"
    >
      {/* cursor follower soft spotlight */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-radial from-primary-400/35 via-primary-400/15 to-transparent opacity-40 blur-2xl transition-transform duration-300 ease-out will-change-transform dark:from-primary-400/25 dark:via-primary-400/10"
        style={{ mixBlendMode: "multiply" }}
      />
      <div aria-hidden="true" className="landing-gradient-bg" />
      <div aria-hidden="true" className="landing-frost-orb" />

      <Navbar
        maxWidth="xl"
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-300 supports-[backdrop-filter]:backdrop-blur-2xl ${headerSolid ? "bg-white/85 shadow-md border-b border-black/5 dark:bg-slate-900/85 dark:border-white/10" : "bg-white/35 dark:bg-slate-900/30 border-transparent"} !h-[66px] md:!h-[72px] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-primary-500/40 after:to-transparent`}
        shouldHideOnScroll={false}
      >
        <NavbarContent justify="start" className="min-w-fit">
          <NavbarMenuToggle className="mr-2 md:hidden" aria-label="Open menu" />
          <NavbarBrand className="gap-2 pr-2">
            <a href="#top" className="flex items-center gap-2">
              <img
                src="/material-ui-static/brand.png"
                alt="Ministry Emblem"
                className="h-7 w-auto object-contain drop-shadow-sm md:h-9"
                loading="lazy"
                decoding="async"
              />
              <span className="text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-100 md:text-base">
                ImmuniPortal
              </span>
            </a>
            {/* version badges */}
            <span className="hidden md:inline-flex items-center gap-1 pl-2">
              <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-700/70 dark:text-slate-200">
                v1.0.0
              </span>
              <span className="rounded-full bg-primary-100/90 px-2 py-0.5 text-[10px] font-medium text-primary-700 dark:bg-primary-500/20 dark:text-primary-300">
                Beta 🔥
              </span>
            </span>
          </NavbarBrand>
        </NavbarContent>
        {/* Center nav links removed per request */}
        <NavbarContent className="hidden md:flex" justify="center" />
        <NavbarContent justify="end" className="gap-2 lg:gap-3">
          {/* pseudo search */}
          <NavbarItem className="hidden md:flex">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle dark mode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/70 ring-1 ring-black/5 backdrop-blur hover:bg-white/90 dark:bg-slate-800/70 dark:ring-white/10 dark:hover:bg-slate-700/80"
            >
              {darkMode ? (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 3a1 1 0 0 1 .993.883L13 4v1a1 1 0 0 1-1.993.117L11 5V4a1 1 0 0 1 1-1Zm6.364 2.05a1 1 0 0 1 1.414 1.414l-.707.707a1 1 0 0 1-1.414-1.414l.707-.707ZM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm8 4a1 1 0 0 1 .117 1.993L20 23h-1a1 1 0 0 1-.117-1.993L19 21h1ZM5 21a1 1 0 0 1 .117 1.993L5 23H4a1 1 0 0 1-.117-1.993L4 21h1Zm15-9a1 1 0 0 1 .117 1.993L20 14h-1a1 1 0 0 1-.117-1.993L19 12h1ZM6 12a1 1 0 0 1 .117 1.993L6 14H5a1 1 0 0 1-.117-1.993L5 12h1Zm-.95-6.95a1 1 0 0 1 1.32-.083l.094.083.707.707a1 1 0 0 1-1.32 1.497l-.094-.083-.707-.707a1 1 0 0 1 0-1.414ZM12 19a1 1 0 0 1 .993.883L13 20v1a1 1 0 0 1-1.993.117L11 21v-1a1 1 0 0 1 1-1Z" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.752 15.002A9.718 9.718 0 0 1 12.002 22 10 10 0 0 1 12 2a9.998 9.998 0 0 1 9.752 13.002Z" />
                </svg>
              )}
            </button>
          </NavbarItem>
          <NavbarItem className="hidden md:flex">
            <button
              type="button"
              onClick={() => setLang(lang === "EN" ? "FR" : "EN")}
              className="inline-flex items-center justify-center rounded-md px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-primary-700 ring-1 ring-primary-600/20 hover:bg-primary-50 dark:text-primary-200 dark:ring-white/15 dark:hover:bg-primary-900/40"
              aria-label="Toggle language"
            >
              {lang}
            </button>
          </NavbarItem>
          <NavbarItem className="hidden md:flex">
            {isAuth ? (
              <HButton
                as={Link}
                to="/dashboards/welcome"
                color="primary"
                size="sm"
                variant="solid"
              >
                Dashboard
              </HButton>
            ) : (
              <div className="flex gap-2">
                <HButton
                  as={Link}
                  to="/sign-in"
                  color="primary"
                  size="sm"
                  variant="light"
                >
                  Sign In
                </HButton>
                <HButton
                  as={Link}
                  to="/sign-up"
                  color="primary"
                  size="sm"
                  variant="solid"
                >
                  Get Started
                </HButton>
              </div>
            )}
          </NavbarItem>
        </NavbarContent>
        <NavbarMenu className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80">
          <NavbarMenuItem className="flex items-center gap-3 pt-4">
            <HButton
              onClick={() => setDarkMode((d) => !d)}
              size="sm"
              variant="flat"
              color="primary"
              className="min-w-[110px]"
            >
              {darkMode ? "Light" : "Dark"} Mode
            </HButton>
            <HButton
              onClick={() => setLang(lang === "EN" ? "FR" : "EN")}
              size="sm"
              variant="bordered"
              color="primary"
              className="min-w-[70px]"
            >
              {lang}
            </HButton>
          </NavbarMenuItem>
          <NavbarMenuItem className="flex gap-2 pt-2">
            {isAuth ? (
              <HButton
                as={Link}
                to="/dashboards/welcome"
                color="primary"
                size="sm"
                variant="solid"
                className="w-full"
              >
                Dashboard
              </HButton>
            ) : (
              <>
                <HButton
                  as={Link}
                  to="/sign-in"
                  color="primary"
                  size="sm"
                  variant="light"
                  className="w-full"
                >
                  Sign In
                </HButton>
                <HButton
                  as={Link}
                  to="/sign-up"
                  color="primary"
                  size="sm"
                  variant="solid"
                  className="w-full"
                >
                  Get Started
                </HButton>
              </>
            )}
          </NavbarMenuItem>
        </NavbarMenu>
      </Navbar>

      <a
        href="#features"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded bg-primary-600 px-4 py-2 text-white"
      >
        Skip to features
      </a>

      <Box className="flex flex-1 flex-col px-5 pb-14 pt-32 sm:px-8 md:pt-40 lg:px-14">
        <div
          ref={heroReveal.ref as React.RefObject<HTMLDivElement>}
          className={`mx-auto flex w-full max-w-7xl flex-col items-center gap-20 md:flex-row md:items-stretch md:gap-20 lg:gap-28 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${heroReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="flex w-full flex-col items-start md:w-1/2">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-xs font-medium backdrop-blur dark:bg-white/10 dark:text-primary-100 shadow-sm">
              <span className="tracking-wide text-[11px]">
                {copy.hero.badge}
              </span>
            </div>
            <h1
              id="landing-hero-title"
              className="max-w-[860px] text-[clamp(2.05rem,4.2vw,3.1rem)] md:text-[clamp(2.15rem,3.9vw,2.9rem)] font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-slate-50 font-[--font-display]"
              aria-label={fullHeroTitle}
            >
              <span className="bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 bg-clip-text text-transparent">
                {copy.hero.sloganHighlight}
              </span>{" "}
              {copy.hero.sloganTrail}
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate-600 dark:text-slate-300">
              {copy.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              {isAuth ? (
                <Button
                  component={Link}
                  to="/dashboards/welcome"
                  variant="contained"
                  color="primary"
                  size="large"
                  className="px-8 py-3 text-base font-semibold shadow-sm"
                >
                  Go to Dashboard
                </Button>
              ) : (
                <>
                  <Button
                    component={Link}
                    to="/sign-up"
                    variant="contained"
                    color="primary"
                    size="large"
                    className="pill-primary px-8 py-3 text-base font-semibold shadow-sm order-1"
                  >
                    {copy.hero.ctaPrimary}
                  </Button>
                  <Button
                    component={Link}
                    to="/sign-in"
                    variant="outlined"
                    color="primary"
                    size="large"
                    className="pill-outline px-8 py-3 text-base font-semibold shadow-sm order-2"
                  >
                    {copy.hero.ctaSignIn}
                  </Button>
                </>
              )}
            </div>
            <p className="mt-5 max-w-md text-[13px] text-slate-500 dark:text-slate-400">
              {isAuth ? copy.hero.below : copy.hero.below}
            </p>
          </div>
          <div
            ref={floatRef}
            className="relative w-full md:w-1/2 flex justify-center"
          >
            <div
              className="relative w-full max-w-xl h-[500px] vax-hero-orbit"
              onMouseMove={(e) => {
                const rect = (
                  e.currentTarget as HTMLDivElement
                ).getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                e.currentTarget.style.setProperty(
                  "--tiltX",
                  (y * 8).toFixed(2)
                );
                e.currentTarget.style.setProperty(
                  "--tiltY",
                  (x * -8).toFixed(2)
                );
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.removeProperty("--tiltX");
                e.currentTarget.style.removeProperty("--tiltY");
              }}
            >
              {/* Vaccine-themed floating cluster */}
              {/* Vaccination Certificate Card */}
              <div
                aria-hidden="true"
                className="vax-card float-a absolute left-6 top-8 w-60 rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-inner text-[13px] font-semibold">
                    QR
                  </span>
                  <span className="text-[12px] font-semibold tracking-tight text-slate-700 dark:text-slate-100">
                    Travel Certificate
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-100/70 dark:bg-emerald-500/20 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                    OK
                  </span>
                </div>
                <div className="relative mx-auto mt-2 h-28 w-40 rounded-md bg-gradient-to-br from-slate-200/70 to-slate-50/60 dark:from-slate-700/60 dark:to-slate-600/40 flex items-center justify-center">
                  <div className="grid grid-cols-5 gap-0.5">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-2.5 w-2.5 rounded-[2px] bg-slate-500/70 dark:bg-slate-300/70"
                      />
                    ))}
                  </div>
                  <span className="pointer-events-none absolute inset-0 rounded-md opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.6),transparent_60%)]" />
                </div>
                <p className="mt-3 text-[10.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Signed & Verifiable
                </p>
              </div>
              {/* Dose Schedule */}
              <div
                aria-hidden="true"
                className="vax-card float-b absolute right-3 top-0 w-44 rounded-xl p-3"
              >
                <p className="text-[11px] font-semibold mb-2 text-slate-700 dark:text-slate-100">
                  Dose Schedule
                </p>
                <ol className="relative ml-3 space-y-2 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-slate-300/60 dark:before:bg-slate-500/40">
                  {["Req", "Booster", "Clear"].map((l, i) => (
                    <li key={l} className="pl-3 relative">
                      <span
                        className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ring-2 ring-white dark:ring-slate-800 bg-gradient-to-br from-primary-500 to-primary-600"
                        style={{
                          animation: `pulseDot 6s ${i * 1.2}s infinite`,
                        }}
                      />
                      <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">
                        {l}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              {/* Temperature chip */}
              <div
                aria-hidden="true"
                className="vax-chip float-c absolute right-6 top-60 h-16 w-16 flex flex-col items-center justify-center gap-1 rounded-2xl"
              >
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
                  Temp
                </span>
                <span className="text-[13px] font-semibold text-cyan-600 dark:text-cyan-300">
                  +4°C
                </span>
              </div>
              {/* Batch vial */}
              <div
                aria-hidden="true"
                className="vax-vial float-d absolute left-8 top-[300px] w-24 h-28 rounded-xl flex flex-col items-center justify-center gap-1"
              >
                <span className="vial-cap" />
                <span className="vial-body" />
                <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300 mt-1">
                  LOT A23
                </span>
              </div>
              {/* Clearance badge */}
              <div
                aria-hidden="true"
                className="vax-badge float-e absolute left-1/2 top-[390px] -translate-x-1/2 px-5 py-2 rounded-full text-[11px] font-semibold tracking-wide"
              >
                CLEARED
              </div>
            </div>
          </div>
        </div>

        {/* Unified metrics + qualities grid */}
        <div
          ref={unifiedReveal.ref as React.RefObject<HTMLDivElement>}
          className={`mx-auto mt-12 grid w-full max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${unifiedReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          aria-label="Key platform indicators"
        >
          {[
            {
              kind: "metric" as const,
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={1.7}
                >
                  {" "}
                  <path d="M8 12h8M12 8v8" />{" "}
                  <circle cx="12" cy="12" r="9" />{" "}
                </svg>
              ),
              label: copy.metrics.doses,
              target: 12,
              suffix: "M+",
              desc: "Scale proven across national rollouts.",
              decimals: 0,
            },
            {
              kind: "metric" as const,
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={1.7}
                >
                  {" "}
                  <path d="M4 20h16M6 16v-4M10 16V8M14 16v-6M18 16v-2" />{" "}
                </svg>
              ),
              label: copy.metrics.uptime,
              target: 99.98,
              suffix: "%",
              desc: "High‑availability architecture (rolling upgrades).",
              decimals: 2,
            },
            {
              kind: "quality" as const,
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={1.7}
                >
                  {" "}
                  <path d="M13 3 3 14h9l-1 7 10-11h-9l1-7Z" />{" "}
                </svg>
              ),
              title: copy.metrics.secure.title,
              desc: copy.metrics.secure.desc,
            },
            {
              kind: "quality" as const,
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={1.7}
                >
                  {" "}
                  <rect x="3" y="4" width="7" height="7" rx="1" />
                  <rect x="14" y="4" width="7" height="7" rx="1" />
                  <rect x="3" y="15" width="7" height="7" rx="1" />
                  <rect x="14" y="15" width="7" height="7" rx="1" />{" "}
                </svg>
              ),
              title: copy.metrics.interoperable.title,
              desc: copy.metrics.interoperable.desc,
            },
          ].map((card, i) => {
            const delay = unifiedReveal.visible ? `${i * 90}ms` : "0ms";
            const value =
              card.kind === "metric"
                ? (() => {
                    const v = useCountUp(
                      card.target,
                      unifiedReveal.visible,
                      1300 + i * 250,
                      card.decimals ?? 0
                    );
                    return v;
                  })()
                : null;
            return (
              <div
                key={card.label || card.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white/70 p-5 shadow-sm ring-1 ring-white/40 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-slate-800/60 dark:ring-white/5"
                style={{
                  animation: unifiedReveal.visible
                    ? `fadeIn .8s ${delay} both`
                    : undefined,
                }}
              >
                <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-gradient-to-br from-fuchsia-500/10 via-pink-500/5 to-transparent dark:from-fuchsia-400/15 dark:via-violet-400/5" />
                <div className="relative flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 text-fuchsia-600 dark:text-fuchsia-300">
                    {card.icon}
                  </div>
                  <div className="flex flex-col">
                    {card.kind === "metric" ? (
                      <>
                        <span className="text-[15px] font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                          {value}
                          {card.suffix}
                        </span>
                        <span className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {card.label}
                        </span>
                      </>
                    ) : (
                      <h3 className="text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                        {card.title}
                      </h3>
                    )}
                    <p className="mt-2 pr-1 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="pointer-events-none absolute -bottom-10 right-0 h-24 w-24 rounded-full bg-fuchsia-500/30 blur-3xl opacity-0 transition group-hover:opacity-60" />
              </div>
            );
          })}
        </div>
      </Box>

      {/* Removed separate metrics section; merged into unified grid above */}
      {/* Compliance / Accessibility (repurposed) section */}
      <section
        id="accessibility"
        ref={accessibilityReveal.ref as React.RefObject<HTMLElement>}
        aria-labelledby="a11y-heading"
        className={`mx-auto w-full max-w-7xl px-5 pb-24 pt-10 sm:px-8 lg:px-12 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${accessibilityReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          {/* Left textual / pills column */}
          <div>
            <h2
              id="a11y-heading"
              className="text-[clamp(2.2rem,4.2vw,3.1rem)] font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50"
            >
              {copy.compliance.heading1}
              <br />
              <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                {copy.compliance.heading2}
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {copy.compliance.intro}
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {copy.compliance.pills.map((label, i) => (
                <div
                  key={label}
                  className="group relative flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white/65 px-4 py-3 text-[13px] font-medium shadow-sm ring-1 ring-white/40 backdrop-blur transition hover:shadow-md hover:bg-white/90 focus-within:ring-2 focus-within:ring-emerald-500/60 dark:border-white/10 dark:bg-slate-800/60 dark:ring-white/5 dark:hover:bg-slate-700/60"
                  style={{
                    animation: accessibilityReveal.visible
                      ? `fadeIn .75s ${(i * 70) / 1000}s both`
                      : undefined,
                  }}
                  tabIndex={0}
                  role="listitem"
                  aria-label={label}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[15px] shadow-sm dark:bg-slate-700/60">
                    ✅
                  </span>
                  <span className="text-slate-700 dark:text-slate-200">
                    {label}
                  </span>
                  <span className="pointer-events-none absolute inset-0 rounded-xl ring-0 transition group-focus-visible:ring-2 group-focus-visible:ring-emerald-500/60" />
                </div>
              ))}
            </div>
            <div className="mt-6">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-5 py-2 text-[12px] font-semibold text-emerald-700 ring-1 ring-emerald-500/30 backdrop-blur transition hover:bg-emerald-500/25 dark:text-emerald-300 dark:ring-emerald-400/30 dark:hover:bg-emerald-500/20"
              >
                {copy.compliance.learn}
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  className="h-4 w-4"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          {/* Right demo visual */}
          <div className="relative flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-400 to-cyan-500 opacity-90 blur-sm"
              aria-hidden="true"
            />
            <div className="relative w-full max-w-sm rounded-3xl bg-gradient-to-r from-emerald-400 to-cyan-500 p-6 shadow-xl ring-1 ring-black/10 dark:ring-white/10">
              <div className="mx-auto max-w-xs rounded-xl bg-white/70 p-4 text-[12px] backdrop-blur dark:bg-slate-900/60 border border-white/40 dark:border-white/10 shadow">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                    Actions
                  </span>
                  <button
                    className="h-6 w-6 inline-flex items-center justify-center rounded-full bg-white/60 text-slate-600 text-[11px] ring-1 ring-slate-200 hover:bg-white dark:bg-slate-700 dark:text-slate-200 dark:ring-white/10"
                    aria-label="Info"
                  >
                    i
                  </button>
                </div>
                <ul
                  className="flex flex-col divide-y divide-slate-200/70 dark:divide-white/10"
                  role="menu"
                >
                  {copy.compliance.demoActions.map((m, i) => (
                    <li key={m.label} className="group relative">
                      <button
                        role="menuitem"
                        className="flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-[11.5px] transition hover:bg-emerald-500/10 focus:bg-emerald-500/15 focus:outline-none"
                        style={{
                          animation: accessibilityReveal.visible
                            ? `fadeIn .8s ${(i * 90) / 1000}s both`
                            : undefined,
                        }}
                      >
                        <span className="mt-[2px] inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-200 text-[11px] text-slate-600 shadow-sm dark:bg-slate-600/70 dark:text-slate-200">
                          🗂️
                        </span>
                        <div className="flex flex-col">
                          <span className="font-medium text-slate-700 dark:text-slate-100 tracking-tight">
                            {m.label}
                          </span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400">
                            {m.desc}
                          </span>
                        </div>
                        <kbd className="ml-auto rounded border border-slate-300/60 bg-white/60 px-2 py-0.5 text-[10px] font-medium text-slate-600 shadow-sm dark:border-white/10 dark:bg-slate-700/50 dark:text-slate-200">
                          {m.kbd}
                        </kbd>
                        <span className="pointer-events-none absolute inset-0 rounded-lg ring-0 group-focus-visible:ring-2 group-focus-visible:ring-emerald-500/50" />
                      </button>
                    </li>
                  ))}
                  <li className="pt-2 mt-2 border-t border-slate-200/70 dark:border-white/10">
                    <button
                      role="menuitem"
                      className="group relative flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-[11.5px] transition hover:bg-rose-500/10 focus:bg-rose-500/15 focus:outline-none"
                      style={{
                        animation: accessibilityReveal.visible
                          ? `fadeIn .8s 270ms both`
                          : undefined,
                      }}
                    >
                      <span className="mt-[2px] inline-flex h-5 w-5 items-center justify-center rounded-md bg-rose-200 text-[11px] text-rose-700 shadow-sm dark:bg-rose-500/30 dark:text-rose-200">
                        🗑️
                      </span>
                      <div className="flex flex-col">
                        <span className="font-medium text-rose-600 dark:text-rose-300 tracking-tight">
                          {copy.compliance.deleteLabel}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          {copy.compliance.deleteDesc}
                        </span>
                      </div>
                      <kbd className="ml-auto rounded border border-slate-300/60 bg-white/60 px-2 py-0.5 text-[10px] font-medium text-slate-600 shadow-sm dark:border-white/10 dark:bg-slate-700/50 dark:text-slate-200">
                        ⌘⌫
                      </kbd>
                      <span className="pointer-events-none absolute inset-0 rounded-lg ring-0 group-focus-visible:ring-2 group-focus-visible:ring-rose-500/50" />
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Feature Highlights */}
      <section
        id="highlights"
        ref={highlightReveal.ref as React.RefObject<HTMLElement>}
        aria-labelledby="highlights-heading"
        className={`mx-auto w-full max-w-7xl px-5 pb-28 pt-4 sm:px-8 lg:px-12 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${highlightReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-300">
              {copy.highlights.section}
            </p>
            <h2
              id="highlights-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-4xl"
            >
              {copy.highlights.title}
            </h2>
          </div>
          <p className="max-w-xl text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
            {copy.highlights.blurb}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {copy.highlights.items.map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm ring-1 ring-white/40 backdrop-blur transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-800/60 dark:ring-white/5"
              style={{
                animation: highlightReveal.visible
                  ? `fadeIn .85s ${(i * 90) / 1000}s both`
                  : undefined,
              }}
              onMouseMove={(e) => {
                if (
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                const rect = (
                  e.currentTarget as HTMLDivElement
                ).getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty("--mx", x.toString());
                e.currentTarget.style.setProperty("--my", y.toString());
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.removeProperty("--mx");
                e.currentTarget.style.removeProperty("--my");
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at calc(var(--mx,50)*1px) calc(var(--my,50)*1px), rgba(168,85,247,0.25), transparent 60%)",
                }}
              />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 text-fuchsia-600 shadow-inner ring-1 ring-fuchsia-500/20 dark:text-fuchsia-300 font-semibold text-[13px]">
                  {f.title.substring(0, 2)}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {f.desc}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {f.tags.map((t: string) => (
                      <span
                        key={t}
                        className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium tracking-wide text-slate-600 ring-1 ring-slate-200/70 group-hover:bg-fuchsia-500/10 group-hover:text-fuchsia-600 dark:bg-slate-700/50 dark:text-slate-300 dark:ring-white/10 dark:group-hover:text-fuchsia-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-14 -right-6 h-32 w-32 rounded-full bg-fuchsia-500/30 blur-3xl opacity-0 transition group-hover:opacity-70" />
            </div>
          ))}
        </div>
      </section>

      <Box
        id="features"
        ref={featureReveal.ref as React.RefObject<HTMLDivElement>}
        className={`px-5 pb-28 sm:px-8 lg:px-12 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${featureReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        component="section"
        aria-labelledby="features-heading"
      >
        <Typography
          variant="overline"
          className="tracking-wider text-primary-600 dark:text-primary-300"
        >
          {copy.features.headingOver}
        </Typography>
        <Typography
          id="features-heading"
          variant="h4"
          className="mb-10 font-semibold"
        >
          {copy.features.heading}
        </Typography>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Card
              key={f.title}
              shadow="sm"
              className={`relative group feature-card border border-divider/40 bg-white/70 dark:bg-content1/60 backdrop-blur overflow-hidden transition-all duration-700 ease-out will-change-transform ${featureReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{
                transitionDelay: featureReveal.visible
                  ? `${150 + i * 90}ms`
                  : "0ms",
              }}
              aria-label={`${f.title}: ${f.desc}`}
            >
              <CardHeader className="flex items-start gap-4 pb-2">
                <div className="landing-feature-icon flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300 shadow-inner ring-1 ring-primary-500/10 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold tracking-tight">
                    {f.title}
                  </span>
                  <Chip
                    size="sm"
                    color="primary"
                    variant="flat"
                    className="mt-1 w-fit text-[10px] font-medium"
                  >
                    Core
                  </Chip>
                </div>
                <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-primary/60 opacity-0 transition group-hover:opacity-100" />
              </CardHeader>
              <CardBody className="pt-1 text-[13px] text-textSecondary dark:text-textSecondary/80 leading-relaxed">
                {f.desc}
              </CardBody>
            </Card>
          ))}
        </div>
      </Box>

      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="mx-auto w-full max-w-7xl px-5 pb-28 sm:px-8 lg:px-12"
      >
        <div className="mb-12 text-center">
          <Typography
            variant="overline"
            className="tracking-wider text-primary-600 dark:text-primary-300"
          >
            {copy.testimonials.over}
          </Typography>
          <Typography
            id="testimonials-heading"
            variant="h4"
            className="mt-2 font-semibold"
          >
            {copy.testimonials.title}
          </Typography>
        </div>
        <div className="relative group">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/60 to-transparent dark:from-slate-950 dark:via-slate-950/40 dark:to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white via-white/60 to-transparent dark:from-slate-950 dark:via-slate-950/40 dark:to-transparent z-10" />
          <div className="overflow-hidden">
            <div
              className="flex gap-6 animate-testimonial-marquee group-hover:[animation-play-state:paused]"
              style={{ ["--marquee-duration" as any]: "55s" }}
            >
              {(() => {
                const data = [
                  {
                    quote:
                      "Les rappels automatisés ont réduit les retards de doses de 27% dans notre district.",
                    name: "Dr. Salma B.",
                    role: "Coordinatrice Régionale",
                  },
                  {
                    quote:
                      "La visibilité en temps réel sur la chaîne du froid a accéléré nos interventions correctives.",
                    name: "Youssef A.",
                    role: "Logistique Vaccins",
                  },
                  {
                    quote:
                      "Le reporting consolidé a réduit de moitié le temps nécessaire aux bulletins hebdomadaires.",
                    name: "Amina R.",
                    role: "Surveillance Épidémiologique",
                  },
                  {
                    quote:
                      "La traçabilité des lots a simplifié nos audits internes.",
                    name: "Fatima L.",
                    role: "Pharmacovigilance",
                  },
                  {
                    quote:
                      "Les alertes d'approvisionnement ont évité plusieurs ruptures critiques.",
                    name: "Karim N.",
                    role: "Gestion Stock",
                  },
                  {
                    quote:
                      "La centralisation des données facilite la coordination inter‑régions.",
                    name: "Sara T.",
                    role: "Planification",
                  },
                ];
                // duplicate for seamless marquee
                const full = [...data, ...data];
                const palettes = [
                  {
                    ring: "from-primary-400 via-primary-500 to-primary-600",
                    avatar: "from-primary-500 to-primary-600",
                    dot: "bg-primary-500",
                  },
                  {
                    ring: "from-fuchsia-400 via-pink-500 to-rose-500",
                    avatar: "from-fuchsia-500 to-rose-500",
                    dot: "bg-fuchsia-500",
                  },
                  {
                    ring: "from-emerald-400 via-teal-500 to-cyan-500",
                    avatar: "from-emerald-500 to-teal-500",
                    dot: "bg-emerald-500",
                  },
                  {
                    ring: "from-amber-400 via-orange-500 to-rose-500",
                    avatar: "from-amber-500 to-orange-500",
                    dot: "bg-amber-500",
                  },
                  {
                    ring: "from-indigo-400 via-violet-500 to-purple-600",
                    avatar: "from-indigo-500 to-violet-500",
                    dot: "bg-indigo-500",
                  },
                ];
                const hash = (s: string) =>
                  s.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
                const lastInitial = (name: string) => {
                  const parts = name
                    .replace(/\./g, "")
                    .split(/\s+/)
                    .filter(Boolean);
                  const ignore = new Set([
                    "Dr",
                    "Pr",
                    "Prof",
                    "Mme",
                    "Mr",
                    "M",
                  ]);
                  for (let i = parts.length - 1; i >= 0; i--) {
                    const token = parts[i];
                    if (!ignore.has(token))
                      return token[0]?.toUpperCase() || "?";
                  }
                  return parts[0]?.[0]?.toUpperCase() || "?";
                };
                return full.map((t, i) => {
                  const palette = palettes[hash(t.name) % palettes.length];
                  const delay = (i % data.length) * 0.15;
                  return (
                    <div
                      key={i}
                      className="flex-shrink-0 w-[320px] md:w-[360px]"
                    >
                      <div
                        className="relative h-full rounded-xl p-[1px] bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-800/80 dark:to-slate-800/60 backdrop-blur will-change-transform"
                        style={{ animation: `fadeIn .6s ${delay}s both` }}
                      >
                        <div className="relative flex h-full flex-col overflow-hidden rounded-[inherit] bg-white/90 dark:bg-slate-800/80 px-5 py-6 shadow-[0_4px_14px_-6px_rgba(0,0,0,0.25)]">
                          <span
                            className={`pointer-events-none absolute inset-0 opacity-0 bg-gradient-to-r ${palette.ring} mix-blend-overlay transition group-hover:opacity-60`}
                          />
                          <p className="text-[13.5px] leading-relaxed tracking-tight text-slate-700 dark:text-slate-200">
                            “{t.quote}”
                          </p>
                          <div className="mt-5 flex items-center gap-3">
                            <div
                              className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${palette.avatar} text-white text-[13px] font-semibold shadow-inner shadow-black/20`}
                            >
                              {lastInitial(t.name)}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                                {t.name}
                              </span>
                              <span className="text-[11px] text-textSecondary dark:text-textSecondary/70">
                                {t.role}
                              </span>
                            </div>
                            <span
                              className={`ml-auto h-2 w-2 rounded-full ${palette.dot} animate-pulse shadow-[0_0_0_3px_rgba(255,255,255,0.65)] dark:shadow-[0_0_0_3px_rgba(255,255,255,0.15)]`}
                            />
                          </div>
                          <span className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 -translate-x-full skew-x-12 bg-gradient-to-r from-white/0 via-white/70 to-white/0 opacity-0 transition duration-[1100ms] group-hover:translate-x-[250%] group-hover:opacity-60 dark:via-white/30" />
                        </div>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        ref={faqReveal.ref as React.RefObject<HTMLElement>}
        aria-labelledby="faq-heading"
        className={`relative mx-auto w-full max-w-5xl px-5 pb-32 sm:px-8 lg:px-12 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${faqReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="mx-auto max-w-3xl text-center mb-14">
          <Typography
            variant="overline"
            className="tracking-wider text-primary-600 dark:text-primary-300"
          >
            {copy.faq.over}
          </Typography>
          <Typography
            id="faq-heading"
            variant="h4"
            className="mt-2 font-semibold"
          >
            {copy.faq.title}
          </Typography>
          <Typography
            variant="body1"
            className="mt-4 text-textSecondary dark:text-textSecondary/80"
          >
            Réponses rapides concernant l'accès, la sécurité des données et le
            déploiement. Pour toute autre question, contactez l'équipe
            opérationnelle.
          </Typography>
        </div>
        <div
          className="rounded-2xl border border-divider/40 bg-white/60 p-4 backdrop-blur dark:bg-white/5 dark:border-white/10 shadow-sm"
          style={{ perspective: "1400px" }}
        >
          {(() => {
            const items = [
              {
                key: "data-security",
                q: "Comment les données sont-elles sécurisées ?",
                a: `Toutes les opérations sont journalisées, le chiffrement TLS est appliqué en transit et les enregistrements sensibles sont signés numériquement. Des contrôles d'accès basés sur les rôles limitent la visibilité aux fonctions autorisées.`,
              },
              {
                key: "access",
                q: "Qui peut obtenir un accès au portail ?",
                a: `Seuls les agents de santé et responsables approuvés peuvent demander un compte. Les rôles (ex: Vaccinateur, Superviseur, Région) définissent les modules visibles et les permissions de modification.`,
              },
              {
                key: "offline",
                q: "Le système fonctionne-t-il avec une connectivité limitée ?",
                a: `Un cache local maintient les files d'attente de doses et synchronise automatiquement dès que la connectivité revient. Les conflits sont résolus suivant un horodatage sécurisé.`,
              },
              {
                key: "integration",
                q: "Peut-on intégrer d'autres systèmes (LIS, chaîne du froid) ?",
                a: `Oui. Des endpoints normalisés (FHIR / CSV planifiés) et des connecteurs de télémétrie de chaîne du froid sont disponibles via des clés d'API rotatives gérées par l'administrateur national.`,
              },
              {
                key: "support",
                q: "Comment obtenir de l'assistance ?",
                a: `Un centre de support dédié est disponible pendant les heures ouvrables nationales. Les incidents critiques de disponibilité sont surveillés 24/7 et communiqués via le tableau de bord de statut.`,
              },
            ];
            const accents = [
              {
                grad: "from-primary-400/15 via-primary-500/10 to-primary-600/5",
                ring: "ring-primary-500/40",
                glow: "shadow-[0_4px_20px_-4px_rgba(56,116,255,0.25)] dark:shadow-[0_4px_24px_-6px_rgba(56,116,255,0.4)]",
                bar: "bg-gradient-to-r from-primary-400/50 via-primary-500/40 to-primary-600/40",
              },
              {
                grad: "from-fuchsia-400/15 via-pink-500/10 to-rose-600/5",
                ring: "ring-fuchsia-500/40",
                glow: "shadow-[0_4px_20px_-4px_rgba(217,70,239,0.25)] dark:shadow-[0_4px_24px_-6px_rgba(217,70,239,0.4)]",
                bar: "bg-gradient-to-r from-fuchsia-400/50 via-pink-500/40 to-rose-600/40",
              },
              {
                grad: "from-amber-400/15 via-orange-500/10 to-rose-500/5",
                ring: "ring-amber-500/40",
                glow: "shadow-[0_4px_20px_-4px_rgba(245,158,11,0.28)] dark:shadow-[0_4px_24px_-6px_rgba(245,158,11,0.45)]",
                bar: "bg-gradient-to-r from-amber-400/50 via-orange-500/40 to-rose-500/40",
              },
              {
                grad: "from-emerald-400/15 via-teal-500/10 to-cyan-500/5",
                ring: "ring-emerald-500/40",
                glow: "shadow-[0_4px_20px_-4px_rgba(16,185,129,0.28)] dark:shadow-[0_4px_24px_-6px_rgba(16,185,129,0.45)]",
                bar: "bg-gradient-to-r from-emerald-400/50 via-teal-500/40 to-cyan-500/40",
              },
              {
                grad: "from-indigo-400/15 via-violet-500/10 to-purple-600/5",
                ring: "ring-indigo-500/40",
                glow: "shadow-[0_4px_20px_-4px_rgba(99,102,241,0.28)] dark:shadow-[0_4px_24px_-6px_rgba(99,102,241,0.45)]",
                bar: "bg-gradient-to-r from-indigo-400/50 via-violet-500/40 to-purple-600/40",
              },
            ];
            return (
              <ul className="flex flex-col gap-3">
                {items.map((item, i) => {
                  const accent = accents[i % accents.length];
                  const open = openFaq === item.key;
                  return (
                    <li
                      key={item.key}
                      className={`group relative rounded-xl transition-all will-change-transform transform-gpu [transform-style:preserve-3d] ${accent.glow} ${faqReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                      style={{
                        transitionDelay: faqReveal.visible
                          ? `${i * 80}ms`
                          : "0ms",
                      }}
                    >
                      <div
                        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${accent.grad} opacity-0 group-hover:opacity-100 ${open ? "opacity-100" : ""} transition`}
                      ></div>
                      <div
                        className={`absolute inset-0 rounded-xl ring-1 ring-inset ${accent.ring} opacity-0 group-hover:opacity-40 ${open ? "opacity-60" : ""} transition`}
                      ></div>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : item.key)}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${item.key}`}
                        className="relative z-10 w-full rounded-xl bg-white/90 px-5 py-4 text-left text-[14px] font-medium tracking-tight backdrop-blur dark:bg-slate-800/80 flex items-center justify-between gap-6"
                      >
                        <span className="flex-1 leading-relaxed">{item.q}</span>
                        <span
                          className={`ml-2 inline-flex h-6 w-6 items-center justify-center rounded-md border border-divider/50 text-[11px] font-semibold transition-transform ${open ? "rotate-90" : "rotate-0"}`}
                          aria-hidden="true"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </span>
                      </button>
                      <div
                        id={`faq-panel-${item.key}`}
                        role="region"
                        aria-labelledby={`faq-button-${item.key}`}
                        className={`relative z-0 overflow-hidden transition-[grid-template-rows] duration-500 ease-out grid ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="min-h-0">
                          <div className="px-5 pb-5 pt-1 text-[13.5px] md:text-sm leading-relaxed text-textSecondary dark:text-textSecondary/80">
                            {item.a}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`pointer-events-none absolute left-0 top-0 h-px w-full ${accent.bar}`}
                      ></div>
                    </li>
                  );
                })}
              </ul>
            );
          })()}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <Card
          shadow="none"
          className="group relative overflow-hidden border border-transparent rounded-3xl p-[2px] bg-gradient-to-br from-primary-500/40 via-fuchsia-500/30 to-cyan-500/40 dark:from-primary-700/50 dark:via-fuchsia-600/30 dark:to-cyan-600/50 backdrop-blur-xl"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
            <div className="absolute -top-20 -left-24 h-72 w-72 rounded-full bg-primary-500/25 blur-3xl animate-pulse" />
            <div className="absolute -bottom-16 -right-28 h-80 w-80 rounded-full bg-fuchsia-500/25 blur-3xl animate-[pulse_9s_ease-in-out_infinite]" />
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl animate-[pulse_11s_ease-in-out_infinite]" />
          </div>
          <CardBody className="relative flex flex-col items-center gap-7 py-20 text-center rounded-[inherit] bg-white/85 dark:bg-slate-900/70 backdrop-blur-xl [mask:linear-gradient(#fff,#fff)]">
            <Typography
              variant="h4"
              className="font-semibold max-w-3xl tracking-tight text-slate-900 dark:text-white"
            >
              {copy.cta.title}
            </Typography>
            <Typography
              variant="body1"
              className="max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {copy.cta.subtitle}
            </Typography>
            <div className="flex flex-col gap-4 sm:flex-row">
              <HButton
                size="md"
                variant="solid"
                className="pill-primary px-7 py-3 text-[14px] font-semibold shadow-lg shadow-primary-600/25 hover:shadow-primary-600/40"
              >
                {copy.cta.primary}
              </HButton>
              <HButton
                size="md"
                variant="flat"
                className="relative px-7 py-3 text-[14px] font-semibold rounded-full border-2 border-transparent bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/80 dark:to-slate-800/60 text-primary-700 dark:text-primary-300 ring-1 ring-primary-500/30 hover:from-white hover:to-white dark:hover:from-slate-800 dark:hover:to-slate-800 before:absolute before:inset-0 before:rounded-full before:p-[2px] before:bg-gradient-to-br before:from-primary-500/40 before:via-fuchsia-500/40 before:to-cyan-500/40 before:[mask:linear-gradient(#fff,#fff)_content-box,linear-gradient(#fff,#fff)] before:[mask-composite:exclude]"
              >
                {copy.cta.secondary}
              </HButton>
            </div>
            <div className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition duration-700 mix-blend-overlay bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.6),transparent_60%),radial-gradient(circle_at_75%_65%,rgba(255,255,255,0.45),transparent_55%)]" />
            <div className="pointer-events-none absolute -inset-px rounded-[inherit] ring-1 ring-white/50 dark:ring-white/10" />
          </CardBody>
        </Card>
      </section>

      <footer
        id="footer"
        className="mt-auto w-full relative overflow-hidden bg-gradient-to-b from-transparent via-slate-50/70 to-slate-100/80 dark:from-slate-900/10 dark:via-slate-900/40 dark:to-slate-950/70"
        aria-labelledby="footer-heading"
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.18] [background:radial-gradient(circle_at_25%_25%,rgba(56,116,255,0.18),transparent_60%),radial-gradient(circle_at_80%_50%,rgba(217,70,239,0.18),transparent_55%),linear-gradient(120deg,rgba(255,255,255,0.35),rgba(255,255,255,0))]" />
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_50%_30%,black,transparent_75%)] opacity-40 dark:opacity-25 [background-size:40px_40px] [background-image:linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]" />
        <div className="mx-auto relative max-w-6xl px-5 py-24 sm:px-8 lg:px-10">
          <div className="mb-14 text-center">
            <h2
              id="footer-heading"
              className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
            >
              {copy.footer.communityTitle}
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              {copy.footer.communityDesc}
            </p>
          </div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "X",
                desc: "Announcements, quick tips and updates.",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.9 2h3.1l-6.8 7.7L24 22h-7.5l-4.8-6.3L5 22H1.9l7.3-8.3L0 2h7.6l4.3 5.7L18.9 2Zm-2.6 18h2.1L7.8 4H5.5l10.8 16Z" />
                  </svg>
                ),
                href: "#",
              },
              {
                title: "Discord",
                desc: "Ask questions, share best practices, collaborate.",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20 4a19.7 19.7 0 0 0-4.9-1.5l-.23.46c2.38.57 3.48 1.4 3.48 1.4A15.4 15.4 0 0 0 14.8 3c-.6 0-1.2.06-1.8.17A15.4 15.4 0 0 0 8 4.31S6.9 3.48 4.52 2.9L4.29 2.5A19.7 19.7 0 0 0 0 4c-1.27 9.22 1.58 15.3 1.58 15.3A11.2 11.2 0 0 0 6 21.5l.7-.94c-1.23-.42-2.27-1.18-2.27-1.18l.36-.26c1.64 1.2 3.3 1.51 4.9 1.51 1.6 0 3.26-.31 4.9-1.51l.36.26s-1.04.76-2.27 1.18l.7.94a11.2 11.2 0 0 0 4.42-2.2S21.27 13.22 20 4ZM8.85 15.3c-.94 0-1.7-.87-1.7-1.94 0-1.06.75-1.93 1.7-1.93.94 0 1.7.87 1.7 1.93 0 1.07-.76 1.94-1.7 1.94Zm6.3 0c-.94 0-1.7-.87-1.7-1.94 0-1.06.76-1.93 1.7-1.93.95 0 1.7.87 1.7 1.93 0 1.07-.75 1.94-1.7 1.94Z" />
                  </svg>
                ),
                href: "#",
              },
              {
                title: "GitHub",
                desc: "Report issues, request features, contribute.",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58l-.02-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.1-.79.08-.77.08-.77 1.22.09 1.87 1.27 1.87 1.27 1.08 1.9 2.83 1.35 3.52 1.03.11-.8.42-1.35.76-1.66-2.67-.31-5.47-1.36-5.47-6.05 0-1.34.47-2.43 1.25-3.29-.13-.31-.54-1.56.12-3.25 0 0 1.01-.33 3.3 1.25a11.5 11.5 0 0 1 6 0c2.28-1.58 3.29-1.25 3.29-1.25.66 1.69.25 2.94.12 3.25.78.86 1.24 1.95 1.24 3.29 0 4.71-2.81 5.73-5.49 6.03.43.38.81 1.12.81 2.26l-.01 3.35c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
                href: "#",
              },
            ].map((c, i) => (
              <a
                key={c.title}
                href={c.href}
                className="group relative flex flex-col justify-between rounded-2xl p-[2px] bg-gradient-to-br from-slate-200/80 via-white/30 to-white/10 dark:from-slate-700/50 dark:via-slate-800/30 dark:to-slate-900/20 backdrop-blur transition-all duration-500 hover:shadow-[0_8px_28px_-6px_rgba(0,0,0,0.25)] hover:-translate-y-1"
                style={{ animation: `fadeIn .7s ${(i * 90) / 1000}s both` }}
              >
                <div className="relative flex flex-col h-full rounded-[inherit] bg-white/85 dark:bg-slate-800/70 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 text-slate-800 shadow-inner shadow-white/40 ring-1 ring-slate-200 group-hover:scale-110 group-hover:shadow-md transition dark:from-slate-700/60 dark:to-slate-700/30 dark:text-slate-100 dark:ring-white/10">
                      {c.icon}
                    </div>
                    <span className="text-[13.5px] font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                      {c.title}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      fill="none"
                      className="ml-auto h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </div>
                  <p className="mt-4 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {c.desc}
                  </p>
                  <span className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition duration-700 mix-blend-overlay bg-[radial-gradient(circle_at_30%_30%,rgba(56,116,255,0.35),transparent_60%),radial-gradient(circle_at_75%_65%,rgba(217,70,239,0.35),transparent_55%)]" />
                  <span className="pointer-events-none absolute -inset-px rounded-[inherit] ring-1 ring-slate-200/70 dark:ring-white/10 group-hover:ring-primary-500/50" />
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="relative border-t border-slate-200/70 bg-white/70 py-6 text-center text-[12px] text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 backdrop-blur">
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-500/10 via-fuchsia-500/10 to-cyan-500/10 opacity-60 mix-blend-overlay" />
          © {new Date().getFullYear()} ImmuniPortal. All rights reserved.
        </div>
      </footer>

      <ScrollTopButton show={showScrollTop} />
    </div>
  );
}

export default LandingPageView;

// Floating scroll-to-top button with progress ring & glass styling
const ScrollTopButton: React.FC<{ show: boolean }> = ({ show }) => {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? scrolled / h : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const circumference = 2 * Math.PI * 14; // r=14
  const dash = circumference * progress;
  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          window.scrollTo(0, 0);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      className={`group fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl shadow-[0_4px_22px_-4px_rgba(0,0,0,0.35)] ring-1 ring-primary-500/30 dark:ring-primary-400/30 transition-all duration-300 will-change-transform hover:-translate-y-1 hover:shadow-[0_6px_30px_-6px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-400/50 ${show ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="scrollProgress" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle
          cx="20"
          cy="20"
          r="14"
          className="stroke-slate-300/50 dark:stroke-slate-600/60"
          strokeWidth="4"
          fill="none"
        />
        <circle
          cx="20"
          cy="20"
          r="14"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          className="transition-[stroke-dasharray] duration-200"
          stroke="url(#scrollProgress)"
          style={{ strokeDasharray: `${dash} ${circumference - dash}` }}
        />
      </svg>
      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-primary-500 text-white font-semibold shadow-inner shadow-primary-900/30 transition-all group-hover:scale-[1.08] group-active:scale-95">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </span>
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/70 dark:ring-white/10" />
    </button>
  );
};
