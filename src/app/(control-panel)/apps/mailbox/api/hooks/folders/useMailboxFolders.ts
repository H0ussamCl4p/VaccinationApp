import { useQuery } from '@tanstack/react-query';
import { mailboxApi } from '../../mailboxApi';

export const mailboxFoldersQueryKey = ['mailbox', 'folders'];

export const useMailboxFolders = () => {
	return useQuery({
		queryFn: mailboxApi.getFolders,
		queryKey: mailboxFoldersQueryKey
	});
};
