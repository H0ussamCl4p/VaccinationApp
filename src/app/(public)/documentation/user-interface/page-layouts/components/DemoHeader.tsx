import IconButton from '@mui/material/IconButton';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import Typography from '@mui/material/Typography';

type DemoHeaderProps = {
	leftSidebarToggle?: () => void;
	rightSidebarToggle?: () => void;
};

/**
 * The DemoHeader component.
 */
function DemoHeader(props: DemoHeaderProps) {
	const { leftSidebarToggle, rightSidebarToggle } = props;

	return (
		<div className="flex flex-col w-full py-4 gap-4 not-prose">
			<PageBreadcrumb maxItems={3} />

			<div className="flex w-full gap-3 items-center">
				{leftSidebarToggle && (
					<IconButton
						onClick={leftSidebarToggle}
						aria-label="toggle sidebar"
						className="border border-divider"
					>
						<FuseSvgIcon>heroicons-outline:bars-3</FuseSvgIcon>
					</IconButton>
				)}

				<div className="flex-auto">
					<Typography className="text-4xl font-extrabold leading-none tracking-tight">
						Page heading
					</Typography>
				</div>

				{rightSidebarToggle && (
					<IconButton
						onClick={rightSidebarToggle}
						aria-label="toggle sidebar"
						className="border border-divider"
					>
						<FuseSvgIcon>heroicons-outline:bars-3</FuseSvgIcon>
					</IconButton>
				)}
			</div>
		</div>
	);
}

export default DemoHeader;
