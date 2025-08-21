import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useImperativeHandle,
} from "react";
import {
  FuseAuthProviderComponentProps,
  FuseAuthProviderState,
} from "@fuse/core/FuseAuthProvider/types/FuseAuthTypes";
import useLocalStorage from "@fuse/hooks/useLocalStorage";
import {
  authRefreshToken,
  authSignIn,
  authSignInWithToken,
  authSignUp,
  authUpdateDbUser,
  authVerifyLoginOtp,
  RegistrationResponse,
} from "@auth/authApi";
import { User } from "../../user";
import api, {
  removeGlobalHeaders,
  setGlobalHeaders,
  getGlobalHeaders,
} from "@/utils/api";
import { isTokenValid } from "./utils/jwtUtils";
import { authLogout } from "@auth/authApi";
import { USE_COOKIES } from "@/config/runtimeConfig";
import { useNavigate, useLocation } from "react-router";
import JwtAuthContext from "@auth/services/jwt/JwtAuthContext";
import { JwtAuthContextType } from "@auth/services/jwt/JwtAuthContext";
import { HTTPError } from "ky";
import { format, parse } from "date-fns";
import settingsConfig from "@/configs/settingsConfig";

// After a credential validation 401 (e.g., wrong current password) we suppress global sign-out
// for a short window to allow UI to display inline error without redirect churn.
let suppress401Until = 0;

