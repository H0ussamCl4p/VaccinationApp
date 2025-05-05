import { createContext, useContext, useState, ReactNode } from 'react';

type TasksContextType = {
	selectedTaskId: string | null;
	setSelectedTaskId: (taskId: string | null) => void;
	searchText: string;
	setSearchText: (text: string) => void;
	taskOrder: string[];
	setTaskOrder: (order: string[]) => void;
};

const TasksContext = createContext<TasksContextType | undefined>(undefined);

type TasksProviderProps = {
	children: ReactNode;
};

export function TasksProvider({ children }: TasksProviderProps) {
	const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
	const [searchText, setSearchText] = useState('');
	const [taskOrder, setTaskOrder] = useState<string[]>([]);

	const value = {
		selectedTaskId,
		setSelectedTaskId,
		searchText,
		setSearchText,
		taskOrder,
		setTaskOrder
	};

	return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasksContext() {
	const context = useContext(TasksContext);

	if (context === undefined) {
		throw new Error('useTasksContext must be used within a TasksProvider');
	}

	return context;
}
