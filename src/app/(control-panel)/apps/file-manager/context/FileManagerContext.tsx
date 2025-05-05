import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

type FileManagerContextType = {
	searchText: string;
	currentPath: string;
	selectedItemId: string | null;
	setSelectedItemId: (id: string | null) => void;
	setSearchText: (text: string) => void;
	setCurrentPath: (path: string) => void;
	resetSelectedItemId: () => void;
};

const FileManagerContext = createContext<FileManagerContextType | undefined>(undefined);

export function FileManagerProvider({ children }: { children: ReactNode }) {
	const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
	const [searchText, setSearchText] = useState<string>('');
	const [currentPath, setCurrentPath] = useState<string>('/');

	const resetSelectedItemId = useCallback(() => {
		setSelectedItemId(null);
	}, []);

	const value: FileManagerContextType = {
		searchText,
		currentPath,
		selectedItemId,
		setSelectedItemId,
		setSearchText,
		setCurrentPath,
		resetSelectedItemId
	};

	return <FileManagerContext.Provider value={value}>{children}</FileManagerContext.Provider>;
}

export function useFileManager() {
	const context = useContext(FileManagerContext);

	if (context === undefined) {
		throw new Error('useFileManager must be used within a FileManagerProvider');
	}

	return context;
}
