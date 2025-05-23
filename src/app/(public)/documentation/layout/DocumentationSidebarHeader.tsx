import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import MainProjectSelection from '@/components/MainProjectSelection';

type DocumentationSidebarHeaderProps = {
	className?: string;
};

function DocumentationSidebarHeader(props: DocumentationSidebarHeaderProps) {
	const { className = '' } = props;

	return (
		<div className={clsx('flex items-center gap-2', className)}>
			<img
				className="logo-icon h-6 w-6"
				src="/assets/images/logo/logo.svg"
				alt="logo"
			/>
			<div className="logo-text flex flex-col flex-auto gap-0.5">
				<Typography className="text-lg tracking-light font-semibold leading-none">FUSE</Typography>
				<Typography
					className="text-[12px] tracking-light font-semibold leading-none"
					color="primary"
				>
					Documentation
				</Typography>
			</div>
			<MainProjectSelection />
		</div>
	);
}

export default DocumentationSidebarHeader;
