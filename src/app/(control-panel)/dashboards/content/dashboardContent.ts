// Centralized textual content for dashboards (welcome dashboard for now).
// Extend this structure as more dashboards are added.

export interface StatCopy {
  key: string; // identifier
  title: string;
}

export interface NextStepItemCopy {
  key: string;
  text: string;
}

export interface SystemStatusItemCopy {
  key: string;
  label: string;
  okText: string; // e.g., Operational / Healthy / OK
}

export interface QuickActionCopy {
  key: string;
  label: string;
  icon: string;
}

export interface WelcomeSelectorCopy {
  heading: string;
  body: string;
  cta: string;
  ctaAria: string;
  ctaAlert: string;
}

export interface WelcomeDashboardCopyBundle {
  greetingPrefix: string; // e.g., "Welcome," prefix before user name
  overviewIntro: string; // short sentence under heading
  aboutHeading: string;
  aboutBody: string;
  nextStepsHeading: string;
  nextSteps: NextStepItemCopy[];
  systemStatusHeading: string;
  systemStatusItems: SystemStatusItemCopy[];
  stats: StatCopy[]; // order defines rendering order
  quickActions: QuickActionCopy[];
  welcomeSelector: WelcomeSelectorCopy;
  notSignedInMessage: string;
  goToSignIn: string;
  footer: {
    copyright: string;
  links?: { key: string; label: string; href: string }[];
  madeWith?: string;
  };
}

export interface DashboardContent {
  welcome: WelcomeDashboardCopyBundle;
}

export const dashboardContent: DashboardContent = {
  welcome: {
    greetingPrefix: 'Welcome,',
    overviewIntro: "Here's an overview of your vaccination center performance and quick links to common tasks.",
    aboutHeading: 'About This Platform',
    aboutBody:
      'Manage vaccination operations with real‑time tracking of patients, doses, appointments and staff activities. Role‑based access ensures data security while analytics help improve coverage and efficiency.',
    nextStepsHeading: 'Next Steps',
    nextSteps: [
      { key: 'verifyAppointments', text: "Verify today's appointment list" },
      { key: 'reviewStock', text: 'Review low stock vaccine batches' },
      { key: 'exportReport', text: 'Export a coverage report' }
    ],
    systemStatusHeading: 'System Status',
    systemStatusItems: [
      { key: 'api', label: 'API', okText: 'Operational' },
      { key: 'db', label: 'DB', okText: 'Healthy' },
      { key: 'auth', label: 'Auth', okText: 'OK' }
    ],
    stats: [
      { key: 'patientsToday', title: 'Patients Today' },
      { key: 'dosesAdmin', title: 'Doses Admin.' },
      { key: 'appointments', title: 'Appointments' },
      { key: 'coveragePercent', title: 'Coverage %' },
      { key: 'adverseEvents', title: 'Adverse Events' },
      { key: 'avgWait', title: 'Avg Wait (m)' }
    ],
    quickActions: [
      { key: 'newPatient', label: 'New Patient', icon: 'lucide:user-plus' },
      { key: 'schedule', label: 'Schedule', icon: 'lucide:calendar-plus' },
      { key: 'report', label: 'Report', icon: 'lucide:file-text' }
    ],
    welcomeSelector: {
      heading: 'Welcome to Our Dashboard!',
      body: 'Explore the features and get started with your journey.',
      cta: 'Get Started',
      ctaAria: 'Get Started',
      ctaAlert: "Let's Get Started!"
    },
    notSignedInMessage: 'You are not signed in.',
    goToSignIn: 'Go to Sign In',
    footer: {
      copyright: `© ${new Date().getFullYear()} ImmuniPortal – All rights reserved`
    }
  }
};

export function getWelcomeDashboardCopy() {
  return dashboardContent.welcome;
}
