import { useQuery } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';

export const contactsQueryKey = ['messenger', 'contacts'] as const;

export function useContacts() {
	return useQuery({
		queryFn: messengerApi.contacts.getAll,
		queryKey: contactsQueryKey
	});
}
