import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { centersApiService, CenterItem, NewCenterItem } from './centersApiService';

export function useCenters() {
  const qc = useQueryClient();
  const { data: centers = [], isLoading } = useQuery<CenterItem[]>({ queryKey: ['centers'], queryFn: () => centersApiService.list() });
  const createMutation = useMutation({ mutationFn: (d: NewCenterItem) => centersApiService.create(d), onSuccess: () => qc.invalidateQueries({ queryKey: ['centers'] }) });
  const updateMutation = useMutation({ mutationFn: (p: { id: string; patch: Partial<NewCenterItem> }) => centersApiService.update(p.id, p.patch), onSuccess: () => qc.invalidateQueries({ queryKey: ['centers'] }) });
  const deleteMutation = useMutation({ mutationFn: (id: string) => centersApiService.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['centers'] }) });

  return {
    centers,
    isLoading,
    addCenter: (d: NewCenterItem) => createMutation.mutateAsync(d),
    updateCenter: (id: string, patch: Partial<NewCenterItem>) => updateMutation.mutateAsync({ id, patch }),
    deleteCenter: (id: string) => deleteMutation.mutateAsync(id)
  };
}
