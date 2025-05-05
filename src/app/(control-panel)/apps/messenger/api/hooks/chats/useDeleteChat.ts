import { useMutation, useQueryClient } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';
import { chatMessagesQueryKey } from './useChatMessages';
import { chatsQueryKey } from './useChats';

export function useDeleteChat() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: messengerApi.chats.delete,
		onSuccess: (_, chatId) => {
			queryClient.invalidateQueries({ queryKey: chatsQueryKey });
			queryClient.invalidateQueries({ queryKey: chatMessagesQueryKey(chatId) });
		}
	});
}
