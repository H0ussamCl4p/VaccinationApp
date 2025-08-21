// Centralized links and route helper constants for dashboards

export const DASHBOARD_ROUTES = {
  welcome: '/dashboards/welcome',
  // future: inventory, analytics, reports, settings
};

export const QUICK_ACTION_LINKS: Record<string, string | undefined> = {
  newPatient: '/patients/new',
  schedule: '/appointments/schedule',
  report: '/reports/coverage'
};
