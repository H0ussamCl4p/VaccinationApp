import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vaccinesApiService, VaccineItem, NewVaccineItem } from './vaccinesApiService';

export function useVaccines() {
  const qc = useQueryClient();
  const { data: vaccines = [], isLoading } = useQuery<VaccineItem[]>({ queryKey: ['vaccines'], queryFn: () => vaccinesApiService.list() });

  const createMutation = useMutation({ mutationFn: (d: NewVaccineItem) => vaccinesApiService.create(d), onSuccess: () => qc.invalidateQueries({ queryKey: ['vaccines'] }) });
  const updateMutation = useMutation({ mutationFn: (v: { id: string; patch: Partial<NewVaccineItem> }) => vaccinesApiService.update(v.id, v.patch), onSuccess: () => qc.invalidateQueries({ queryKey: ['vaccines'] }) });
  const deleteMutation = useMutation({ mutationFn: (id: string) => vaccinesApiService.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['vaccines'] }) });

  return {
    vaccines,
    isLoading,
    addVaccine: (d: NewVaccineItem) => createMutation.mutateAsync(d),
    updateVaccine: (id: string, patch: Partial<NewVaccineItem>) => updateMutation.mutateAsync({ id, patch }),
    deleteVaccine: (id: string) => deleteMutation.mutateAsync(id)
  };
}
