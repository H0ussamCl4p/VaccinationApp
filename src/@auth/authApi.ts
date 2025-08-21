import { User } from '@auth/user';
import UserModel from '@auth/user/models/UserModel';
import { PartialDeep } from 'type-fest';
import api from '@/utils/api';
import { apiPath, REGISTER_ENDPOINT } from '@/config/runtimeConfig';

export type AuthResponse = {
	user: User;
	access_token: string;
};

export type RegistrationResponse = {
	message: string;
	user?: User;
	access_token?: string;
};

export enum OtpPurpose {
	EMAIL_VERIFICATION = 'EMAIL_VERIFICATION',
	LOGIN_2FA = 'LOGIN_2FA',
	PASSWORD_RESET = 'PASSWORD_RESET'
}

export interface VerifyOtpPayload { email: string; otp: string; }
export interface VerifyOtpResponse { message: string; }

export interface ResendOtpPayload { email: string; purpose?: OtpPurpose; }
export interface ResendOtpResponse { message?: string; error?: string; timestamp?: string; }

/**
 * Refreshes the access token
 */
export async function authRefreshToken(): Promise<Response> {
	return api.post(apiPath('auth/refresh'), { retry: 0 });
}

/**
 * Sign in with token
 */
export async function authSignInWithToken(accessToken: string): Promise<Response> {
	return api.get(apiPath('me'), { headers: { Authorization: `Bearer ${accessToken}` } });
}

/**
 * Sign in
 */
// 2FA-aware login: may return OTP requirement instead of tokens
export async function authSignIn(credentials: { email: string; password: string }): Promise<AuthResponse & { otpRequired?: boolean; message?: string; email?: string; }> {
	return api.post(apiPath('auth/login'), { json: credentials }).json();
}

// Verify OTP for 2FA login path
export async function authVerifyLoginOtp(payload: { email: string; otp: string }): Promise<AuthResponse> {
	return api.post(apiPath('auth/verify-otp'), { json: payload }).json();
}

/**
 * Sign up
 */
export interface RegisterPayload {
	username: string; // backend expects 'username'
	email: string;
	password: string;
	phoneNumber?: string;
	firstName?: string; // optional mapping
	lastName?: string;
	region?: string;
	department?: string;
	dateOfBirth?: string; // ISO date string
	displayName?: string; // keep for compatibility if backend ignores
}

export async function authSignUp(data: RegisterPayload): Promise<RegistrationResponse> {
	// Backend returns 201 with { message: string } (and no token) for OTP flow
	const response = await api.post(apiPath(REGISTER_ENDPOINT), { json: data });
	// Try parse JSON body even if 201
	try {
		return await response.json();
	} catch {
		return { message: 'Registration submitted.' };
	}
}

export async function authVerifyRegistrationOtp(payload: VerifyOtpPayload): Promise<VerifyOtpResponse> {
	// Email verification purpose implicitly handled by backend verify endpoint
	return api.post(apiPath('auth/verify'), { json: payload }).json();
}

export async function authResendRegistrationOtp(payload: ResendOtpPayload): Promise<ResendOtpResponse> {
	return api.post(apiPath('auth/resend-otp'), { json: { ...payload, purpose: OtpPurpose.EMAIL_VERIFICATION } }).json();
}

// Alias for login 2FA resend (forces LOGIN_2FA purpose)
export async function authResendLoginOtp(payload: ResendOtpPayload): Promise<ResendOtpResponse> {
	return api.post(apiPath('auth/resend-otp'), { json: { ...payload, purpose: OtpPurpose.LOGIN_2FA } }).json();
}

/**
 * Forgot password request (mock). Always resolves with generic success message.
 */
export async function authForgotPassword(email: string): Promise<{ message: string; devOtp?: string }> {
	return api.post(apiPath('auth/forgot-password'), { json: { email } }).json();
}

/**
 * Reset password (mock). Always succeeds if token & password provided.
 */
export async function authResetPassword(data: { email: string; otp: string; password: string; }): Promise<{ message: string }> {
	return api.post(apiPath('auth/reset-password'), { json: data }).json();
}

/**
 * Get user by id
 */
export async function authGetDbUser(userId: string): Promise<User> {
	return api.get(apiPath(`auth/user/${userId}`)).json();
}

/**
 * Get user by email
 */
export async function authGetDbUserByEmail(email: string): Promise<User> {
	return api.get(apiPath(`auth/user-by-email/${email}`)).json();
}

/**
 * Update user
 */
export function authUpdateDbUser(user: PartialDeep<User>): Promise<Response> {
	return api.put(apiPath(`users/${user.id}`), { json: UserModel(user) });
}

/**
 * Create user
 */
export async function authCreateDbUser(user: PartialDeep<User>): Promise<User> {
	return api.post(apiPath('users'), { json: UserModel(user) }).json();
}

/**
 * Logout endpoint: invalidates server-side refresh token/session
 */
export async function authLogout(refreshToken?: string): Promise<Response> {
	try {
		return await api.post(apiPath('auth/logout'), {
			json: refreshToken ? { refreshToken } : undefined
		});
	} catch (e) {
		// Swallow network/server errors; client will still clear local auth state
		throw e;
	}
}
