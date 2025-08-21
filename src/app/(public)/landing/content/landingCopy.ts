// Centralized landing page copy (EN + FR)
// Keep this file purely data-oriented (no React nodes) for easy maintenance / future CMS swap.

export type LandingLocale = 'EN' | 'FR';

interface HeroCopy {
  badge: string;
  title: string; // may be unused if slogan parts used
  sloganHighlight: string;
  sloganTrail: string;
  subtitle: string;
  below: string;
  ctaPrimary: string;
  ctaSignIn: string;
  ctaSecondaryCmd?: string; // legacy optional
}
interface MetricsCopy {
  doses: string;
  travelers: string;
  uptime: string;
  coverage: string;
  secure: { title: string; desc: string };
  interoperable: { title: string; desc: string };
}
interface ComplianceCopy {
  heading1: string;
  heading2: string;
  intro: string;
  pills: string[];
  demoActions: { label: string; desc: string; kbd: string }[];
  deleteLabel: string;
  deleteDesc: string;
  learn: string;
}
interface HighlightItem { title: string; desc: string; tags: string[]; }
interface HighlightsCopy {
  section: string;
  title: string;
  blurb: string;
  items: HighlightItem[];
}
interface FeatureCardCopy { title: string; desc: string; }
interface FeaturesCopy {
  headingOver: string;
  heading: string;
  cards: FeatureCardCopy[]; // icons injected in component
}
interface TestimonialsCopy { over: string; title: string }
interface FaqCopy { over: string; title: string }
interface CtaCopy { title: string; subtitle: string; primary: string; secondary: string }
interface FooterCopy { communityTitle: string; communityDesc: string }

export interface LandingCopy {
  hero: HeroCopy;
  metrics: MetricsCopy;
  compliance: ComplianceCopy;
  highlights: HighlightsCopy;
  features: FeaturesCopy;
  testimonials: TestimonialsCopy;
  faq: FaqCopy;
  cta: CtaCopy;
  footer: FooterCopy;
}

