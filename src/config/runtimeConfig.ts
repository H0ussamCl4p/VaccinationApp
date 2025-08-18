// Centralized runtime configuration helpers
// Provides typed & normalized access to environment-driven feature flags.

export const IS_DEV = import.meta.env.DEV;
export const IS_PROD = import.meta.env.PROD;

// Toggle usage of mock (MSW) endpoints under /mock/* namespace.
export const USE_MOCKS = (import.meta.env.VITE_USE_MOCKS || 'false').toLowerCase() === 'true';

// Future flags (add as needed):
// export const ENABLE_DEBUG_API = (import.meta.env.VITE_DEBUG_API || 'false').toLowerCase() === 'true';

// Helper to prefix a relative API resource path with mock/ when mocks enabled.
export function apiPath(p: string) {
  return USE_MOCKS ? `mock/${p.replace(/^mock\//,'')}` : p;
}

// Optionally surface a small env label (can be read by layout components)
export const ENV_LABEL = USE_MOCKS ? 'MOCK' : (IS_DEV ? 'DEV' : 'PROD');

// Auth endpoints (allow override)
export const REGISTER_ENDPOINT = (import.meta.env.VITE_REGISTER_ENDPOINT || 'auth/register');
export const USE_COOKIES = (import.meta.env.VITE_USE_COOKIES || 'false').toLowerCase() === 'true';
export const CSRF_COOKIE_NAME = import.meta.env.VITE_CSRF_COOKIE_NAME || 'XSRF-TOKEN';
export const CSRF_HEADER_NAME = import.meta.env.VITE_CSRF_HEADER_NAME || 'X-XSRF-TOKEN';

// OTP resend cooldown (seconds)
export const RESEND_OTP_COOLDOWN_SECONDS = (() => {
  const raw = (import.meta.env.VITE_RESEND_OTP_COOLDOWN_SECONDS as string) || '';
  const parsed = parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 10; // default 10s
})();
