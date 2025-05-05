import type { Task } from '../../types';
import { useState, useCallback, useEffect } from 'react';
import _ from 'lodash';
import { useUpdateTasks } from './useUpdateTasks';
import { useGetTasks } from './useGetTasks';

export function useReorderTasks() {
	const { data: tasks = [], isLoading } = useGetTasks();
	const { mutate: updateTasks } = useUpdateTasks();

	const [currentTasks, setCurrentTasks] = useState<Partial<Task>[]>([]);

	const handleUpdateTasks = useCallback((_tasks: Partial<Task>[]) => {
		setCurrentTasks(_tasks.sort((a, b) => a.order - b.order));
	}, []);

	useEffect(() => {
		handleUpdateTasks(tasks);
	}, [tasks, handleUpdateTasks]);

	const reorder = useCallback(
		({ startIndex, endIndex }: { startIndex: number; endIndex: number }) => {
			const ordered = _.merge([], tasks).sort((a: Task, b: Task) => a.order - b.order) as Task[];

			const [removed] = ordered.splice(startIndex, 1);

			ordered.splice(endIndex, 0, removed);

			// Update the order property of each task
			const updatedTasks = ordered.map((task, index) => ({
				...task,
				order: index
			}));

			handleUpdateTasks(updatedTasks);
			updateTasks(updatedTasks);
		},
		[tasks, updateTasks, handleUpdateTasks]
	);

	return {
		tasks: currentTasks,
		reorder,
		isLoading
	};
}
