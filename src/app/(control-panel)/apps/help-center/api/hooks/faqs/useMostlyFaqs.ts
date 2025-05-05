import { useQuery } from '@tanstack/react-query';
import { helpCenterApi } from '../../helpCenterApi';

export const mostlyFaqsQueryKey = ['help-center', 'faqs', 'mostly'];

export const useMostlyFaqs = () => {
	return useQuery({
		queryFn: helpCenterApi.getMostlyFaqs,
		queryKey: mostlyFaqsQueryKey
	});
};
