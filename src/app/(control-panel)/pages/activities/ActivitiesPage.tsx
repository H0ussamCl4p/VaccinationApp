import FusePageSimple from '@fuse/core/FusePageSimple';
import Typography from '@mui/material/Typography';
import Timeline from '@mui/lab/Timeline';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import exampleActivitiesData from './exampleActivitiesData';
import ActivityTimelineItem from './ActivityTimelineItem';

/**
 * The activities page.
 */
function ActivitiesPage() {
	return (
		<FusePageSimple
			content={
				<div className="flex flex-col flex-1 flex-col py-2 sm:py-6 relative">
					<PageBreadcrumb className="mb-2" />
					<div className="flex flex-col">
						<Typography className="text-3xl font-semibold leading-none tracking-tight mb-1">
							All Activities
						</Typography>
						<Typography
							className="text-lg"
							color="text.secondary"
						>
							Application wide activities are listed here as individual items, starting with the most
							recent.
						</Typography>
					</div>

					<Timeline
						className="py-6 px-0"
						position="right"
						sx={{
							'& .MuiTimelineItem-root:before': {
								display: 'none'
							}
						}}
					>
						{exampleActivitiesData.map((item, index) => (
							<ActivityTimelineItem
								last={exampleActivitiesData.length === index + 1}
								item={item}
								key={item.id}
							/>
						))}
					</Timeline>
				</div>
			}
			scroll="page"
		/>
	);
}

export default ActivitiesPage;
