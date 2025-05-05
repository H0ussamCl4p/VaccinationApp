import { useMutation, useQueryClient } from '@tanstack/react-query';
import { aiImageGenApi } from '../../aiImageGenApi';
import { presetsQueryKey } from './usePresets';
export const useDeletePreset = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: aiImageGenApi.deletePreset,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: presetsQueryKey });
		}
	});
};
