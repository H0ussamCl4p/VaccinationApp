import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { darken } from '@mui/material/styles';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import useUser from '@auth/useUser';

/**
 * The ProjectDashboardAppHeader page.
 */
function ProjectDashboardAppHeader() {
	const { data: user, isGuest } = useUser();

	return (
		<div className="flex flex-col flex-auto px-6 sm:px-8 pt-4">
			<PageBreadcrumb className="mb-2" />
			<div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 gap-2">
				<div className="flex flex-auto items-center gap-2">
					<Avatar
						sx={(theme) => ({
							background: (theme) => darken(theme.palette.background.default, 0.05),
							color: theme.vars.palette.text.secondary
						})}
						className="shrink-0 w-12 h-12"
						alt="user photo"
						src={user?.photoURL}
					>
						{user?.displayName?.[0]}
					</Avatar>
					<div className="flex flex-col min-w-0">
						<Typography className="text-xl md:text-3xl font-semibold tracking-tight leading-7 md:leading-[1.375] truncate">
							{isGuest ? 'Hi Guest!' : `Welcome back, ${user?.displayName || user?.email}!`}
						</Typography>

						<div className="flex items-center">
							<FuseSvgIcon color="action">heroicons-solid:bell</FuseSvgIcon>
							<Typography
								className="text-md gap-1 truncate"
								color="text.secondary"
							>
								You have 2 new messages and 15 new tasks
							</Typography>
						</div>
					</div>
				</div>

				<div className="flex items-center gap-2">
					<Button
						className="whitespace-nowrap"
						variant="contained"
						color="primary"
						startIcon={<FuseSvgIcon>heroicons-solid:envelope</FuseSvgIcon>}
					>
						Messages
					</Button>
					<Button
						className="whitespace-nowrap"
						variant="contained"
						color="secondary"
						startIcon={<FuseSvgIcon>heroicons-solid:cog-6-tooth</FuseSvgIcon>}
					>
						Settings
					</Button>
				</div>
			</div>
		</div>
	);
}

export default ProjectDashboardAppHeader;
