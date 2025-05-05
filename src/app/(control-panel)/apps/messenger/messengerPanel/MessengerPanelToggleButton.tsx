import IconButton from '@mui/material/IconButton';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useMessengerPanel } from './contexts/MessengerPanelContext';

type ChatPanelToggleButtonProps = {
	children?: React.ReactNode;
};

/**
 * The chat panel toggle button.
 */
function MessengerPanelToggleButton(props: ChatPanelToggleButtonProps) {
	const { children = <FuseSvgIcon>heroicons-outline:chat-bubble-left-right</FuseSvgIcon> } = props;
	const { toggleChatPanel } = useMessengerPanel();

	return <IconButton onClick={() => toggleChatPanel()}>{children}</IconButton>;
}

export default MessengerPanelToggleButton;
