import { useEffect, useState } from 'react';
import { lighten, styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import FusePageCarded from '@fuse/core/FusePageCarded';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import LabelsDialog from './dialogs/labels/LabelsDialog';
import NoteDialog from './dialogs/note/NoteDialog';
import NewNote from './components/NewNote';
import NotesHeader from './components/NotesHeader';
import NotesSidebarContent from './components/NotesSidebarContent';
import NoteList from './components/note-list/NoteList';
import { NotesAppProvider } from './contexts/NotesAppContext';
import usePathname from '@fuse/hooks/usePathname';

const Root = styled(FusePageCarded)(() => ({
	'& .FusePageCarded-header': {},
	'& .FusePageCarded-sidebar': {},
	'& .FusePageCarded-leftSidebar': {}
}));

/**
 * The notes app.
 */
function NotesApp() {
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));
	const [leftSidebarOpen, setLeftSidebarOpen] = useState(!isMobile);
	const pathname = usePathname();

	useEffect(() => {
		setLeftSidebarOpen(!isMobile);
	}, [isMobile]);

	useEffect(() => {
		if (isMobile) {
			setLeftSidebarOpen(false);
		}
	}, [pathname, isMobile]);

	return (
		<NotesAppProvider>
			<Root
				header={<NotesHeader onSetSidebarOpen={setLeftSidebarOpen} />}
				content={
					<div className="flex flex-col w-full items-center p-0 md:p-6">
						<Box
							className="w-full rounded-lg border p-3 flex flex-col items-center"
							sx={(theme) => ({
								backgroundColor: lighten(theme.palette.background.default, 0.02),
								...theme.applyStyles('light', {
									backgroundColor: lighten(theme.palette.background.default, 0.4)
								})
							})}
						>
							<div className="flex justify-center p-2 pb-4 w-full">
								<NewNote />
							</div>
							<NoteList />
						</Box>
						<NoteDialog />
						<LabelsDialog />
					</div>
				}
				leftSidebarProps={{
					open: leftSidebarOpen,
					onClose: () => {
						setLeftSidebarOpen(false);
					},
					content: <NotesSidebarContent />
				}}
				scroll={isMobile ? 'page' : 'content'}
			/>
		</NotesAppProvider>
	);
}

export default NotesApp;
