import { createContext, useState, useContext, ReactNode } from 'react';
import { ScrumboardCard } from '../api/types';

// Define the context type
type ScrumboardAppContextType = {
	cardDialog: {
		open: boolean;
		data: ScrumboardCard | null;
	};
	openCardDialog: (card: ScrumboardCard) => void;
	closeCardDialog: () => void;
};

// Create the context
const ScrumboardAppContext = createContext<ScrumboardAppContextType | null>(null);

// Initial state
const initialState = {
	cardDialog: {
		open: false,
		data: null
	}
};

// Provider component
export function ScrumboardAppProvider({ children }: { children: ReactNode }) {
	const [cardDialog, setCardDialog] = useState(initialState.cardDialog);

	const openCardDialog = (card: ScrumboardCard) => {
		setCardDialog({ open: true, data: card });
	};

	const closeCardDialog = () => {
		setCardDialog(initialState.cardDialog);
	};

	const value = {
		cardDialog,
		openCardDialog,
		closeCardDialog
	};

	return <ScrumboardAppContext.Provider value={value}>{children}</ScrumboardAppContext.Provider>;
}

// Hook to use the scrumboard context
export function useScrumboardApp() {
	const context = useContext(ScrumboardAppContext);

	if (!context) {
		throw new Error('useScrumboardApp must be used within a ScrumboardAppProvider');
	}

	return context;
}

export default ScrumboardAppContext;
