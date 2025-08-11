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
// Lightweight inline SVG icons (reduces bundle compared to MUI icon package usage here)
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

// Lightweight 3D-ish vaccine dose illustration (pure SVG, no external assets)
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

    {/* Subtle backdrop shield */}
    <path
      d="M130 10c36 0 70 14 90 28-4 40-14 63-32 86-16 20-37 32-58 42-21-10-42-22-58-42-18-23-28-46-32-86 20-14 54-28 90-28z"
      fill="url(#shieldGrad)"
    />

    {/* Vial shadow ellipse */}
    <ellipse
      cx="130"
      cy="148"
      rx="60"
      ry="14"
      fill="var(--color-midnight-sky-blue)"
      fillOpacity="0.12"
    />

    {/* Vial group */}
    <g filter="url(#soft)">
      {/* Cap */}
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
      {/* Neck */}
      <rect
        x="108"
        y="54"
        width="44"
        height="14"
        rx="4"
        fill="var(--color-midnight-sky-blue)"
        fillOpacity="0.10"
      />
      {/* Body */}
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
      {/* Liquid level */}
      <rect
        x="94"
        y="106"
        width="72"
        height="28"
        rx="10"
        fill="var(--color-midnight-sky-blue)"
        fillOpacity="0.25"
      />
      {/* Label */}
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
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
      >
        DOSE
      </text>
      <text
        x="130"
        y="111"
        fontSize="8.5"
        textAnchor="middle"
        fill="#e9f2fa"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
      >
        0.5 mL
      </text>
    </g>

    {/* Decorative floating particles */}
    <g fill="var(--color-midnight-sky-blue)" fillOpacity="0.35">
      <circle cx="60" cy="54" r="4" />
      <circle cx="200" cy="70" r="3" />
      <circle cx="188" cy="40" r="5" />
      <circle cx="68" cy="110" r="3" />
      <circle cx="196" cy="118" r="4" />
    </g>
  </svg>
);

// Simple intersection observer hook for reveal animations (respects prefers-reduced-motion)
function useReveal(threshold = 0.2) {
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    if (visible) return; // already revealed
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

// Typewriter effect hook (respects reduced motion)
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
    let timeout = window.setTimeout(tick, 300); // small delay before start
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [full, speedMs]);
  return text;
}

// Blinking caret visibility hook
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

/**
 * Public marketing / intro landing page shown before sign in / sign up.
 * Enhanced UI with hero, feature highlights, responsive layout, and a11y improvements.
 * Redirects authenticated users to their dashboard.
 */