export const landingCopy: Record<LandingLocale, LandingCopy> = {
  EN: {
    hero: {
      badge: 'Official Border Health Portal',
      title: 'Border Vaccination & Travel Clearance Portal',
      sloganHighlight: 'Trusted',
      sloganTrail: 'infrastructure for pre‑travel vaccination, certificate validation & cross‑border epidemiological vigilance.',
      subtitle: 'Unify traveler immunization history, schedule required doses, verify digital certificates and monitor cold‑chain integrity in real time.',
      below: 'Restricted to authorized health professionals (physicians, nurses, pharmacists). All events are fully audited.',
      ctaPrimary: 'Get Started →',
      ctaSignIn: 'Sign In',
      ctaSecondaryCmd: '$ npx immuni-cli@latest init',
    },
    metrics: {
      doses: 'Doses Verified',
      travelers: 'Travelers Cleared',
      uptime: 'Service Uptime',
      coverage: 'Cold‑Chain Compliance',
      secure: { title: 'Secure', desc: 'End‑to‑end encryption, RBAC, tamper‑evident logs.' },
      interoperable: { title: 'Interoperable', desc: 'FHIR / WHO DDCC, ICAO & EU DCC format support.' },
    },
    compliance: {
      heading1: 'Compliance',
      heading2: '& Safety by design.',
      intro: 'Built to satisfy WHO guidelines, IHR (2005), GDPR principles and national data residency controls while remaining clinician‑friendly.',
      pills: ['WHO / IHR aligned','Role based access','Tamper evidence','Cold‑chain telemetry','Traceable batches','Audit exports'],
      demoActions: [
        { label: 'Record dose', desc: 'Capture traveler dose', kbd: 'R' },
        { label: 'Verify cert.', desc: 'Scan QR credential', kbd: 'V' },
        { label: 'Report AEFI', desc: 'Adverse event log', kbd: 'E' },
      ],
      deleteLabel: 'Revoke credential',
      deleteDesc: 'Invalidate compromised certificate',
      learn: 'Learn more',
    },
    highlights: {
      section: 'Platform Highlights',
      title: 'Optimised for border vaccination workflows',
      blurb: 'From pre‑travel risk screening to certificate validation and pharmacovigilance—single cohesive stack with governance baked in.',
      items: [
        { title: 'Traveler Pre‑Screening', desc: 'Automated rules engine matches itinerary to country entry immunization requirements.', tags: ['Rules','Risk'] },
        { title: 'Dose Scheduling', desc: 'Clinical calendars auto‑resolve minimal intervals & catch‑up logic.', tags: ['Intervals','Reminders'] },
        { title: 'Cold Chain Monitoring', desc: 'Sensor ingestion & anomaly flags keep potency protected.', tags: ['Telemetry','Alerts'] },
        { title: 'Inventory Analytics', desc: 'Expiry, wastage & forecast dashboards reduce stockouts.', tags: ['Forecast','Wastage'] },
        { title: 'Certificate Validation', desc: 'Cryptographically signed QR credentials (DDCC / ICAO).', tags: ['DDCC','PKI'] },
        { title: 'AEFI Reporting', desc: 'Structured capture & escalation of adverse events.', tags: ['Safety','Escalation'] },
      ],
    },
    features: {
      headingOver: 'Why choose us',
      heading: 'Purpose‑built for clinicians at points of entry',
      cards: [
        { title: 'Unified Traveler Record', desc: 'Consolidated longitudinal immunization profile with provenance.' },
        { title: 'Smart Scheduling', desc: 'Automatic computation of required & booster doses pre‑departure.' },
        { title: 'Operational Intelligence', desc: 'Real‑time dashboards for throughput, coverage & cold‑chain deviations.' },
      ],
    },
    testimonials: { over: 'Field Impact', title: 'Validated in high‑volume corridors' },
    faq: { over: 'Questions fréquentes', title: "FAQ & Support d'adoption" },
    cta: {
      title: 'Accelerate safe cross‑border movement',
      subtitle: 'Launch a pilot or speak with our deployment team regarding certificate interoperability & analytics.',
      primary: 'Launch Pilot',
      secondary: 'Talk to Team',
    },
    footer: {
  communityTitle: 'Ministry Resources',
  communityDesc: 'Explore official policy, statistics, interoperability documentation and transparency reports.',
    },
  },
  FR: {
    hero: {
      badge: 'Portail Officiel Santé Frontières',
      title: 'Portail Vaccination Frontalière & Autorisations de Voyage',
      sloganHighlight: 'Fiable',
      sloganTrail: 'pour la pré‑vaccination des voyageurs, la validation des certificats et la vigilance épidémiologique transfrontalière.',
      subtitle: "Unifie l'historique vaccinal du voyageur, planifie les doses requises, vérifie les certificats numériques et surveille la chaîne du froid en temps réel.",
      below: "Accès réservé aux professionnels de santé autorisés (médecins, infirmiers, pharmaciens). Tous les événements sont tracés.",
      ctaPrimary: 'Commencer →',
      ctaSignIn: 'Se connecter',
      ctaSecondaryCmd: '$ npx immuni-cli@latest init',
    },
    metrics: {
      doses: 'Doses Vérifiées',
      travelers: 'Voyageurs Autorisés',
      uptime: 'Disponibilité Service',
      coverage: 'Conformité Chaîne Froid',
      secure: { title: 'Sécurisé', desc: 'Chiffrement bout‑en‑bout, rôles, journaux infalsifiables.' },
      interoperable: { title: 'Interopérable', desc: 'Formats FHIR / WHO DDCC, ICAO & EU DCC pris en charge.' },
    },
    compliance: {
      heading1: 'Conformité',
      heading2: '& Sécurité intégrées.',
      intro: "Conforme aux directives OMS, RSI (2005), principes RGPD et exigences nationales de résidence des données tout en restant centré soignant.",
      pills: ['Aligné OMS / RSI','Accès par rôles','Traçabilité','Télémétrie chaîne froid','Lots traçables','Exports audit'],
      demoActions: [
        { label: 'Enregistrer dose', desc: 'Saisir dose voyageur', kbd: 'R' },
        { label: 'Vérif. cert.', desc: 'Scanner QR certificat', kbd: 'V' },
        { label: 'Déclarer EMAI', desc: 'Effet indésirable', kbd: 'E' },
      ],
      deleteLabel: 'Révoquer certificat',
      deleteDesc: 'Invalider certificat compromis',
      learn: 'En savoir plus',
    },
    highlights: {
      section: 'Atouts Plateforme',
      title: 'Optimisée pour les flux vaccinaux frontaliers',
      blurb: "De l'évaluation préalable du risque à la validation des certificats et la pharmacovigilance—pile unifiée avec gouvernance intégrée.",
      items: [
        { title: 'Pré‑dépistage Voyageur', desc: 'Moteur de règles associe itinéraire & exigences vaccinales pays.', tags: ['Règles','Risque'] },
        { title: 'Planification Doses', desc: 'Calendriers cliniques calculent intervalles & rattrapage.', tags: ['Intervalles','Rappels'] },
        { title: 'Surveillance Chaîne Froid', desc: 'Ingestion capteurs & alertes anomalies protègent la puissance vaccinale.', tags: ['Télémétrie','Alertes'] },
        { title: 'Analytique Stocks', desc: 'Péremption, gaspillage & prévisions réduisent ruptures.', tags: ['Prévision','Gaspillage'] },
        { title: 'Validation Certificats', desc: 'QR signés cryptographiquement (DDCC / ICAO).', tags: ['DDCC','PKI'] },
        { title: 'Déclaration EMAI', desc: 'Capture structurée & escalade des effets indésirables.', tags: ['Sécurité','Alerte'] },
      ],
    },
    features: {
      headingOver: 'Pourquoi nous',
      heading: "Conçu pour les cliniciens aux points d'entrée",
      cards: [
        { title: 'Dossier Voyageur Unifié', desc: 'Profil vaccinal longitudinal consolidé avec provenance.' },
        { title: 'Planification Intelligente', desc: 'Calcul automatique des doses requises & rappels pré‑départ.' },
        { title: 'Intelligence Opérationnelle', desc: 'Tableaux temps réel: débit, couverture & anomalies chaîne froid.' },
      ],
    },
    testimonials: { over: 'Impact terrain', title: 'Validé sur corridors à fort volume' },
    faq: { over: 'Questions fréquentes', title: "FAQ & Support d'adoption" },
    cta: {
      title: 'Accélérez des passages frontaliers sûrs',
      subtitle: "Lancez un pilote ou échangez avec notre équipe sur l'interopérabilité certificats & analytique.",
      primary: 'Lancer Pilote',
      secondary: 'Contacter Équipe',
    },
    footer: {
  communityTitle: 'Ressources Ministérielles',
  communityDesc: 'Consultez politiques officielles, statistiques, documentation d’interopérabilité et rapports de transparence.',
    },
  },
};
