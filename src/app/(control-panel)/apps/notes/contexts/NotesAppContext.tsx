import { createContext, useContext, useState, ReactNode } from 'react';

type NotesAppContextType = {
	noteDialogId: string | null;
	labelsDialogOpen: boolean;
	searchText: string;
	variateDesc: boolean;
	openNoteDialog: (id: string) => void;
	closeNoteDialog: () => void;
	openLabelsDialog: () => void;
	closeLabelsDialog: () => void;
	setSearchText: (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void;
	toggleVariateDescSize: () => void;
};

const NotesAppContext = createContext<NotesAppContextType | undefined>(undefined);

export function NotesAppProvider({ children }: { children: ReactNode }) {
	const [noteDialogId, setNoteDialogId] = useState<string | null>(null);
	const [labelsDialogOpen, setLabelsDialogOpen] = useState(false);
	const [searchText, setSearchTextValue] = useState('');
	const [variateDesc, setVariateDesc] = useState(false);

	const openNoteDialog = (id: string) => setNoteDialogId(id);
	const closeNoteDialog = () => setNoteDialogId(null);
	const openLabelsDialog = () => setLabelsDialogOpen(true);
	const closeLabelsDialog = () => setLabelsDialogOpen(false);
	const setSearchText = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
		setSearchTextValue(event.target.value || '');
	};
	const toggleVariateDescSize = () => setVariateDesc((prev) => !prev);

	const value = {
		noteDialogId,
		labelsDialogOpen,
		searchText,
		variateDesc,
		openNoteDialog,
		closeNoteDialog,
		openLabelsDialog,
		closeLabelsDialog,
		setSearchText,
		toggleVariateDescSize
	};

	return <NotesAppContext.Provider value={value}>{children}</NotesAppContext.Provider>;
}

export function useNotesApp() {
	const context = useContext(NotesAppContext);

	if (context === undefined) {
		throw new Error('useNotes must be used within a NotesProvider');
	}

	return context;
}
