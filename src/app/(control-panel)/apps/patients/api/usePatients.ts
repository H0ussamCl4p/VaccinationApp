import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NewPatient, Patient, VaccineAssignment } from '../types/Patient';
import { patientsApiService } from './patientsApiService';

export interface UsePatientsOptions {
  q?: string;
  page?: number;
  size?: number;
}

export function usePatients(opts: UsePatientsOptions = {}) {
  const { q, page = 0, size = 20 } = opts;
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ['patients', { q, page, size }],
    queryFn: () => patientsApiService.list({ q, page, size })
  });

  // Normalize patients array & total for both array or paginated object responses
  const patients: Patient[] = Array.isArray(data) ? data : data?.content || [];
  const total: number = Array.isArray(data) ? patients.length : (data?.totalElements ?? patients.length);

  const addMutation = useMutation({
    mutationFn: (payload: NewPatient) => patientsApiService.create(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] })
  });
  const updateMutation = useMutation({
    mutationFn: (vars: { id: string; patch: Partial<Patient> }) => patientsApiService.update(vars.id, vars.patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] })
  });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => patientsApiService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] })
  });
  const assignMutation = useMutation({
    mutationFn: (vars: { id: string; assignment: Omit<VaccineAssignment,'id'> }) => patientsApiService.assignVaccine(vars.id, vars.assignment),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] })
  });

  const getOne = (id: string) => qc.fetchQuery({ queryKey: ['patients', 'detail', id], queryFn: () => patientsApiService.getById(id) });

  return {
    patients,
    total,
    isLoading,
    error,
    addPatient: (payload: NewPatient) => addMutation.mutateAsync(payload),
    updatePatient: (id: string, patch: Partial<Patient>) => updateMutation.mutateAsync({ id, patch }),
    deletePatient: (id: string) => deleteMutation.mutateAsync(id),
    assignVaccine: (id: string, assignment: Omit<VaccineAssignment,'id'>) => assignMutation.mutateAsync({ id, assignment }),
    getPatient: getOne,
    page,
    size,
    q
  };
}