function LandingPageView() {
  const { isGuest } = useUser();
  const isAuth = !isGuest;
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const [headerSolid, setHeaderSolid] = React.useState(false);
  // Simplified nav: section links removed per request
  const [lang, setLang] = React.useState<"EN" | "FR">("EN");
  const [darkMode, setDarkMode] = React.useState<boolean>(() => {
    try {
      return localStorage.getItem("landingDarkMode") === "1";
    } catch {
      return false;
    }
  });

  // Scroll listener for scroll-to-top visibility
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

  // Persist dark mode preference
  React.useEffect(() => {
    try {
      localStorage.setItem("landingDarkMode", darkMode ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  const features = [
    {
      icon: <IconRecord />,
      title: "Smart Records",
      desc: "Centralize immunization data with secure, role-based access.",
    },
    {
      icon: <IconReminder />,
      title: "Automated Reminders",
      desc: "Never miss a dose with intelligent scheduling & notifications.",
    },
    {
      icon: <IconInsights />,
      title: "Actionable Insights",
      desc: "Track coverage, identify gaps, and optimize campaigns.",
    },
  ] as const;

  const heroReveal = useReveal(0.4);
  const statsReveal = useReveal(0.25);
  const featureReveal = useReveal(0.15);

  const stats = [
    { value: "12M+", label: "Doses Administered" },
    { value: "4,150", label: "Registered Facilities" },
    { value: "94%", label: "Estimated Coverage*" },
    { value: "99.98%", label: "Service Uptime" },
  ] as const;

  // Hero title typing animation
  const fullHeroTitle = "National Immunization Management Portal";
  const typedHeroTitle = useTypewriter(fullHeroTitle, 42);
  const caretBlink = useBlinkCaret(
    typedHeroTitle.length < fullHeroTitle.length + 1
  );

  // Footer link structure (placeholder URLs)
  const footerLinks = {
    ministere: [
      { label: "La Ministre", href: "#" },
      { label: "Missions", href: "#" },
      { label: "Organigramme du Ministère", href: "#" },
      { label: "Budget annuel", href: "#" },
      { label: "Projets de performances", href: "#" },
      { label: "Aperçu historique", href: "#" },
    ],
    metiers: [
      { label: "Transition Numérique", href: "#" },
      { label: "Réforme de l'administration", href: "#" },
      { label: "Fonction publique", href: "#" },
      { label: "Développement de l'utilisation de l’Amazighe", href: "#" },
    ],
    utiles: [
      { label: "Contact", href: "#" },
      { label: "Appels d'offres", href: "#" },
      { label: "Suggestions", href: "#" },
    ],
    legal: [
      { label: "Politique de confidentialité", href: "#" },
      { label: "Mentions légales", href: "#" },
      { label: "Plan du site", href: "#" },
    ],
  } as const;

  return (
    <div
      id="top"
      className={`landing-root relative flex min-h-screen flex-col overflow-hidden ${darkMode ? "dark" : ""}`}
      role="main"
      aria-labelledby="landing-hero-title"
    >
      {/* Background gradient & decorative blur */}
      <div aria-hidden="true" className="landing-gradient-bg" />
      <div aria-hidden="true" className="landing-frost-orb" />

      {/* Sticky minimal nav (moved out of hero buttons) */}
      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-300 ${
          headerSolid
            ? "bg-white/85 shadow-sm border-b border-black/5 dark:bg-slate-900/80 dark:border-white/10"
            : "bg-white/40 dark:bg-slate-900/40"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-8 lg:px-12">
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md"
          >
            <img
              src="/material-ui-static/brand.png"
              alt="Ministry Emblem"
              className="h-9 w-auto object-contain drop-shadow-sm"
              loading="lazy"
              decoding="async"
            />
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="text-[11px] font-semibold tracking-wide text-primary-700 dark:text-primary-200">
                MINISTRY OF HEALTH
              </span>
              <span className="text-[10px] text-textSecondary dark:text-primary-300">
                National Immunization Directorate
              </span>
            </div>
          </a>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2">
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
            <button
              type="button"
              onClick={() => setLang(lang === "EN" ? "FR" : "EN")}
              className="inline-flex items-center justify-center rounded-md px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-primary-700 ring-1 ring-primary-600/20 hover:bg-primary-50 dark:text-primary-200 dark:ring-white/15 dark:hover:bg-primary-900/40"
              aria-label="Toggle language"
            >
              {lang}
            </button>
            {isAuth ? (
              <Button
                component={Link}
                to="/dashboards/welcome"
                size="small"
                variant="contained"
                color="primary"
                className="pill-primary"
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/sign-in"
                  size="small"
                  variant="text"
                  color="primary"
                  className="font-medium pill-outline"
                >
                  Sign In
                </Button>
                <Button
                  component={Link}
                  to="/sign-up"
                  size="small"
                  variant="contained"
                  color="primary"
                  className="pill-primary"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
          {/* Mobile actions always visible (no section nav) */}
          <div className="flex md:hidden items-center gap-2">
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
            <button
              type="button"
              onClick={() => setLang(lang === "EN" ? "FR" : "EN")}
              className="inline-flex items-center justify-center rounded-md px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-primary-700 ring-1 ring-primary-600/20 hover:bg-primary-50 dark:text-primary-200 dark:ring-white/15 dark:hover:bg-primary-900/40"
              aria-label="Toggle language"
            >
              {lang}
            </button>
            {isAuth ? (
              <Button
                component={Link}
                to="/dashboards/welcome"
                size="small"
                variant="contained"
                color="primary"
                className="pill-primary"
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/sign-in"
                  size="small"
                  variant="text"
                  color="primary"
                  className="pill-outline"
                >
                  Sign In
                </Button>
                <Button
                  component={Link}
                  to="/sign-up"
                  size="small"
                  variant="contained"
                  color="primary"
                  className="pill-primary"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Skip to content link for accessibility */}
      <a
        href="#features"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded bg-primary-600 px-4 py-2 text-white"
      >
        Skip to features
      </a>

      {/* Hero Section */}
      <Box className="flex flex-1 flex-col px-5 pb-14 pt-20 sm:px-8 md:pt-28 lg:px-12">
        <div
          ref={heroReveal.ref as React.RefObject<HTMLDivElement>}
          className={`mx-auto flex w-full max-w-7xl flex-col items-center gap-20 md:flex-row md:items-stretch md:gap-14 lg:gap-24 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${
            heroReveal.visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex w-full flex-col items-center md:w-1/2 md:items-start">
            {/* Ministry Badge */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-xs font-medium backdrop-blur dark:bg-white/10 dark:text-primary-100 shadow-sm">
              <img
                src="/material-ui-static/brand.png"
                alt="Ministry emblem"
                className="h-6 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
              <span className="tracking-wide text-[11px]">
                Official Government Portal
              </span>
            </div>
            <Typography
              id="landing-hero-title"
              variant={isMdUp ? "h2" : "h3"}
              component="h1"
              className="landing-hero-heading font-bold font-[--font-display]"
              gutterBottom
              aria-label={fullHeroTitle}
            >
              <span aria-hidden="true">{typedHeroTitle}</span>
              <span
                aria-hidden="true"
                className="landing-hero-caret ml-1 inline-block w-[0.55ch] select-none rounded-sm align-middle"
                style={{
                  opacity: caretBlink ? 1 : 0,
                  transition: "opacity 160ms linear",
                }}
              >
                &nbsp;
              </span>
            </Typography>
            <Typography
              variant="h6"
              className="landing-hero-sub mb-8 max-w-xl leading-relaxed"
            >
              Official Ministry platform for recording doses, monitoring
              coverage, coordinating cold-chain logistics, and producing
              regulatory & surveillance reports securely.
            </Typography>
            <Box className="flex flex-col gap-4 sm:flex-row">
              {isAuth ? (
                <Button
                  component={Link}
                  to="/dashboards/welcome"
                  variant="contained"
                  color="primary"
                  size="large"
                  aria-label="Go to dashboard"
                  className="pill-primary"
                >
                  Go to Dashboard
                </Button>
              ) : (
                <>
                  <Button
                    component={Link}
                    to="/sign-in"
                    variant="contained"
                    color="primary"
                    size="large"
                    aria-label="Authorized staff login"
                    className="pill-primary"
                  >
                    Staff Login
                  </Button>
                  <Button
                    component={Link}
                    to="/sign-up"
                    variant="outlined"
                    color="primary"
                    size="large"
                    aria-label="Register a health facility"
                    className="pill-outline"
                  >
                    Register Facility
                  </Button>
                </>
              )}
            </Box>
            <Typography
              variant="body2"
              className="landing-hero-meta mt-6 max-w-md"
            >
              {isAuth
                ? "You are signed in. Access to operational modules is governed by your role."
                : "Access restricted to authorized public health personnel. All user actions are logged and auditable."}
            </Typography>
          </div>
          <div className="flex w-full items-center justify-center md:w-1/2">
            <Paper
              elevation={3}
              className="relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-divider/40 bg-gradient-to-br from-white/65 via-white/40 to-primary-50/20 p-6 shadow-sm ring-1 ring-primary/5 transition-all duration-500 hover:shadow-lg dark:from-primary-900/10 dark:via-primary-900/5 dark:to-primary-900/0"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.65),transparent_65%)] dark:bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.06),transparent_65%)]" />
              {/* Watermark emblem */}
              <img
                src="/material-ui-static/brand.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 h-40 w-auto opacity-[0.07] saturate-150 contrast-125 dark:opacity-[0.18]"
                loading="lazy"
                decoding="async"
              />
              <Box className="relative flex h-full flex-col items-center justify-center gap-6">
                <VaccineDose3D />
                <Typography
                  variant="subtitle1"
                  color="text.secondary"
                  className="max-w-sm text-center"
                >
                  Digitally signed dose records with tamper‑evident audit and
                  real‑time synchronization.
                </Typography>
              </Box>
            </Paper>
          </div>
        </div>
      </Box>

      {/* Stats / Testimonial Band */}
      <section
        id="metrics"
        ref={statsReveal.ref as React.RefObject<HTMLElement>}
        aria-labelledby="stats-heading"
        className={`relative isolate mx-auto w-full max-w-7xl px-5 pb-10 pt-4 sm:px-8 sm:pb-16 lg:px-12 transition-all duration-700 ease-out motion-reduce:transition-none ${
          statsReveal.visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6"
        }`}
      >
        <div className="landing-stats-band absolute inset-0 -z-10" />
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-16">
          <div className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="stat-card flex flex-col items-start gap-1 text-left"
              >
                <span className="stat-value text-2xl tracking-tight">
                  {s.value}
                </span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="flex max-w-md flex-col gap-4 md:w-96">
            <h2
              id="stats-heading"
              className="text-sm font-semibold tracking-wide text-primary-600 dark:text-primary-300"
            >
              Operational Metrics
            </h2>
            <div className="relative rounded-xl border border-white/40 bg-white/70 p-6 text-xs leading-relaxed shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="mb-3 text-[13px] font-medium">
                Real‑time aggregated indicators supporting national immunization
                oversight.
              </p>
              <ul className="mb-3 list-inside list-disc space-y-1 text-[11px] text-textSecondary dark:text-textSecondary/80">
                <li>Role‑based secure access</li>
                <li>End‑to‑end audit logging</li>
                <li>Cold‑chain telemetry integration</li>
                <li>Standards (FHIR / CSV) export</li>
              </ul>
              <p className="mt-2 text-[10px] italic text-textSecondary dark:text-textSecondary/60">
                * Coverage figure indicative; official numbers released in
                quarterly epidemiological bulletins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Box
        id="features"
        ref={featureReveal.ref as React.RefObject<HTMLDivElement>}
        className={`px-5 pb-28 sm:px-8 lg:px-12 transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${
          featureReveal.visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
        component="section"
        aria-labelledby="features-heading"
      >
        <Typography
          variant="overline"
          className="tracking-wider text-primary-600 dark:text-primary-300"
        >
          Why choose us
        </Typography>
        <Typography
          id="features-heading"
          variant="h4"
          className="mb-10 font-semibold"
        >
          Designed for real-world vaccination workflows
        </Typography>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Paper
              key={f.title}
              className="feature-card group relative flex flex-col gap-4 rounded-xl p-6 transition-all hover:-translate-y-1 focus-within:shadow-lg"
              elevation={2}
              tabIndex={0}
              aria-label={`${f.title}: ${f.desc}`}
            >
              <div className="landing-feature-icon flex h-12 w-12 items-center justify-center rounded-lg shadow-inner transition group-hover:scale-110">
                {f.icon}
              </div>
              <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-primary/60 opacity-0 transition group-hover:opacity-100" />
              <Typography variant="h6" className="font-semibold">
                {f.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {f.desc}
              </Typography>
            </Paper>
          ))}
        </div>
      </Box>

      {/* Government style footer */}
      <footer
        id="footer"
        className="footer-all-white mt-auto w-full text-[13px] text-white"
        aria-labelledby="footer-heading"
      >
        <div className="relative border-t border-white/10 gov-footer-bg">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-12">
            {/* Brand / Address */}
            <div className="flex flex-col gap-4 lg:col-span-4">
              <div className="flex items-start gap-4">
                <img
                  src="/material-ui-static/brand.png"
                  alt="Emblème du Ministère"
                  className="h-14 w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <p className="text-[12.5px] font-medium leading-tight">
                  <span className="block text-[12px] font-semibold tracking-wide opacity-90">
                    Royaume du Maroc
                    <br />
                    Chef du Gouvernement
                  </span>
                  Ministère de la Transition Numérique et de la Réforme de
                  l’Administration
                </p>
              </div>
              <p className="text-[11.5px] leading-relaxed opacity-85">
                B.P : 1076, Rue Ahmed Cherkaoui, quartier administratif, Agdal,
                Rabat
              </p>
              <div
                className="flex items-center gap-4 pt-1"
                aria-label="Réseaux sociaux"
              >
                {[
                  {
                    label: "Facebook",
                    icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z",
                  },
                  {
                    label: "YouTube",
                    icon: "M10 15.5 16 12 10 8.5v7ZM21.8 8s-.2-1.4-.8-2c-.8-.8-1.7-.8-2.1-.9C16.7 5 12 5 12 5h0s-4.7 0-6.9.1c-.4 0-1.3.1-2.1.9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.6c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.9.7 2.4.8 1.8.2 7.6.3 7.6.3s4.7 0 6.9-.1c.4 0 1.3-.1 2.1-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.6C22 9.6 21.8 8 21.8 8Z",
                  },
                  {
                    label: "X",
                    icon: "M4 4h4l4.5 6.5L17 4h3l-6 8 6 8h-4l-4.5-6.5L7 20H4l6-8-6-8Z",
                  },
                  {
                    label: "LinkedIn",
                    icon: "M6 9h3v12H6zM7.5 4A1.75 1.75 0 1 1 7.5 7.5 1.75 1.75 0 0 1 7.5 4zM11 9h3v1.71A3.26 3.26 0 0 1 16.45 9C19 9 20 10.46 20 13.38V21h-3v-6.09c0-1.82-.35-2.91-1.62-2.91-1.3 0-1.88.93-1.88 2.91V21h-3z",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="group inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/20"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4 text-white opacity-80 transition group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <path d={s.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Column Links */}
            <div className="hidden sm:grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-8 lg:col-span-8 lg:grid-cols-3">
              <nav
                aria-labelledby="footer-ministere-heading"
                className="flex flex-col gap-4"
              >
                <h3
                  id="footer-ministere-heading"
                  className="text-[13px] font-semibold tracking-wide"
                >
                  Le Ministère
                </h3>
                <ul className="space-y-1.5">
                  {footerLinks.ministere.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="hover:underline focus-visible:underline underline-offset-2"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav
                aria-labelledby="footer-metiers-heading"
                className="flex flex-col gap-4"
              >
                <h3
                  id="footer-metiers-heading"
                  className="text-[13px] font-semibold tracking-wide"
                >
                  Nos Métiers
                </h3>
                <ul className="space-y-1.5">
                  {footerLinks.metiers.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="hover:underline focus-visible:underline underline-offset-2"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav
                aria-labelledby="footer-utiles-heading"
                className="flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <h3
                    id="footer-utiles-heading"
                    className="text-[13px] font-semibold tracking-wide"
                  >
                    Liens utiles
                  </h3>
                  <button
                    type="button"
                    aria-label="Partager"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/20"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5" />
                    </svg>
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {footerLinks.utiles.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="hover:underline focus-visible:underline underline-offset-2"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 space-y-1.5 text-[10.5px] opacity-80 leading-snug">
                  <p>
                    Système officiel d'enregistrement des doses. Utilisation
                    surveillée et journalisée.
                  </p>
                  <p>
                    Conformité sécurité & protection des données de santé
                    nationales.
                  </p>
                </div>
              </nav>
            </div>
            {/* Mobile collapsible sections */}
            <div className="sm:hidden flex flex-col divide-y divide-white/10 rounded-md border border-white/10 bg-white/5 backdrop-blur px-3 py-2">
              {[
                {
                  id: "m",
                  label: "Le Ministère",
                  items: footerLinks.ministere,
                },
                { id: "s", label: "Nos Métiers", items: footerLinks.metiers },
                { id: "u", label: "Liens utiles", items: footerLinks.utiles },
              ].map((sect) => (
                <details key={sect.id} className="group py-2" role="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold tracking-wide marker:hidden">
                    <span>{sect.label}</span>
                    <span className="ml-3 inline-block h-5 w-5 rounded-full bg-white/10 text-center text-[11px] leading-[20px] transition group-open:rotate-90">
                      ›
                    </span>
                  </summary>
                  <ul className="mt-2 space-y-1.5 pl-1 text-[12px]">
                    {sect.items.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className="hover:underline underline-offset-2"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
          {/* Bottom bar */}
          <div className="border-t border-white/10">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-[11px] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                {footerLinks.legal.map((l, idx) => (
                  <React.Fragment key={l.label}>
                    {idx > 0 && (
                      <span
                        className="hidden h-4 w-px bg-white/30 sm:inline"
                        aria-hidden="true"
                      />
                    )}
                    <a
                      href={l.href}
                      className="hover:underline decoration-white/60 underline-offset-2"
                    >
                      {l.label}
                    </a>
                  </React.Fragment>
                ))}
              </div>
              <div className="flex flex-col items-start gap-0.5 text-white/75 sm:items-end">
                <p className="leading-tight">
                  MIM Portal © {new Date().getFullYear()} Tous droits réservés
                </p>
                <p className="text-white/50 leading-tight text-[10px]">
                  Données indicatives. Soumises à validation officielle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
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
        className={`fixed bottom-6 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg ring-1 ring-black/10 transition-all hover:bg-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 dark:ring-white/10 dark:hover:bg-primary-500 ${
          showScrollTop
            ? "opacity-100 translate-y-0"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}

export default LandingPageView;
