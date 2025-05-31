import { useEffect, useState } from 'react';
import { Outlet, useParams } from 'react-router';
import usePathname from '@fuse/hooks/usePathname';
import FusePageSimple from '@fuse/core/FusePageSimple';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import './i18n';
import Mails from '@/app/(control-panel)/apps/mailbox/mails/Mails';
import MailboxAppSidebarContent from '@/app/(control-panel)/apps/mailbox/sidebar/MailboxSidebarContent';
import { MailboxAppProvider } from './contexts/MailboxAppContext/MailboxAppProvider';
import { styled } from '@mui/material/styles';

const Root = styled(FusePageSimple)(({ theme }) => ({
	'& .FusePageSimple-contentWrapper': {
		paddingTop: 2,
		paddingLeft: 2
	},
	'& .FusePageSimple-content': {
		boxShadow: theme.vars.shadows[2],
		borderRadius: '12px 0 0 0',
		[theme.breakpoints.down('md')]: {
			borderRadius: '12px 12px 0 0'
		},
		backgroundColor: theme.vars.palette.background.paper
	},
	'& .FusePageSimple-sidebarWrapper': {
		border: 'none'
	},
	'& .FusePageSimple-leftSidebar .FusePageSimple-sidebarContent': {
		backgroundColor: theme.vars.palette.background.default
	},
	'& .FusePageSimple-rightSidebar': {
		borderLeft: `1px solid ${theme.vars.palette.divider}`,
		boxShadow: theme.vars.shadows[2],
		marginTop: 2
	}
}));

/**
 * The mailbox app.
 */
function MailboxApp() {
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));
	const [leftSidebarOpen, setLeftSidebarOpen] = useState(!isMobile);
	const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
	const routeParams = useParams();
	const { mailId } = routeParams;

	const pathname = usePathname();

	useEffect(() => {
		if (isMobile) {
			setRightSidebarOpen(Boolean(mailId));
		} else {
			setRightSidebarOpen(true);
		}
	}, [mailId, isMobile]);

	useEffect(() => {
		setLeftSidebarOpen(!isMobile);
	}, [isMobile]);

	useEffect(() => {
		if (isMobile) {
			setLeftSidebarOpen(false);
		}
	}, [pathname, isMobile]);

	return (
		<Root
			content={<Mails onToggleLeftSidebar={() => setLeftSidebarOpen(!leftSidebarOpen)} />}
			leftSidebarProps={{
				content: <MailboxAppSidebarContent />,
				open: leftSidebarOpen,
				onClose: () => setLeftSidebarOpen(false),
				width: 240
			}}
			rightSidebarProps={{
				content: <Outlet />,
				open: rightSidebarOpen,
				onClose: () => setRightSidebarOpen(false)
			}}
			scroll={isMobile ? 'page' : 'content'}
		/>
	);
}

const MailboxAppWrapper = () => (
	<MailboxAppProvider>
		<MailboxApp />
	</MailboxAppProvider>
);

export default MailboxAppWrapper;
