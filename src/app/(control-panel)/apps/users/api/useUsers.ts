import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppUser, NewAppUser, mapBackendUser } from '../types/User';
import { usersApiService } from './usersApiService';
import useUser from '@auth/useUser';
import { HTTPError } from 'ky';

interface UseUsersOptions {
	isRoot?: boolean;
}

export function useUsers(opts: UseUsersOptions = {}) {
  const qc = useQueryClient();
  const { data: authUser } = useUser();
  const roles: string[] = Array.isArray(authUser?.role)
    ? authUser?.role.map((r) => String(r))
    : authUser?.role
      ? [String(authUser.role)]
      : [];
  const inferredRoot = roles.some((r) => /(^|_)root$/i.test(r.replace(/^ROLE_/i, '').toLowerCase()));
  const explicitIsRoot = opts.isRoot || inferredRoot;

  const { data: usersData, isLoading, error } = useQuery({
    queryKey: ['users', explicitIsRoot ? 'root' : 'standard'],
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
  const removeByEmailMutation = useMutation({
    mutationFn: (email: string) => usersApiService.removeByEmail(email),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });
  const updateRoleMutation = useMutation({
    mutationFn: (vars: { email: string; role: string }) => usersApiService.updateRole(vars.email, vars.role),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] })
  });

  return {
    users,
    total,
    rawUsers,
    isLoading,
    error,
  isRoot: !!explicitIsRoot,
    refetchUsers: () => qc.invalidateQueries({ queryKey: ['users'] }),
    addUser: (data: NewAppUser) => addMutation.mutateAsync(data),
  addRootUser: (payload: {
    username: string; email: string; password: string; phoneNumber?: string; firstName: string; lastName: string; region?: string; department?: string; dateOfBirth?: string; role: string;
  }) => addRootMutation.mutateAsync(payload),
    updateUser: (id: string, patch: Partial<AppUser>) => updateMutation.mutateAsync({ id, patch }),
  removeUser: (id: string) => removeMutation.mutateAsync(id),
  removeUserByEmail: (email: string) => removeByEmailMutation.mutateAsync(email),
  updateUserRole: (email: string, role: string) => updateRoleMutation.mutateAsync({ email, role }),
  updateUserRoleLoading: updateRoleMutation.isPending
  };
}
