import { useQuery } from '@tanstack/react-query';
import { catalogApiService } from './catalogApiService';

export function useCatalog() {
  const vaccinesQuery = useQuery({
    queryKey: ['catalog','vaccines'],
    queryFn: () => catalogApiService.listVaccines()
  });
  const centersQuery = useQuery({
    queryKey: ['catalog','centers'],
    queryFn: () => catalogApiService.listCenters()
  });
  return {
    vaccines: vaccinesQuery.data || [],
    centers: centersQuery.data || [],
    vaccinesLoading: vaccinesQuery.isLoading,
    centersLoading: centersQuery.isLoading,
    refetchVaccines: vaccinesQuery.refetch,
    refetchCenters: centersQuery.refetch
  };
}