// Fallback: ensure user has at least 'user' role so role-protected routes allow access
function normalizeUserRole<T extends { role?: any }>(user: T | null): T | null {
  if (!user) return user;
  let r = (user as any).role;

  const mapRole = (val: any) => {
    if (!val || (typeof val === "string" && val.trim() === "")) return "user";
    if (typeof val === "string") {
      // Convert backend style ROLE_ADMIN / ROLE_USER / ROLE_ROOT
      if (/^ROLE_/i.test(val)) {
        return val.replace(/^ROLE_/i, "").toLowerCase();
      }
      return val.toLowerCase();
    }
    if (Array.isArray(val)) {
      const mapped = val.map(mapRole).filter(Boolean);
      return mapped.length ? mapped : "user";
    }
    return val;
  };
  r = mapRole(r);
  (user as any).role = r;
  return user;
}
function JwtAuthProvider(props: FuseAuthProviderComponentProps) {
  const { ref, children, onAuthStateChanged } = props;
  const navigate = useNavigate();
  const location = useLocation();
  const loginRedirect =
    settingsConfig.loginRedirectUrl || "/dashboards/welcome";

  const {
    value: tokenStorageValue,
    setValue: setTokenStorageValue,
    removeValue: removeTokenStorageValue,
  } = useLocalStorage<string>("jwt_access_token");

  /**
   * Fuse Auth Provider State
   */
  const [authState, setAuthState] = useState<FuseAuthProviderState<User>>({
    authStatus: "configuring",
    isAuthenticated: false,
    user: null,
  });
  // Track scheduled proactive refresh timeout id
  const [refreshTimerId, setRefreshTimerId] = useState<number | null>(null);

  // Clear any existing proactive refresh timer
  const clearRefreshTimer = useCallback(() => {
    if (refreshTimerId) {
      clearTimeout(refreshTimerId);
      setRefreshTimerId(null);
    }
  }, [refreshTimerId]);

  // Decode JWT exp (seconds) helper
  const decodeExp = (token?: string | null): number | null => {
    if (!token) return null;
    try {
      const parts = token.split(".");
      if (parts.length < 2) return null;
      const payload = JSON.parse(
        atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"))
      );
      if (typeof payload.exp === "number") return payload.exp;
      return null;
    } catch {
      return null;
    }
  };

  // Schedule proactive refresh ~1 minute before expiry (min clamp 5s, max clamp 24h) for bearer mode only
  const scheduleProactiveRefresh = useCallback(
    (token?: string | null) => {
      if (USE_COOKIES) return; // cookies mode: backend/session handles rotation
      clearRefreshTimer();
      const exp = decodeExp(token);
      if (!exp) return; // no exp claim
      const nowSec = Date.now() / 1000;
      const secondsUntilExpiry = exp - nowSec;
      if (secondsUntilExpiry <= 90) return; // too close or already expired; rely on on-demand refresh
      const fireInMs = Math.max((secondsUntilExpiry - 60) * 1000, 5000); // fire 60s before, clamp >=5s
      const id = window.setTimeout(async () => {
        try {
          // Only refresh if still authenticated & token unchanged
          const current =
            localStorage.getItem("accessToken") ||
            localStorage.getItem("jwt_access_token");
          if (!current) return;
          const expNow = decodeExp(current);
          if (!expNow) return;
          const now = Date.now() / 1000;
          if (expNow - now <= 75) {
            // within 75s window
            await authRefreshToken().catch(() => {
              /* silent */
            });
            // Reschedule with possibly new token
            const updated =
              localStorage.getItem("accessToken") ||
              localStorage.getItem("jwt_access_token");
            scheduleProactiveRefresh(updated);
          } else {
            // If still far out (user may have obtained a newer longer token earlier), reschedule again
            scheduleProactiveRefresh(current);
          }
        } catch {
          /* silent */
        }
      }, fireInMs);
      setRefreshTimerId(id);
    },
    [clearRefreshTimer]
  );
  // Email awaiting OTP during 2FA login flow
  const [pendingOtpEmail, setPendingOtpEmail] = useState<string | null>(null);

  /**
   * Watch for changes in the auth state
   * and pass them to the FuseAuthProvider
   */
  useEffect(() => {
    if (onAuthStateChanged) {
      onAuthStateChanged(authState);
    }
  }, [authState, onAuthStateChanged]);

  /**
   * After authentication, fetch authoritative role via /api/me (backend may expose ROLE_ADMIN/ROLE_ROOT there)
   * to ensure navigation shows protected apps (Users / Vaccines / Centers) for elevated roles.
   */
  useEffect(() => {
    if (!authState.isAuthenticated || !authState.user) return;
    const currentRole = authState.user.role;
    // Skip if already elevated (admin/root present either as string or in array)
    const hasElevated = (() => {
      if (Array.isArray(currentRole))
        return currentRole.some((r) => ["admin", "root"].includes(String(r)));
      return ["admin", "root"].includes(String(currentRole));
    })();
    if (hasElevated) return;
    let cancelled = false;
    (async () => {
      try {
        const me: any = await api.get("me").json(); // prefixUrl adds /api
        const rawRole = (me && (me.role || me.roles)) as any;
        let resolved: any = rawRole;
        if (Array.isArray(rawRole)) {
          // Prefer root > admin > user
          if (rawRole.includes("ROLE_ROOT") || rawRole.includes("root"))
            resolved = "root";
          else if (rawRole.includes("ROLE_ADMIN") || rawRole.includes("admin"))
            resolved = "admin";
          else if (rawRole.includes("ROLE_USER") || rawRole.includes("user"))
            resolved = "user";
        }
        if (typeof resolved === "string") {
          if (/^ROLE_/i.test(resolved)) {
            resolved = resolved.replace(/^ROLE_/i, "").toLowerCase();
          } else {
            resolved = resolved.toLowerCase();
          }
        }
        if (!cancelled && resolved && resolved !== currentRole) {
          setAuthState((prev) =>
            prev.user
              ? { ...prev, user: { ...prev.user, role: resolved } }
              : prev
          );
        }
      } catch (e) {
        // silent: absence of elevated role means default navigation remains
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authState.isAuthenticated, authState.user]);

  /**
   * Attempt to auto login with the stored token
   */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const skipAuto =
      params.get("skipAuto") === "1" || params.get("noAuto") === "1";
    const isLanding = location.pathname === "/"; // legacy /landing removed
    const suppressAuto = skipAuto && isLanding;

    const attemptAutoLogin = async () => {
      if (suppressAuto) {
        console.debug("[auth] auto-login suppressed on landing page via flag");
        return false;
      }
      // Cookie-based mode: simply try /api/me; if success authenticate.
      if (USE_COOKIES) {
        try {
          const me: any = await api.get("me").json();
          const userData = normalizeUserRole(me as User);
          return userData;
        } catch {
          return false;
        }
      }
      // Support both legacy key and new minimal bearer key
      const accessToken =
        tokenStorageValue || localStorage.getItem("accessToken") || undefined;

      if (isTokenValid(accessToken)) {
        // Ensure global header so other API calls include it
        if (accessToken && !USE_COOKIES) {
          setGlobalHeaders({ Authorization: `Bearer ${accessToken}` });
        }
        try {
          const response = await authSignInWithToken(accessToken);
          const rawUser = (await response.json()) as User;
          const userData = normalizeUserRole(rawUser);
          return userData;
        } catch (error) {
          if (error instanceof HTTPError) {
            console.error("Auto login failed:", error.response.status);
          }
          // Fallback: decode JWT to synthesize minimal user (mirrors signIn path resilience)
          try {
            if (accessToken) {
              const [, payload] = accessToken.split(".");
              const decoded = JSON.parse(
                atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
              );
              const inferredEmail = decoded.email || decoded.sub;
              if (inferredEmail) {
                const fallbackUser = normalizeUserRole({
                  id: decoded.userId || decoded.id || inferredEmail,
                  role: decoded.role || decoded.roles || "user",
                  displayName: decoded.name || inferredEmail.split("@")[0],
                  email: inferredEmail,
                } as any);
                console.warn(
                  "[auth] auto-login constructed minimal user from token claims due to /me failure"
                );
                return fallbackUser as User;
              }
            }
          } catch (e) {
            console.error("[auth] auto-login JWT decode fallback failed", e);
          }
          return false;
        }
      }

      return false;
    };

    if (!authState.isAuthenticated) {
      attemptAutoLogin().then((userData) => {
        if (userData) {
          setAuthState({
            authStatus: "authenticated",
            isAuthenticated: true,
            user: userData,
          });
          // Schedule proactive refresh for bearer mode
          const tok = localStorage.getItem("accessToken") || tokenStorageValue;
          scheduleProactiveRefresh(tok);
          console.debug("[auth] auto-login success", { role: userData?.role });
          const params2 = new URLSearchParams(location.search);
          const skipAuto2 =
            params2.get("skipAuto") === "1" || params2.get("noAuto") === "1";
          if (!skipAuto2) {
            const onLanding = location.pathname === "/";
            const isAuthPage = location.pathname.startsWith("/sign-");
            const target = loginRedirect || "/";
            const isLoop = location.pathname === target; // already at destination
            if ((onLanding || isAuthPage) && !isLoop) {
              console.debug("[auth] auto-login redirect to", target);
              setTimeout(() => navigate(target, { replace: true }), 0);
            }
          }
        } else {
          if (!USE_COOKIES) {
            removeTokenStorageValue();
            removeGlobalHeaders(["Authorization"]);
          }
          setAuthState({
            authStatus: "unauthenticated",
            isAuthenticated: false,
            user: null,
          });
        }
      });
    }
    // eslint-disable-next-line
  }, [authState.isAuthenticated]);

  /**
   * Sign in
   */
  const signIn: JwtAuthContextType["signIn"] = useCallback(
    async (credentials) => {
      try {
        const result = await authSignIn(credentials);
        console.debug("[auth] raw login result", result);
        if (result.otpRequired) {
          // 2FA required: do not authenticate yet
          setPendingOtpEmail(result.email || credentials.email);
          setAuthState({
            authStatus: "unauthenticated",
            isAuthenticated: false,
            user: null,
          });
          return null; // indicate awaiting OTP
        }
        // Heuristic: some backends may not send explicit otpRequired flag but return a message referencing OTP
        if (!result.access_token && !result.user) {
          const msg = (result as any).message || "";
          if (/otp/i.test(msg)) {
            console.warn(
              "[auth] inferring OTP requirement from message (missing otpRequired flag)",
              msg
            );
            setPendingOtpEmail((result as any).email || credentials.email);
            setAuthState({
              authStatus: "unauthenticated",
              isAuthenticated: false,
              user: null,
            });
            return null;
          }
        }
        // Normal path (no 2FA) – some backends might omit the user object on the /login response
        let { user, access_token } = result as any;
        // Support alternative token field names
        if (!access_token) {
          access_token =
            (result as any).accessToken ||
            (result as any).token ||
            (result as any).jwt ||
            (result as any).id_token ||
            (result as any).idToken;
          if (access_token) {
            console.debug("[auth] remapped token field to access_token");
          }
        }
        // Support alternative user field names / nesting
        if (!user) {
          user =
            (result as any).userDto ||
            (result as any).userDetails ||
            (result as any).userInfo ||
            (result as any)?.data?.user ||
            (result as any)?.data?.userDto;
          if (user) {
            console.debug("[auth] remapped user field to user");
          }
        }
        if (access_token && !user) {
          console.warn(
            "[auth] login returned access_token but no user field; fetching /me"
          );
          try {
            const meResp = await authSignInWithToken(access_token);
            user = await meResp.json();
            console.debug("[auth] fetched user via /me", user);
          } catch (e) {
            console.error(
              "[auth] failed to fetch current user after login token acquisition",
              e
            );
            // As a resilience fallback, attempt to decode basic claims from JWT (sub/email) to build minimal user
            try {
              const [, payload] = access_token.split(".");
              const decoded = JSON.parse(
                atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
              );
              const inferredEmail =
                decoded.email || decoded.sub || credentials.email;
              if (inferredEmail) {
                user = {
                  id: decoded.userId || decoded.id || inferredEmail,
                  role: decoded.role || decoded.roles || "user",
                  displayName: decoded.name || inferredEmail.split("@")[0],
                  email: inferredEmail,
                } as any;
                console.warn(
                  "[auth] constructed minimal user from token claims due to /me failure",
                  user
                );
              }
            } catch (decodeErr) {
              console.error(
                "[auth] failed to decode JWT for fallback user",
                decodeErr
              );
            }
          }
        }

        if (!access_token) {
          console.error("[auth] login response missing access token");
          throw new Error("Login failed: missing access token.");
        }
        if (!user) {
          console.error(
            "[auth] login response still missing user after fallbacks"
          );
          throw new Error("Login failed: user unavailable.");
        }

        const normalized = normalizeUserRole(user);
        console.debug("[auth] raw login user", user, "normalized", normalized);
        setAuthState({
          authStatus: "authenticated",
          isAuthenticated: true,
          user: normalized,
        });
        scheduleProactiveRefresh(access_token);
        // Token handling skipped in cookie mode
        if (!USE_COOKIES) {
          setGlobalHeaders({ Authorization: `Bearer ${access_token}` });
          if (credentials.remember !== false) {
            setTokenStorageValue(access_token);
            console.debug("[auth] token persisted (remember=true)");
          } else {
            removeTokenStorageValue();
            console.debug(
              "[auth] token kept in-memory only (remember=false) — will not survive reload"
            );
          }
          // Mirror into unified keys used by bearer apiFetch wrapper
          try {
            localStorage.setItem("accessToken", access_token);
            if ((result as any)?.refreshToken) {
              localStorage.setItem(
                "refreshToken",
                (result as any).refreshToken
              );
            } else if ((result as any)?.refresh_token) {
              localStorage.setItem(
                "refreshToken",
                (result as any).refresh_token
              );
            }
          } catch {
            /* ignore */
          }
        }
        console.debug("[auth] signIn success -> navigating", {
          from: location.pathname,
          to: loginRedirect,
        });
        setTimeout(() => navigate(loginRedirect, { replace: true }), 0);
        return { ...result, user };
      } catch (error) {
        if (error instanceof HTTPError) {
          let bodySnippet = "";
          try {
            bodySnippet = (await error.response.clone().text()).slice(0, 500);
          } catch {
            /* ignore */
          }
          console.error("Sign in failed:", error.response.status, bodySnippet);
        }
        throw error;
      }
    },
    [setTokenStorageValue, removeTokenStorageValue, navigate]
  );

  const verifyOtp = useCallback<JwtAuthContextType["verifyOtp"]>(
    async ({ email, otp }) => {
      try {
        const session = await authVerifyLoginOtp({ email, otp });
        let { user } = session as any;
        // Remap possible token field names
        let access_token =
          (session as any).access_token ||
          (session as any).accessToken ||
          (session as any).token ||
          (session as any).jwt ||
          (session as any).id_token ||
          (session as any).idToken;
        // If still missing, try newly set localStorage value (interceptFetch may have processed New-Access-Token header)
        if (!access_token) {
          try {
            const gh = getGlobalHeaders();
            const authHeader = gh?.Authorization || gh?.authorization;
            if (authHeader?.startsWith("Bearer ")) {
              access_token = authHeader.replace(/^Bearer /i, "");
            }
          } catch {
            /* ignore */
          }
        }
        // Final fallback: token might already be persisted from header by intercept (async), so peek at latest localStorage
        if (!access_token) {
          try {
            const stored = localStorage.getItem("jwt_access_token");
            if (stored) access_token = stored;
          } catch {
            /* ignore */
          }
        }
        // Fallback: fetch /me if user missing but token present
        if (!user && access_token) {
          console.warn(
            "[auth] OTP verification returned token without user; fetching /me"
          );
          try {
            const meResp = await authSignInWithToken(access_token);
            user = await meResp.json();
          } catch (e) {
            console.error(
              "[auth] failed to fetch user after OTP token acquisition, attempting JWT decode fallback",
              e
            );
            try {
              const [, payload] = access_token.split(".");
              const decoded = JSON.parse(
                atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
              );
              const inferredEmail = decoded.email || decoded.sub || email;
              if (inferredEmail) {
                user = {
                  id: decoded.userId || decoded.id || inferredEmail,
                  role: decoded.role || decoded.roles || "user",
                  displayName: decoded.name || inferredEmail.split("@")[0],
                  email: inferredEmail,
                } as any;
                console.warn(
                  "[auth] constructed minimal user from token claims after OTP fallback",
                  user
                );
              }
            } catch (decodeErr) {
              console.error(
                "[auth] OTP JWT decode fallback failed (user still undefined)",
                decodeErr
              );
            }
          }
        }
        if (!access_token) {
          throw new Error(
            "OTP verification failed: missing access token (server did not provide one)."
          );
        }
        if (!user) {
          throw new Error("OTP verification failed: user unavailable");
        }
        const normalized = normalizeUserRole(user);
        console.debug("[auth] raw otp user", user, "normalized", normalized);
        if (!USE_COOKIES) {
          setGlobalHeaders({ Authorization: `Bearer ${access_token}` });
          setTokenStorageValue(access_token);
          try {
            localStorage.setItem("accessToken", access_token);
            if ((session as any)?.refreshToken) {
              localStorage.setItem(
                "refreshToken",
                (session as any).refreshToken
              );
            } else if ((session as any)?.refresh_token) {
              localStorage.setItem(
                "refreshToken",
                (session as any).refresh_token
              );
            }
          } catch {
            /* ignore */
          }
        }
        setAuthState({
          authStatus: "authenticated",
          isAuthenticated: true,
          user: normalized,
        });
        setPendingOtpEmail(null);
        scheduleProactiveRefresh(access_token);
        console.debug("[auth] verifyOtp success -> navigating", {
          from: location.pathname,
          to: loginRedirect,
        });
        setTimeout(() => navigate(loginRedirect, { replace: true }), 0);
        return { ...session, user: normalized };
      } catch (error) {
        if (error instanceof HTTPError) {
          console.error("OTP verification failed:", error.response.status);
        }
        throw error;
      }
    },
    [setTokenStorageValue, navigate]
  );

  /**
   * Sign up
   */
  const signUp: JwtAuthContextType["signUp"] = useCallback(
    async (data) => {
      try {
        // Normalize dateOfBirth to dd-MM-yyyy (day-month-year) for backend expectation
        let formattedDob: string | undefined;
        if (data.dateOfBirth) {
          if (data.dateOfBirth instanceof Date) {
            formattedDob = format(data.dateOfBirth, "dd-MM-yyyy");
          } else if (typeof data.dateOfBirth === "string") {
            // Try parsing assuming already dd-MM-yyyy or ISO
            const str = data.dateOfBirth as string;
            let parsed: Date | null = null;
            // Attempt dd-MM-yyyy first
            try {
              parsed = parse(str, "dd-MM-yyyy", new Date());
              if (isNaN(parsed.getTime())) parsed = null;
            } catch {
              parsed = null;
            }
            // Fallback: Date constructor (handles ISO)
            if (!parsed) {
              const temp = new Date(str);
              if (!isNaN(temp.getTime())) parsed = temp;
            }
            if (parsed) {
              formattedDob = format(parsed, "dd-MM-yyyy");
            }
          }
        }

        const signUpPayload = {
          username: data.email.split("@")[0] || data.name || data.lastName,
          email: data.email,
          password: data.password,
          phoneNumber: (data.phoneNumber || "").replace(/[^0-9]/g, ""),
          firstName: data.name,
          lastName: data.lastName,
          region: data.region,
          department: data.department,
          dateOfBirth: formattedDob,
          displayName: `${data.name} ${data.lastName}`.trim(),
        };
        const result = (await authSignUp(
          signUpPayload as any
        )) as RegistrationResponse;
        if (result.access_token && result.user) {
          // Immediate session (non-OTP flow fallback)
          const normalized = normalizeUserRole(result.user);
          console.debug(
            "[auth] raw signup user",
            result.user,
            "normalized",
            normalized
          );
          setAuthState({
            authStatus: "authenticated",
            isAuthenticated: true,
            user: normalized,
          });
          scheduleProactiveRefresh(result.access_token);
          if (!USE_COOKIES) {
            setTokenStorageValue(result.access_token);
            setGlobalHeaders({
              Authorization: `Bearer ${result.access_token}`,
            });
            try {
              localStorage.setItem("accessToken", result.access_token);
              if ((result as any)?.refreshToken) {
                localStorage.setItem(
                  "refreshToken",
                  (result as any).refreshToken
                );
              } else if ((result as any)?.refresh_token) {
                localStorage.setItem(
                  "refreshToken",
                  (result as any).refresh_token
                );
              }
            } catch {
              /* ignore */
            }
          }
          console.debug("[auth] signUp immediate session -> navigating", {
            from: location.pathname,
            to: loginRedirect,
          });
          setTimeout(() => navigate(loginRedirect, { replace: true }), 0);
        } else {
          // OTP / verification pending: mark unauthenticated but store transient info in state message
          setAuthState({
            authStatus: "unauthenticated",
            isAuthenticated: false,
            user: null,
          });
          // Redirect user to verification page with their email pre-filled
          if (data.email) {
            navigate(
              `/verify-account?email=${encodeURIComponent(data.email)}`,
              {
                replace: true,
              }
            );
          } else {
            navigate("/verify-account", { replace: true });
          }
        }
        return result;
      } catch (error) {
        if (error instanceof HTTPError) {
          console.error("Sign up failed:", error.response.status);
        }

        throw error;
      }
    },
    [setTokenStorageValue, navigate]
  );

  /**
   * Sign out
   */
  const signOut: JwtAuthContextType["signOut"] = useCallback(() => {
    clearRefreshTimer();
    // Capture refresh token before removal
    let refreshToken: string | null = null;
    try {
      refreshToken = localStorage.getItem("refreshToken");
    } catch {
      /* ignore */
    }
    // Fire and forget server logout (does not block UI)
    try {
      authLogout(refreshToken || undefined).catch(() => {
        /* ignore */
      });
    } catch {
      /* ignore */
    }
    if (!USE_COOKIES) {
      removeTokenStorageValue();
      removeGlobalHeaders(["Authorization"]);
      try {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      } catch {
        /* ignore */
      }
    }
    setAuthState({
      authStatus: "unauthenticated",
      isAuthenticated: false,
      user: null,
    });
    // Send user to landing root instead of sign-in (public marketing page)
    try {
      setTimeout(() => navigate("/", { replace: true }), 0);
    } catch {
      /* ignore */
    }
  }, [removeTokenStorageValue, navigate]);

  /**
   * Update user
   */
  const updateUser: JwtAuthContextType["updateUser"] = useCallback(
    async (_user) => {
      try {
        const response = await authUpdateDbUser(_user);
        return response;
      } catch (error) {
        if (error instanceof HTTPError) {
          console.error("Update user failed:", error.response.status);
        }

        throw error;
      }
    },
    []
  );

  /**
   * Refresh access token
   */
  const refreshToken: JwtAuthContextType["refreshToken"] =
    useCallback(async () => {
      try {
        const response = await authRefreshToken();
        return response;
      } catch (error) {
        if (error instanceof HTTPError) {
          console.error("Token refresh failed:", error.response.status);
        }

        throw error;
      }
    }, []);

  /**
   * Auth Context Value
   */
  const authContextValue = useMemo(
    () =>
      ({
        ...authState,
        signIn,
        signUp,
        signOut,
        updateUser,
        refreshToken,
        pendingOtpEmail,
        verifyOtp,
      }) as JwtAuthContextType,
    [
      authState,
      signIn,
      signUp,
      signOut,
      updateUser,
      refreshToken,
      pendingOtpEmail,
      verifyOtp,
    ]
  );

  /**
   * Expose methods to the FuseAuthProvider
   */
  useImperativeHandle(ref, () => ({
    signOut,
    updateUser,
  }));

  /**
   * Intercept fetch requests to refresh the access token
   */
  const interceptFetch = useCallback(() => {
    const { fetch: originalFetch } = window;

    window.fetch = async (...args) => {
      const [resource, config] = args;
      try {
        const response = await originalFetch(resource, config);
        const newAccessToken = response.headers.get("New-Access-Token");

        if (newAccessToken && !USE_COOKIES) {
          setGlobalHeaders({ Authorization: `Bearer ${newAccessToken}` });
          setTokenStorageValue(newAccessToken);
        }

        if (response.status === 401) {
          const url = response.url || "";
          let bodyText = "";
          try {
            bodyText = await response.clone().text();
          } catch {
            /* ignore */
          }
          const lowerBody = bodyText.toLowerCase();
          const isCredentialEndpoint = /\/auth\/(login|change-password)/i.test(
            url
          );
          const isCredentialMessage =
            /current password is incorrect|bad credentials|invalid password|wrong password/.test(
              lowerBody
            );
          const now = Date.now();
          const withinSuppression = now < suppress401Until;
          const extractAuthHeader = (): string | null => {
            const h = (config as any)?.headers;
            try {
              if (!h) return null;
              if (h instanceof Headers) return h.get("Authorization");
              if (Array.isArray(h)) {
                const pair = h.find(
                  (p) => p[0]?.toLowerCase?.() === "authorization"
                );
                return pair ? pair[1] : null;
              }
              if (typeof h === "object") {
                const key = Object.keys(h).find(
                  (k) => k.toLowerCase() === "authorization"
                );
                // @ts-ignore
                return key ? h[key] : null;
              }
            } catch {
              /* ignore */
            }
            return null;
          };
          const hadAuthHeader = extractAuthHeader();
          if (import.meta.env.DEV) {
            // eslint-disable-next-line no-console
            console.debug("[auth] 401 fetch intercept", {
              url,
              hadAuthHeader,
              withinSuppression,
            });
          }
          if (isCredentialEndpoint || isCredentialMessage) {
            suppress401Until = now + 2500; // suppress other immediate cascading 401 sign-outs
            console.warn(
              "[auth] 401 credential validation (no global sign-out):",
              { url, snippet: bodyText.slice(0, 160) }
            );
          } else if (hadAuthHeader) {
            // Defer sign-out: allow caller (apiFetch) to attempt refresh
            console.warn(
              "[auth] 401 with Authorization header (deferred sign-out):",
              url
            );
          } else if (!withinSuppression) {
            if (!USE_COOKIES) {
              signOut();
              console.error("Unauthorized request. User was signed out.");
            }
          } else {
            console.warn(
              "[auth] 401 suppressed due to recent credential failure (no sign-out):",
              url
            );
          }
        }

        return response;
      } catch (error) {
        if (error instanceof HTTPError && error.response.status === 401) {
          const url = error.response.url || "";
          let bodyText = "";
          try {
            bodyText = await error.response.clone().text();
          } catch {
            /* ignore */
          }
          const lowerBody = bodyText.toLowerCase();
          const isCredentialEndpoint = /\/auth\/(login|change-password)/i.test(
            url
          );
          const isCredentialMessage =
            /current password is incorrect|bad credentials|invalid password|wrong password/.test(
              lowerBody
            );
          const now = Date.now();
          const withinSuppression = now < suppress401Until;
          const extractAuthHeader = (): string | null => {
            const h = (config as any)?.headers;
            try {
              if (!h) return null;
              if (h instanceof Headers) return h.get("Authorization");
              if (Array.isArray(h)) {
                const pair = h.find(
                  (p) => p[0]?.toLowerCase?.() === "authorization"
                );
                return pair ? pair[1] : null;
              }
              if (typeof h === "object") {
                const key = Object.keys(h).find(
                  (k) => k.toLowerCase() === "authorization"
                );
                // @ts-ignore
                return key ? h[key] : null;
              }
            } catch {
              /* ignore */
            }
            return null;
          };
          const hadAuthHeader = extractAuthHeader();
          if (import.meta.env.DEV) {
            // eslint-disable-next-line no-console
            console.debug("[auth] 401 fetch intercept (error path)", {
              url,
              hadAuthHeader,
              withinSuppression,
            });
          }
          if (isCredentialEndpoint || isCredentialMessage) {
            suppress401Until = now + 2500;
            console.warn(
              "[auth] 401 (error) credential validation (no global sign-out):",
              { url, snippet: bodyText.slice(0, 160) }
            );
          } else if (hadAuthHeader) {
            console.warn(
              "[auth] 401 (error) with Authorization header (deferred sign-out):",
              url
            );
          } else if (!withinSuppression) {
            if (!USE_COOKIES) {
              signOut();
              console.error("Unauthorized request. User was signed out.");
            }
          } else {
            console.warn(
              "[auth] 401 (error) suppressed due to recent credential failure (no sign-out):",
              url
            );
          }
        }

        throw error;
      }
    };
  }, [setTokenStorageValue, signOut]);

  useEffect(() => {
    if (authState.isAuthenticated) {
      interceptFetch();
    }
  }, [authState.isAuthenticated, interceptFetch]);

  return <JwtAuthContext value={authContextValue}>{children}</JwtAuthContext>;
}

export default JwtAuthProvider;
