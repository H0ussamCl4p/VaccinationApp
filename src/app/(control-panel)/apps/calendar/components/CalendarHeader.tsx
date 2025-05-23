import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { motion } from 'motion/react';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FullCalendar from '@fullcalendar/react';
import { DatesSetArg } from '@fullcalendar/core';
import { RefObject } from 'react';
import { useMainTheme } from '@fuse/core/FuseSettings/hooks/fuseThemeHooks';
import { useCalendarApp } from '../contexts/CalendarAppContext';
import CalendarViewMenu from './CalendarViewMenu';

type CalendarHeaderProps = {
	calendarRef: RefObject<FullCalendar | null>;
	currentDate: DatesSetArg;
	onToggleLeftSidebar: () => void;
};

/**
 * The calendar header.
 */
function CalendarHeader(props: CalendarHeaderProps) {
	const { calendarRef, currentDate, onToggleLeftSidebar } = props;
	const { openNewEventDialog } = useCalendarApp();
	const mainTheme = useMainTheme();
	const calendarApi = () => calendarRef.current.getApi();

	function handleViewChange(viewType: string) {
		calendarApi().changeView(viewType);
	}

	return (
		<div className="flex w-full p-3 pb-5 justify-between z-10 container">
			<div className="flex items-center justify-between gap-2">
				<div className="flex items-center gap-2">
					<IconButton
						onClick={() => onToggleLeftSidebar()}
						aria-label="open left sidebar"
						className="ring-1 ring-gray-300 dark:bg-gray-900 dark:ring-gray-800 rounded-lg"
					>
						<FuseSvgIcon>heroicons-outline:bars-3</FuseSvgIcon>
					</IconButton>

					<Typography className="hidden sm:flex text-2xl font-semibold tracking-tight whitespace-nowrap px-2">
						{currentDate?.view.title}
					</Typography>
				</div>

				<div className="flex items-center gap-2">
					<Tooltip title="Previous">
						<IconButton
							aria-label="Previous"
							onClick={() => calendarApi().prev()}
							className="ring-1 ring-gray-300 dark:bg-gray-900 dark:ring-gray-800 rounded-lg"
						>
							<FuseSvgIcon>
								{mainTheme.direction === 'ltr'
									? 'heroicons-solid:chevron-left'
									: 'heroicons-solid:chevron-right'}
							</FuseSvgIcon>
						</IconButton>
					</Tooltip>
					<Tooltip title="Next">
						<IconButton
							aria-label="Next"
							onClick={() => calendarApi().next()}
							className="ring-1 ring-gray-300 dark:bg-gray-900 dark:ring-gray-800 rounded-lg"
						>
							<FuseSvgIcon>
								{mainTheme.direction === 'ltr'
									? 'heroicons-solid:chevron-right'
									: 'heroicons-solid:chevron-left'}
							</FuseSvgIcon>
						</IconButton>
					</Tooltip>

					<Tooltip title="Today">
						<div>
							<motion.div
								initial={{ scale: 0 }}
								animate={{ scale: 1, transition: { delay: 0.3 } }}
							>
								<IconButton
									aria-label="today"
									onClick={() => calendarApi().today()}
									className="ring-1 ring-gray-300 dark:bg-gray-900 dark:ring-gray-800 rounded-lg"
								>
									<FuseSvgIcon>heroicons-outline:calendar</FuseSvgIcon>
								</IconButton>
							</motion.div>
						</div>
					</Tooltip>
				</div>
			</div>

			<motion.div
				className="flex items-center justify-end md:justify-center gap-2"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1, transition: { delay: 0.3 } }}
			>
				<IconButton
					className="ring-1 ring-gray-300 dark:bg-gray-900 dark:ring-gray-800 rounded-lg"
					size="small"
					aria-label="add"
					onClick={(ev) =>
						openNewEventDialog({
							jsEvent: ev.nativeEvent,
							start: new Date(),
							end: new Date()
						})
					}
				>
					<FuseSvgIcon>heroicons-outline:plus-circle</FuseSvgIcon>
				</IconButton>

				<CalendarViewMenu
					currentDate={currentDate}
					onChange={handleViewChange}
				/>
			</motion.div>
		</div>
	);
}

export default CalendarHeader;
