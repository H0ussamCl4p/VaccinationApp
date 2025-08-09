export type UserRole = 'admin' | 'staff' | 'nurse' | 'doctor' | 'viewer';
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
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export type NewAppUser = Omit<AppUser, 'id' | 'createdAt' | 'updatedAt'>;
