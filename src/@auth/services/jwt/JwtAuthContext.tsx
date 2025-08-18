import { FuseAuthProviderState } from "@fuse/core/FuseAuthProvider/types/FuseAuthTypes";
import { User } from "@auth/user";
import { createContext } from "react";
import {
  JwtSignInPayload,
  JwtSignUpPayload,
} from "@auth/services/jwt/JwtAuthProvider";
import { RegistrationResponse } from "@auth/authApi";

export type JwtAuthContextType = FuseAuthProviderState<User> & {
  updateUser: (U: User) => Promise<Response>;
  signIn?: (
    credentials: JwtSignInPayload
  ) => Promise<{ user: User; access_token: string } | null>;
  signUp?: (U: JwtSignUpPayload) => Promise<RegistrationResponse | null>;
  signOut?: () => void;
  refreshToken?: () => Promise<string | Response>;
  /** Email awaiting OTP verification after a 2FA-required login attempt */
  pendingOtpEmail?: string | null;
  /** Verify OTP for 2FA login path; resolves with session tokens */
  verifyOtp?: (data: {
    email: string;
    otp: string;
  }) => Promise<{ user: User; access_token: string } | null>;
};

const defaultAuthContext: JwtAuthContextType = {
  authStatus: "configuring",
  isAuthenticated: false,
  user: null,
  updateUser: null,
  signIn: null,
  signUp: null,
  signOut: null,
  refreshToken: null,
  pendingOtpEmail: null,
  verifyOtp: null,
};

const JwtAuthContext = createContext<JwtAuthContextType>(defaultAuthContext);

export default JwtAuthContext;
