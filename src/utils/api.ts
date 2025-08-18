import ky, { KyInstance } from 'ky';
import { USE_COOKIES, CSRF_COOKIE_NAME, CSRF_HEADER_NAME } from '@/config/runtimeConfig';

// Raw value from env (may point to API origin). If not provided we will prefer window.location.origin (runtime host)
// instead of hard-coding localhost so that mobile devices (accessing via LAN IP) work correctly.
const DEFAULT_LOCAL_PLACEHOLDER = 'http://localhost:3000';
const hasCustomEnvBase = Boolean(import.meta?.env?.VITE_API_BASE_URL);
const rawProvidedBase = (import.meta?.env?.VITE_API_BASE_URL as string) || DEFAULT_LOCAL_PLACEHOLDER;

// Remove trailing slash and any trailing /api to avoid duplicating when we append /api in prefixUrl
function stripTerminalApi(path: string) {
	return path
		.replace(/\/$/, '') // remove single trailing slash
		.replace(/\/api$/i, '') // remove trailing /api
		.replace(/\/api\/$/i, ''); // remove trailing /api/
}

const normalizedProvided = stripTerminalApi(rawProvidedBase);

let apiUrl: URL;
try {
	apiUrl = new URL(normalizedProvided);
} catch {
	// Fallback to same-origin (will be adjusted by browser). Using location if available.
	apiUrl = new URL(window.location.origin);
}

let devApiBaseHost = apiUrl.hostname;
const PORT = Number(import.meta.env.VITE_PORT) || 3000;

// If we are in the browser, no explicit VITE_API_BASE_URL was given, and the current page is served
// from a different host than the placeholder (e.g. 192.168.x.x) adapt to window.location so that
// API calls stay same-origin and work on phones/tablets.
if (import.meta.env.DEV && !hasCustomEnvBase && typeof window !== 'undefined') {
	const currentHost = window.location.hostname;
	if (currentHost !== 'localhost' && currentHost !== '127.0.0.1' && currentHost !== devApiBaseHost) {
		devApiBaseHost = currentHost; // adopt runtime host (LAN IP)
	}
}

// If we adopted runtime host, prefer window.location.origin (keeps correct port if different)
const devApiBaseUrl = (import.meta.env.DEV && typeof window !== 'undefined' && devApiBaseHost === window.location.hostname)
	? window.location.origin
	: `${apiUrl.protocol}//${devApiBaseHost}:${PORT}`;

// Resolve final API base URL:
// If a custom base was explicitly provided, always use it (preserve its port) in all environments.
// Otherwise, in dev fallback to adaptive devApiBaseUrl logic; in prod use normalizedProvided or '/'.
export const API_BASE_URL = hasCustomEnvBase
	? normalizedProvided
	: (import.meta.env.DEV ? devApiBaseUrl : normalizedProvided || '/');

if (import.meta.env.DEV) {
	// Lightweight debug aid to surface misconfiguration early.
	// eslint-disable-next-line no-console
	console.debug('[api] DEV API_BASE_URL resolved to:', API_BASE_URL);
}

let globalHeaders: Record<string, string> = {};

export const api: KyInstance = ky.create({
	prefixUrl: `${API_BASE_URL.replace(/\/$/, '')}/api`,
	credentials: USE_COOKIES ? 'include' : undefined,
	hooks: {
		beforeRequest: [
			(request) => {
				Object.entries(globalHeaders).forEach(([key, value]) => {
					request.headers.set(key, value);
				});
				if (USE_COOKIES) {
					// CSRF: attach token from cookie on state-changing requests
					const method = request.method?.toUpperCase();
					if (method && !['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
						const csrfMatch = document?.cookie?.match(new RegExp(`(?:^|; )${CSRF_COOKIE_NAME}=([^;]*)`));
						const csrfToken = csrfMatch ? decodeURIComponent(csrfMatch[1]) : null;
						if (csrfToken && !request.headers.has(CSRF_HEADER_NAME)) {
							request.headers.set(CSRF_HEADER_NAME, csrfToken);
						}
					}
					// If backend uses cookies exclusively you might remove bearer header here after migration.
				}
				if (import.meta.env.DEV) {
					// eslint-disable-next-line no-console
					console.debug('[api] →', request.method, request.url, Object.fromEntries(request.headers.entries()));
				}
			}
		],
		afterResponse: [
			(_request, _options, response) => {
				if (import.meta.env.DEV) {
					if (!response.ok) {
						response
							.clone()
							.text()
							.then((body) => {
								// eslint-disable-next-line no-console
								console.error('[api] ←', response.status, response.url, body.slice(0, 400));
							})
							.catch(() => {});
					} else {
						// eslint-disable-next-line no-console
						console.debug('[api] ←', response.status, response.url);
					}
				}
				return response;
			}
		]
	},
	retry: {
		limit: 2,
		methods: ['get', 'put', 'head', 'delete', 'options', 'trace']
	}
});

export const setGlobalHeaders = (headers: Record<string, string>) => {
	globalHeaders = { ...globalHeaders, ...headers };
};

export const removeGlobalHeaders = (headerKeys: string[]) => {
	headerKeys.forEach((key) => {
		delete globalHeaders[key];
	});
};

export const getGlobalHeaders = () => {
	return globalHeaders;
};

export default api;
