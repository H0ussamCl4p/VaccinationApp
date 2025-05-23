import Typography from '@mui/material/Typography';
import { motion } from 'motion/react';
import Button from '@mui/material/Button';
import NavLinkAdapter from '@fuse/core/NavLinkAdapter';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import _ from 'lodash';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import { useGetTasks } from '../api/hooks/tasks/useGetTasks';

/**
 * The tasks header.
 */
function TasksHeader() {
	const { data: tasks } = useGetTasks();

	const remainingTasks = _.filter(tasks, (item) => item.type === 'task' && !item.completed).length;

	return (
		<div className="flex w-full container border-b">
			<div className="flex flex-col flex-auto p-4 md:px-8">
				<PageBreadcrumb className="mb-4" />
				<div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 ">
					<div className="flex flex-col flex-auto">
						<motion.span
							initial={{ x: -20 }}
							animate={{
								x: 0,
								transition: { delay: 0.2 }
							}}
						>
							<Typography className="text-3xl font-bold leading-none tracking-tight mb-1">
								Tasks
							</Typography>
						</motion.span>

						<motion.span
							initial={{
								y: -20,
								opacity: 0
							}}
							animate={{
								y: 0,
								opacity: 1,
								transition: { delay: 0.2 }
							}}
						>
							<Typography
								className="text-base font-medium ml-0.5"
								color="text.secondary"
							>
								{`${remainingTasks} remaining tasks`}
							</Typography>
						</motion.span>
					</div>

					<div className="flex items-center gap-2">
						<Button
							className="whitespace-nowrap"
							component={NavLinkAdapter}
							to="/apps/tasks/new/section"
							color="primary"
							variant="contained"
						>
							<FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>
							<span className="mx-2">Add Section</span>
						</Button>
						<Button
							className="whitespace-nowrap"
							variant="contained"
							color="secondary"
							component={NavLinkAdapter}
							to="/apps/tasks/new/task"
						>
							<FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>
							<span className="mx-2">Add Task</span>
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default TasksHeader;
