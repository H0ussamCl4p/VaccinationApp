import { useQuery } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';

export const chatsQueryKey = ['messenger', 'chats'] as const;

export function useChats() {
	return useQuery({
		queryFn: messengerApi.chats.getAll,
		queryKey: chatsQueryKey
	});
}
