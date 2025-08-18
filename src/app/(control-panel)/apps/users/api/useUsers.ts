import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppUser, NewAppUser } from '../types/User';
import { usersApiService } from './usersApiService';

export function useUsers() {
  const qc = useQueryClient();
  const { data: users = [], isLoading, error } = useQuery<AppUser[]>({
    queryKey: ['users'],
    queryFn: () => usersApiService.list()
  });

  const addMutation = useMutation({
    mutationFn: (data: NewAppUser) => usersApiService.create(data),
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

  return {
    users,
    isLoading,
    error,
    addUser: (data: NewAppUser) => addMutation.mutateAsync(data),
    updateUser: (id: string, patch: Partial<AppUser>) => updateMutation.mutateAsync({ id, patch }),
    removeUser: (id: string) => removeMutation.mutateAsync(id)
  };
}
