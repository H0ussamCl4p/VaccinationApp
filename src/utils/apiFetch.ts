const API = 'http://localhost:8080';

async function refreshTokenOnce(): Promise<boolean> {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return false;
  const r = await fetch(`${API}/api/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    body: JSON.stringify({ refreshToken }),
  });
  if (!r.ok) return false;
  const data = await r.json();
  if (data?.accessToken) localStorage.setItem('accessToken', data.accessToken);
  if (data?.refreshToken) localStorage.setItem('refreshToken', data.refreshToken);
  return true;
}

export async function apiFetch(path: string, init: RequestInit = {}) {
  const accessToken = localStorage.getItem('accessToken');
  const headers = new Headers(init.headers || {});
  if (!headers.get('Content-Type') && !(init.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug('[apiFetch] request', path, {
      hasAuth: !!accessToken,
      method: init.method || 'GET'
    });
  }

  const doFetch = () => fetch(`${API}${path}`, { ...init, headers, credentials: 'omit' });

  let res = await doFetch();
  if (res.status === 401 && (await refreshTokenOnce())) {
    const newAccess = localStorage.getItem('accessToken');
    if (newAccess) headers.set('Authorization', `Bearer ${newAccess}`);
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug('[apiFetch] retry after refresh', path);
    }
    res = await doFetch();
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}
