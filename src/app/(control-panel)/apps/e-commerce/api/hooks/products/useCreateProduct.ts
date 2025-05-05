import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ecommerceApi } from '../../ecommerceApi';
import { productsQueryKey } from './useProducts';
export const useCreateProduct = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ecommerceApi.createProduct,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: productsQueryKey });
		}
	});
};
