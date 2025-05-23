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
				<div className="relative flex flex-1 flex-col py-2 sm:py-6">
					<PageBreadcrumb className="mb-2" />
					<div className="flex flex-col">
						<Typography className="mb-1 text-3xl leading-none font-semibold tracking-tight">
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
						className="px-0 py-6"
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
