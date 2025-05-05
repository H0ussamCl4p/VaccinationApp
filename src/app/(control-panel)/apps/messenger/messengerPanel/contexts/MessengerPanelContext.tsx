import { createContext, useCallback, useContext, useState } from 'react';

type MessengerPanelContextType = {
	selectedChatId: string;
	open: boolean;
	setSelectedChatId: (chatId: string) => void;
	removeSelectedChatId: () => void;
	toggleChatPanel: () => void;
	openChatPanel: () => void;
	closeChatPanel: () => void;
};

const MessengerPanelContext = createContext<MessengerPanelContextType | undefined>(undefined);

export function MessengerPanelProvider({ children }: { children: React.ReactNode }) {
	const [selectedChatId, setSelectedChatId] = useState('');
	const [open, setOpen] = useState(false);

	const removeSelectedChatId = useCallback(() => {
		setSelectedChatId('');
	}, []);

	const toggleChatPanel = useCallback(() => {
		setOpen((prev) => !prev);
	}, []);

	const openChatPanel = useCallback(() => {
		setOpen(true);
	}, []);

	const closeChatPanel = useCallback(() => {
		setOpen(false);
	}, []);

	const value = {
		selectedChatId,
		open,
		setSelectedChatId,
		removeSelectedChatId,
		toggleChatPanel,
		openChatPanel,
		closeChatPanel
	};

	return <MessengerPanelContext.Provider value={value}>{children}</MessengerPanelContext.Provider>;
}

export function useMessengerPanel() {
	const context = useContext(MessengerPanelContext);

	if (context === undefined) {
		throw new Error('useMessengerPanel must be used within a MessengerPanelProvider');
	}

	return context;
}
