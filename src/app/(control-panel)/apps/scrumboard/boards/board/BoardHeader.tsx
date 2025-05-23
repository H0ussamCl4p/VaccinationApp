import Button from '@mui/material/Button';
import NavLinkAdapter from '@fuse/core/NavLinkAdapter';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import BoardTitle from './BoardTitle';
import BoardSettingsPopover from './popovers/settings/BoardSettingsPopover';

/**
 * The board header component.
 */
function BoardHeader() {
	return (
		<div className="container flex w-full">
			<div className="flex flex-auto flex-col p-4 pb-0 md:px-6 md:pb-0">
				<PageBreadcrumb className="mb-2" />
				<div className="flex min-w-0 flex-auto flex-col sm:flex-row sm:items-center">
					<div className="flex flex-auto flex-col">
						<BoardTitle />
					</div>
					<div className="mt-6 flex items-center gap-2 sm:mx-2 sm:mt-0">
						<Button
							className="whitespace-nowrap"
							component={NavLinkAdapter}
							to="/apps/scrumboard/boards/"
						>
							<FuseSvgIcon>heroicons-outline:view-columns</FuseSvgIcon>
							<span className="mx-2 hidden sm:flex">Boards</span>
						</Button>

						<BoardSettingsPopover />
					</div>
				</div>
			</div>
		</div>
	);
}

export default BoardHeader;
