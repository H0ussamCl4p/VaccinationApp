import FusePageSimple from '@fuse/core/FusePageSimple';
import { useEffect, useState } from 'react';
import { Outlet, useParams } from 'react-router';
import { styled } from '@mui/material/styles';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import TasksSidebarContent from './components/TasksSidebarContent';
import TasksHeader from './components/TasksHeader';
import TasksList from './components/TasksList';
import { TasksAppContextProvider } from './contexts/TasksAppContext/TasksAppContextProvider';

const Root = styled(FusePageSimple)(() => ({
	'& .container': {
		maxWidth: '100%!important'
	}
}));

/**
 * The tasks app.
 */
function TasksApp() {
	const routeParams = useParams();
	const { taskId } = routeParams;
	const { newTaskType } = routeParams;
	const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));

	useEffect(() => {
		setRightSidebarOpen(Boolean(taskId || newTaskType));
	}, [taskId, newTaskType]);

	return (
		<Root
			header={<TasksHeader />}
			content={<TasksList />}
			rightSidebarProps={{
				content: (
					<TasksSidebarContent>
						<Outlet />
					</TasksSidebarContent>
				),
				open: rightSidebarOpen,
				onClose: () => setRightSidebarOpen(false),
				width: 640
			}}
			scroll={isMobile ? 'page' : 'content'}
		/>
	);
}

const TasksAppWrapper = () => {
	return (
		<TasksAppContextProvider>
			<TasksApp />
		</TasksAppContextProvider>
	);
};

export default TasksAppWrapper;
