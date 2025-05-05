import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';
import { labelsQueryKey } from './useLabels';
import { labelQueryKey } from './useLabel';

export function useUpdateLabel() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: notesApi.updateLabel,
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: labelsQueryKey });
			queryClient.invalidateQueries({ queryKey: labelQueryKey(variables.id) });
		}
	});
}
