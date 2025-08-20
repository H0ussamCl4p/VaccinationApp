// Supported application roles (mapped from backend ROLE_*)
export type UserRole = 'user' | 'moderator' | 'admin' | 'root';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface AppUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  department?: string;
  phone?: string;
  region?: string;
  dateOfBirth?: string; // DD-MM-YYYY (as delivered by backend)
  twoFactorEnabled?: boolean; // mirror backend when available
  backendRole?: string; // original ROLE_* string when from root listing
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

// NewAppUser excludes runtime / derived fields not creatable directly
export type NewAppUser = Omit<AppUser, 'id' | 'createdAt' | 'updatedAt' | 'twoFactorEnabled' | 'backendRole'>;

// Raw backend user shape for root listing
export interface BackendUser {
  username: string;
  email: string;
  phoneNumber?: string;
  firstName: string;
  lastName: string;
  region?: string;
  department?: string;
  dateOfBirth?: string; // DD-MM-YYYY
  role: string; // e.g. ROLE_USER, ROLE_ROOT
  twoFactorEnabled?: boolean;
}

export function mapBackendUser(u: BackendUser, nowIso: string): AppUser {
  // Normalize role to lowercase without ROLE_
  const normRole = (u.role || '').replace(/^ROLE_/i, '').toLowerCase();
  const allowed: UserRole[] = ['user', 'moderator', 'admin', 'root'];
  const role: UserRole = (allowed as readonly string[]).includes(normRole)
    ? (normRole as UserRole)
    : 'user';
  return {
    id: u.username || u.email,
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    role,
    status: 'active',
    department: u.department,
    phone: u.phoneNumber,
  region: u.region,
  dateOfBirth: u.dateOfBirth,
  twoFactorEnabled: u.twoFactorEnabled,
  backendRole: u.role,
    createdAt: nowIso,
    updatedAt: nowIso
  };
}
