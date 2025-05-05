import { useQuery } from '@tanstack/react-query';
import { helpCenterApi } from '../../helpCenterApi';

export const faqsQueryKey = ['help-center', 'faqs'];

export const useFaqs = () => {
	return useQuery({
		queryFn: helpCenterApi.getFaqs,
		queryKey: faqsQueryKey
	});
};
