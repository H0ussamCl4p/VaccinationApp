import { useQuery } from '@tanstack/react-query';
import { academyApi } from '../../academyApi';

export const categoriesQueryKey = ['academy', 'categories'];

export const useCategories = () => {
	return useQuery({
		queryKey: categoriesQueryKey,
		queryFn: academyApi.getCategories
	});
};
