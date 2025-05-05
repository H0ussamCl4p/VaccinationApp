import { useQuery } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';

export const labelsQueryKey = ['notes', 'labels'] as const;

export const useLabels = () => {
	return useQuery({
		queryFn: notesApi.getLabels,
		queryKey: labelsQueryKey
	});
};
