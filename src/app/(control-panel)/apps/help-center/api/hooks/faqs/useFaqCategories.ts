import { useQuery } from '@tanstack/react-query';
import { helpCenterApi } from '../../helpCenterApi';

export const faqCategoriesQueryKey = ['help-center', 'faq-categories'];

export const useFaqCategories = () => {
	return useQuery({
		queryFn: helpCenterApi.getFaqCategories,
		queryKey: faqCategoriesQueryKey
	});
};
