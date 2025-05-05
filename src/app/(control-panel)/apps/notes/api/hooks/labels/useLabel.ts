import { useQuery } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';

export const labelQueryKey = (labelId: string) => ['notes', 'labels', labelId] as const;

export const useLabel = (labelId: string) => {
	return useQuery({
		queryFn: () => notesApi.getLabel(labelId),
		queryKey: labelQueryKey(labelId),
		enabled: !!labelId
	});
};
