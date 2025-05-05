import { useMutation, useQueryClient } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';
import { chatsQueryKey } from './useChats';

export function useCreateChat() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: messengerApi.chats.create,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: chatsQueryKey });
		}
	});
}
