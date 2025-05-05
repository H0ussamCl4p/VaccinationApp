import { createContext, useCallback, useContext, useState } from 'react';

type NotificationPanelContextType = {
	isOpen: boolean;
	toggle: () => void;
	open: () => void;
	close: () => void;
};

const NotificationPanelContext = createContext<NotificationPanelContextType | null>(null);

export function NotificationPanelProvider({ children }: { children: React.ReactNode }) {
	const [isOpen, setIsOpen] = useState(false);

	const toggle = useCallback(() => {
		setIsOpen((prev) => !prev);
	}, []);

	const open = useCallback(() => {
		setIsOpen(true);
	}, []);

	const close = useCallback(() => {
		setIsOpen(false);
	}, []);

	return (
		<NotificationPanelContext.Provider value={{ isOpen, toggle, open, close }}>
			{children}
		</NotificationPanelContext.Provider>
	);
}

export function useNotificationPanel() {
	const context = useContext(NotificationPanelContext);

	if (!context) {
		throw new Error('useNotificationPanel must be used within a NotificationPanelProvider');
	}

	return context;
}
