import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppUser, NewAppUser, mapBackendUser } from '../types/User';
import { usersApiService } from './usersApiService';
import useUser from '@auth/useUser';
import { HTTPError } from 'ky';

interface UseUsersOptions {
  isRoot?: boolean;
  isAdmin?: boolean; // explicit admin mode (non-root)
}

export function useUsers(opts: UseUsersOptions = {}) {
  const qc = useQueryClient();
  const { data: authUser } = useUser();
  const roles: string[] = Array.isArray(authUser?.role)
    ? authUser?.role.map((r) => String(r))
    : authUser?.role
      ? [String(authUser.role)]
      : [];
  const normalizedRoles = roles.map(r => r.replace(/^ROLE_/i,'').toLowerCase());
  const inferredRoot = normalizedRoles.includes('root');
  const inferredAdmin = normalizedRoles.includes('admin');
  const explicitIsRoot = opts.isRoot || inferredRoot;
  const explicitIsAdmin = opts.isAdmin || (!explicitIsRoot && inferredAdmin);

  const { data: usersData, isLoading, error } = useQuery({
    queryKey: ['users', explicitIsRoot ? 'root' : explicitIsAdmin ? 'admin' : 'standard'],
    queryFn: async () => {
      const now = new Date().toISOString();
      if (explicitIsRoot) {
        const raw = await usersApiService.listRoot();
        return {
          total: raw.totalUsers,
          users: raw.users.map((u) => mapBackendUser(u, now)),
          rawUsers: raw.users
        };
      }
      if (explicitIsAdmin) {
        try {
          const raw = await usersApiService.listAdmin();
          // Admin endpoint may return {totalUsers, users} or a plain array; normalize
          if (Array.isArray(raw)) {
            const mapped = (raw as any[]).map((u: any) => mapBackendUser(u, now));
            return { total: mapped.length, users: mapped, rawUsers: raw };
          }
          const obj: any = raw as any;
          if (obj.users) {
            return { total: obj.totalUsers || obj.users.length, users: obj.users.map((u: any) => mapBackendUser(u, now)), rawUsers: obj.users };
          }
        } catch (e) {
          // if admin list fails fallback to standard list
          console.warn('[users] admin list failed, falling back to standard', e);
        }
      }
      try {
        const standard = await usersApiService.list();
        return { total: standard.length, users: standard, rawUsers: [] };
      } catch (e: any) {
        // Fallback: if backend doesn't expose /users for root, attempt root endpoint after 404/500 with NoResourceFound
        if (e instanceof HTTPError) {
          if ([404, 500].includes(e.response.status)) {
            try {
              const text = await e.response.clone().text();
              if (/No static resource/i.test(text)) {
                const raw = await usersApiService.listRoot();
                return {
                  total: raw.totalUsers,
                  users: raw.users.map((u) => mapBackendUser(u, now)),
                  rawUsers: raw.users
                };
              }
            } catch {/* ignore */}
          }
        }
        throw e;
      }
  },
  // Allow early attempt; we still correctly fallback if /users not present. Root path tried directly if explicitIsRoot.
  enabled: true
  });

  const users: AppUser[] = usersData?.users || [];
  const total = usersData?.total || users.length;
  const rawUsers = usersData?.rawUsers || [];

  const addMutation = useMutation({
    mutationFn: (data: NewAppUser) => usersApiService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });
  const addRootMutation = useMutation({
    mutationFn: (payload: {
      username: string;
      email: string;
      password: string;
      phoneNumber?: string;
      firstName: string;
      lastName: string;
      region?: string;
      department?: string;
      dateOfBirth?: string;
      role: string;
    }) => usersApiService.createRoot(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });
  const updateMutation = useMutation({
    mutationFn: (vars: { id: string; patch: Partial<AppUser> }) => usersApiService.update(vars.id, vars.patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });
  const removeMutation = useMutation({
    mutationFn: (id: string) => usersApiService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });
  const removeByEmailMutation = useMutation<{ id: string }, unknown, string>({
    mutationFn: async (email: string) => {
      if (explicitIsRoot) {
        await usersApiService.removeByEmail(email);
        return { id: email };
      }
      if (explicitIsAdmin) {
        await usersApiService.removeByEmailAdmin(email);
        return { id: email };
      }
      // fallback standard remove expects id; using email may not match but keep existing signature
      const res = await usersApiService.remove(email);
      return res;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });
  const updateRoleMutation = useMutation({
    mutationFn: (vars: { email: string; role: string }) => usersApiService.updateRole(vars.email, vars.role), // same endpoint for now (root/admin might share)
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });
  const addAdminMutation = useMutation({
    mutationFn: (payload: {
      username: string; email: string; password: string; phoneNumber?: string; firstName: string; lastName: string; region?: string; department?: string; dateOfBirth?: string; role: string;
    }) => usersApiService.createAdmin(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });

  return {
    users,
    total,
    rawUsers,
    isLoading,
    error,
	isRoot: !!explicitIsRoot,
	isAdmin: !!explicitIsAdmin,
    refetchUsers: () => qc.invalidateQueries({ queryKey: ['users'] }),
    addUser: (data: NewAppUser) => addMutation.mutateAsync(data),
  addRootUser: (payload: {
    username: string; email: string; password: string; phoneNumber?: string; firstName: string; lastName: string; region?: string; department?: string; dateOfBirth?: string; role: string;
  }) => addRootMutation.mutateAsync(payload),
  addAdminUser: (payload: {
    username: string; email: string; password: string; phoneNumber?: string; firstName: string; lastName: string; region?: string; department?: string; dateOfBirth?: string; role: string;
  }) => addAdminMutation.mutateAsync(payload),
    updateUser: (id: string, patch: Partial<AppUser>) => updateMutation.mutateAsync({ id, patch }),
  removeUser: (id: string) => removeMutation.mutateAsync(id),
  removeUserByEmail: (email: string) => removeByEmailMutation.mutateAsync(email),
  updateUserRole: (email: string, role: string) => updateRoleMutation.mutateAsync({ email, role }),
  updateUserRoleLoading: updateRoleMutation.isPending
  };
}
