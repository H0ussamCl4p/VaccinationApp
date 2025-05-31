import { ReactNode, useCallback, useState } from 'react';
import _ from 'lodash';
import type { MailboxMail } from '../../api/types';
import { MailboxAppContext } from './MailboxAppContext';

type MailboxProviderProps = {
	children: ReactNode;
};

export function MailboxAppProvider({ children }: MailboxProviderProps) {
	const [selectedMailIds, setSelectedMailIds] = useState<string[]>([]);
	const [searchText, setSearchTextState] = useState('');

	const selectAllMails = useCallback((mails: MailboxMail[]) => {
		setSelectedMailIds(mails.map((mail) => mail.id));
	}, []);

	const deselectAllMails = useCallback(() => {
		setSelectedMailIds([]);
	}, []);

	const toggleInSelectedMails = useCallback((mailId: string) => {
		setSelectedMailIds((prev) => _.xor(prev, [mailId]));
	}, []);

	const handleSetSearchText = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
		setSearchTextState(event.target.value || '');
	}, []);

	const value = {
		selectedMailIds,
		searchText,
		setSelectedMailIds,
		selectAllMails,
		deselectAllMails,
		toggleInSelectedMails,
		setSearchText: handleSetSearchText
	};

	return <MailboxAppContext.Provider value={value}>{children}</MailboxAppContext.Provider>;
}
