export async function login(email: string, password: string) {
  const res = await fetch('http://localhost:8080/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit', // Bearer flow
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  const data = await res.json();
  // Adjust key names if backend differs
  localStorage.setItem('accessToken', data.accessToken || data.access_token);
  if (data.refreshToken || data.refresh_token) {
    localStorage.setItem('refreshToken', data.refreshToken || data.refresh_token);
  }
  return data;
}
