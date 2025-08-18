import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NewPatient, Patient, VaccineAssignment } from '../types/Patient';
import { patientsApiService } from './patientsApiService';

export function usePatients() {
  const qc = useQueryClient();
  const { data: patients = [], isLoading, error } = useQuery<Patient[]>({
    queryKey: ['patients'],
    queryFn: () => patientsApiService.list()
  });

  const addMutation = useMutation({
    mutationFn: (data: NewPatient) => patientsApiService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] })
  });
  const updateMutation = useMutation({
    mutationFn: (vars: { id: string; patch: Partial<Patient> }) => patientsApiService.update(vars.id, vars.patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] })
  });
  const assignMutation = useMutation({
    mutationFn: (vars: { id: string; assignment: Omit<VaccineAssignment,'id'> }) => patientsApiService.assignVaccine(vars.id, vars.assignment),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] })
  });

  return {
    patients,
    isLoading,
    error,
    addPatient: (data: NewPatient) => addMutation.mutateAsync(data),
    updatePatient: (id: string, patch: Partial<Patient>) => updateMutation.mutateAsync({ id, patch }),
    assignVaccine: (id: string, assignment: Omit<VaccineAssignment,'id'>) => assignMutation.mutateAsync({ id, assignment })
  };
}
