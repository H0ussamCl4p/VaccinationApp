import IconButton from '@mui/material/IconButton';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useQuickPanel } from './QuickPanelContext';

type QuickPanelToggleButtonProps = {
	className?: string;
	children?: React.ReactNode;
};

/**
 * The quick panel toggle button.
 */
function QuickPanelToggleButton(props: QuickPanelToggleButtonProps) {
	const { className = '', children = <FuseSvgIcon>heroicons-outline:bookmark</FuseSvgIcon> } = props;
	const { toggleQuickPanel } = useQuickPanel();

	return (
		<IconButton
			onClick={() => toggleQuickPanel()}
			className={className}
		>
			{children}
		</IconButton>
	);
}

export default QuickPanelToggleButton;
