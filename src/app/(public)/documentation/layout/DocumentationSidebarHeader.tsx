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
			<div className="logo-text flex flex-auto flex-col gap-0.5">
				<Typography className="tracking-light text-lg leading-none font-semibold">FUSE</Typography>
				<Typography
					className="tracking-light text-[12px] leading-none font-semibold"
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
