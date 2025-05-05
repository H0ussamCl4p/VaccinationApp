import { useQuery } from '@tanstack/react-query';
import { helpCenterApi } from '../../helpCenterApi';

export const guideCategoriesQueryKey = ['help-center', 'guide-categories'];

export const useGuideCategories = () => {
	return useQuery({
		queryFn: helpCenterApi.getGuideCategories,
		queryKey: guideCategoriesQueryKey
	});
};
