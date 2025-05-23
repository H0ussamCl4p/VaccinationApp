import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import PageBreadcrumb from 'src/components/PageBreadcrumb';

/**
 * The analytics dashboard app header.
 */
function AnalyticsDashboardAppHeader() {
	return (
		<div className="flex w-full container">
			<div className="flex flex-col flex-auto p-4 md:px-8 pb-0 md:pb-0">
				<PageBreadcrumb className="mb-2" />
				<div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 gap-2 md:gap-0">
					<div className="flex flex-col flex-auto">
						<Typography className="text-3xl font-semibold tracking-tight">Analytics dashboard</Typography>
						<Typography
							className="font-medium tracking-tight"
							color="text.secondary"
						>
							Monitor metrics, check reports and review performance
						</Typography>
					</div>
					<div className="flex items-center gap-2">
						<Button
							className="whitespace-nowrap"
							startIcon={<FuseSvgIcon>heroicons-solid:cog-6-tooth</FuseSvgIcon>}
							variant="contained"
							color="primary"
						>
							Settings
						</Button>
						<Button
							className="whitespace-nowrap"
							variant="contained"
							color="secondary"
							startIcon={<FuseSvgIcon>heroicons-solid:arrow-up-tray</FuseSvgIcon>}
						>
							Export
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default AnalyticsDashboardAppHeader;
