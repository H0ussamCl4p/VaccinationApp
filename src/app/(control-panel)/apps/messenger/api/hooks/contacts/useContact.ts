import { useQuery } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';

export const contactQueryKey = (id: string) => ['messenger', 'contact', id] as const;

export function useContact(id: string) {
	return useQuery({
		queryFn: () => messengerApi.contacts.getById(id),
		queryKey: contactQueryKey(id),
		enabled: !!id
	});
}
