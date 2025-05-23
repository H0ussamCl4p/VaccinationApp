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
		<div className="flex w-full container">
			<div className="flex flex-col flex-auto p-4 md:px-6 pb-0 md:pb-0">
				<PageBreadcrumb className="mb-2" />
				<div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 ">
					<div className="flex flex-col flex-auto">
						<BoardTitle />
					</div>
					<div className="flex items-center mt-6 sm:mt-0 sm:mx-2 gap-2">
						<Button
							className="whitespace-nowrap"
							component={NavLinkAdapter}
							to="/apps/scrumboard/boards/"
						>
							<FuseSvgIcon>heroicons-outline:view-columns</FuseSvgIcon>
							<span className="hidden sm:flex mx-2">Boards</span>
						</Button>

						<BoardSettingsPopover />
					</div>
				</div>
			</div>
		</div>
	);
}

export default BoardHeader;
