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
  RegistrationResponse,
} from "@auth/authApi";
import { User } from "../../user";
import { removeGlobalHeaders, setGlobalHeaders } from "@/utils/api";
import { isTokenValid } from "./utils/jwtUtils";
import { useNavigate } from "react-router";
import JwtAuthContext from "@auth/services/jwt/JwtAuthContext";
import { JwtAuthContextType } from "@auth/services/jwt/JwtAuthContext";
import { HTTPError } from "ky";
import { format, parse } from "date-fns";

export type JwtSignInPayload = {
  email: string;
  password: string;
};

export type JwtSignUpPayload = {
  name: string;
  lastName: string;
  phoneNumber: string;
  region: string;
  department: string;
  email: string;
  password: string;
  dateOfBirth?: string | Date | null;
};

function JwtAuthProvider(props: FuseAuthProviderComponentProps) {
  const { ref, children, onAuthStateChanged } = props;
  const navigate = useNavigate();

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
   * Attempt to auto login with the stored token
   */
  useEffect(() => {
    const attemptAutoLogin = async () => {
      const accessToken = tokenStorageValue;

      if (isTokenValid(accessToken)) {
        try {
          const response = await authSignInWithToken(accessToken);
          const userData = (await response.json()) as User;
          return userData;
        } catch (error) {
          if (error instanceof HTTPError) {
            console.error("Auto login failed:", error.response.status);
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
        } else {
          removeTokenStorageValue();
          removeGlobalHeaders(["Authorization"]);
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
        const session = await authSignIn(credentials);
        setAuthState({
          authStatus: "authenticated",
          isAuthenticated: true,
          user: session.user,
        });
        setTokenStorageValue(session.access_token);
        setGlobalHeaders({ Authorization: `Bearer ${session.access_token}` });
        navigate("/dashboards/welcome", { replace: true });
        return session;
      } catch (error) {
        if (error instanceof HTTPError) {
          console.error("Sign in failed:", error.response.status);
        }

        throw error;
      }
    },
    [setTokenStorageValue]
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
          setAuthState({
            authStatus: "authenticated",
            isAuthenticated: true,
            user: result.user,
          });
          setTokenStorageValue(result.access_token);
          setGlobalHeaders({ Authorization: `Bearer ${result.access_token}` });
          navigate("/dashboards/welcome", { replace: true });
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
    removeTokenStorageValue();
    removeGlobalHeaders(["Authorization"]);
    setAuthState({
      authStatus: "unauthenticated",
      isAuthenticated: false,
      user: null,
    });
  }, [removeTokenStorageValue]);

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
      }) as JwtAuthContextType,
    [authState, signIn, signUp, signOut, updateUser, refreshToken]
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

        if (newAccessToken) {
          setGlobalHeaders({ Authorization: `Bearer ${newAccessToken}` });
          setTokenStorageValue(newAccessToken);
        }

        if (response.status === 401) {
          signOut();
          console.error("Unauthorized request. User was signed out.");
        }

        return response;
      } catch (error) {
        if (error instanceof HTTPError && error.response.status === 401) {
          signOut();
          console.error("Unauthorized request. User was signed out.");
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
