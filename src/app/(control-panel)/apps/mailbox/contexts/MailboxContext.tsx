import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import _ from 'lodash';
import type { MailboxMail } from '../api/types';

type MailboxContextType = {
	selectedMailIds: string[];
	searchText: string;
	setSelectedMailIds: (mailIds: string[]) => void;
	selectAllMails: (mails: MailboxMail[]) => void;
	deselectAllMails: () => void;
	toggleInSelectedMails: (mailId: string) => void;
	setSearchText: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const MailboxContext = createContext<MailboxContextType | undefined>(undefined);

type MailboxProviderProps = {
	children: ReactNode;
};

export function MailboxProvider({ children }: MailboxProviderProps) {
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

	return <MailboxContext.Provider value={value}>{children}</MailboxContext.Provider>;
}

export function useMailbox() {
	const context = useContext(MailboxContext);

	if (context === undefined) {
		throw new Error('useMailbox must be used within a MailboxProvider');
	}

	return context;
}
