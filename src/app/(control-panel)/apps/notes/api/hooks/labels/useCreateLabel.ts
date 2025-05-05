import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';
import { labelsQueryKey } from './useLabels';
export function useCreateLabel() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: notesApi.createLabel,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: labelsQueryKey });
		}
	});
}
