'use client';

import React, { useContext } from 'react';
import { FuseDialog, FuseDialogProps } from './FuseDialog';

interface FuseDialogContextType {
	dialogs: Record<string, FuseDialogProps>;
	openDialog: (T: FuseDialogProps) => void;
	closeDialog: (id: FuseDialogProps['id']) => void;
}

const defaultContext: FuseDialogContextType = {
	dialogs: {},
	openDialog: () => null,
	closeDialog: () => null
};

// Fuse Dialog context
const FuseDialogContext = React.createContext<FuseDialogContextType>(defaultContext);

// Fuse Dialog hook to access the context
export function useFuseDialog() {
	const context = useContext(FuseDialogContext);

	if (context === null) {
		throw new Error('useFuseDialogContext must be used within a AppProvider');
	}

	return context;
}

interface FuseDialogProviderProps {
	children: React.ReactNode;
}

export function FuseDialogProvider(props: FuseDialogProviderProps) {
	const { children } = props;
	const [dialogs, setDialogs] = React.useState(defaultContext.dialogs);

	function openDialog(dialogProps: FuseDialogProps) {
		setDialogs((prev) => ({
			...prev,
			[dialogProps.id]: { ...dialogProps, open: true }
		}));
	}

	function closeDialog(id: FuseDialogProps['id']) {
		setDialogs((prev) => {
			const newDialogs = { ...prev };
			delete newDialogs[id];

			return newDialogs;
		});
	}

	return (
		<FuseDialogContext.Provider value={{ dialogs, openDialog, closeDialog }}>
			{children}
			{Object.entries(dialogs).map(([id, dialog]) => (
				<FuseDialog
					{...dialog}
					key={id}
					onClose={closeDialog}
				/>
			))}
		</FuseDialogContext.Provider>
	);
}
