import { createContext, useContext, useState, ReactNode } from 'react';

type ContactsAppState = {
	searchText: string;
	setSearchText: (text: string) => void;
	resetSearchText: () => void;
};

const ContactsAppContext = createContext<ContactsAppState | null>(null);

export function ContactsAppProvider({ children }: { children: ReactNode }) {
	const [searchText, setSearchText] = useState('');

	const resetSearchText = () => {
		setSearchText('');
	};

	const value = {
		searchText,
		setSearchText,
		resetSearchText
	};

	return <ContactsAppContext.Provider value={value}>{children}</ContactsAppContext.Provider>;
}

export function useContactsApp() {
	const context = useContext(ContactsAppContext);

	if (!context) {
		throw new Error('useContactsApp must be used within a ContactsAppProvider');
	}

	return context;
}
