import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import NotesSearch from './NotesSearch';
import { useNotesApp } from '../contexts/NotesAppContext';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';

type NotesHeaderProps = {
	onSetSidebarOpen: (open: boolean) => void;
};

/**
 * The notes header.
 */
function NotesHeader(props: NotesHeaderProps) {
	const { onSetSidebarOpen } = props;
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));

	const { variateDesc, toggleVariateDescSize } = useNotesApp();

	return (
		<div className="flex w-full container">
			<div className="flex flex-col flex-auto py-4">
				<PageBreadcrumb className="mb-2" />
				<div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 ">
					<div className="flex flex-col flex-auto">
						<Typography className="text-3xl font-extrabold tracking-tight leading-none">Notes</Typography>
						<Typography
							className="font-medium tracking-tight"
							color="text.secondary"
						>
							Capture and organize your thoughts and ideas
						</Typography>
					</div>
					<div className="flex items-center mt-6 sm:mt-0 sm:mx-2 gap-2">
						{isMobile && (
							<IconButton
								onClick={() => onSetSidebarOpen(true)}
								aria-label="open left sidebar"
								className="border border-divider"
							>
								<FuseSvgIcon>heroicons-outline:bars-3</FuseSvgIcon>
							</IconButton>
						)}

						<Tooltip title="Toggle Variate Description Size">
							<IconButton
								className="border border-divider"
								onClick={() => toggleVariateDescSize()}
							>
								<FuseSvgIcon color={variateDesc ? 'action' : 'disabled'}>
									heroicons-solid:arrows-up-down
								</FuseSvgIcon>
							</IconButton>
						</Tooltip>
						<NotesSearch />
					</div>
				</div>
			</div>
		</div>
	);
}

export default NotesHeader;
