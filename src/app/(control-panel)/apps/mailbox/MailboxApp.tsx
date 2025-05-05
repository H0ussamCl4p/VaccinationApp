import { useEffect, useState } from 'react';
import { Outlet, useParams } from 'react-router';
import usePathname from '@fuse/hooks/usePathname';
import FusePageSimple from '@fuse/core/FusePageSimple';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import './i18n';
import Mails from '@/app/(control-panel)/apps/mailbox/mails/Mails';
import MailboxAppSidebarContent from '@/app/(control-panel)/apps/mailbox/sidebar/MailboxSidebarContent';
import { MailboxProvider } from './contexts/MailboxContext';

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
		<FusePageSimple
			content={<Mails onToggleLeftSidebar={() => setLeftSidebarOpen(!leftSidebarOpen)} />}
			leftSidebarProps={{
				content: <MailboxAppSidebarContent />,
				open: leftSidebarOpen,
				onClose: () => setLeftSidebarOpen(false),
				width: 288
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
	<MailboxProvider>
		<MailboxApp />
	</MailboxProvider>
);

export default MailboxAppWrapper;
