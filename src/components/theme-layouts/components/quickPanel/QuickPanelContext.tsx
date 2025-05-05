import React, { createContext, useState, useContext, ReactNode } from 'react';

// Use the same example data from the slice
const exampleData = {
	notes: [
		{
			id: 1,
			title: 'Best songs to listen while working',
			detail: 'Last edit: May 8th, 2015'
		},
		{
			id: 2,
			title: 'Useful subreddits',
			detail: 'Last edit: January 12th, 2015'
		}
	],
	events: [
		{
			id: 1,
			title: 'Group Meeting',
			detail: 'In 32 Minutes, Room 1B'
		},
		{
			id: 2,
			title: 'Public Beta Release',
			detail: '11:00 PM'
		},
		{
			id: 3,
			title: 'Dinner with David',
			detail: '17:30 PM'
		},
		{
			id: 4,
			title: 'Q&A Session',
			detail: '20:30 PM'
		}
	]
};

type QuickPanelData = typeof exampleData;

interface QuickPanelContextType {
	data: QuickPanelData;
	open: boolean;
	removeEvents: () => void;
	toggleQuickPanel: () => void;
	openQuickPanel: () => void;
	closeQuickPanel: () => void;
}

const QuickPanelContext = createContext<QuickPanelContextType | undefined>(undefined);

interface QuickPanelProviderProps {
	children: ReactNode;
}

export const QuickPanelProvider: React.FC<QuickPanelProviderProps> = ({ children }) => {
	const [data, setData] = useState<QuickPanelData>(exampleData);
	const [open, setOpen] = useState(false);

	const removeEvents = () => {
		setData((prevData) => ({
			...prevData,
			events: []
		}));
	};

	const toggleQuickPanel = () => {
		setOpen((prevOpen) => !prevOpen);
	};

	const openQuickPanel = () => {
		setOpen(true);
	};

	const closeQuickPanel = () => {
		setOpen(false);
	};

	const value = {
		data,
		open,
		removeEvents,
		toggleQuickPanel,
		openQuickPanel,
		closeQuickPanel
	};

	return <QuickPanelContext.Provider value={value}>{children}</QuickPanelContext.Provider>;
};

export const useQuickPanel = (): QuickPanelContextType => {
	const context = useContext(QuickPanelContext);

	if (context === undefined) {
		throw new Error('useQuickPanel must be used within a QuickPanelProvider');
	}

	return context;
};
