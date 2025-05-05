import { useMutation, useQueryClient } from '@tanstack/react-query';
import { aiImageGenApi } from '../../aiImageGenApi';
import { itemsQueryKey } from './useItems';

export const useUpdateItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: aiImageGenApi.updateItem,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: itemsQueryKey });
		}
	});
};
