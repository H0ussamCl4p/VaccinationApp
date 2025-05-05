import { useQuery } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';

export const chatMessagesQueryKey = (chatId: string) => ['messenger', 'chat', chatId, 'messages'] as const;

export function useChatMessages(chatId: string) {
	return useQuery({
		queryFn: () => messengerApi.chats.getMessages(chatId),
		queryKey: chatMessagesQueryKey(chatId)
	});
}
