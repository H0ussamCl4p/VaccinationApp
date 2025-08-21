export const getAccessToken = () => localStorage.getItem("access_token");
export const getRefreshToken = () => localStorage.getItem("refresh_token");
export const setTokens = (a: string, r?: string) => {
  localStorage.setItem("access_token", a);
  if (r) localStorage.setItem("refresh_token", r);
};
