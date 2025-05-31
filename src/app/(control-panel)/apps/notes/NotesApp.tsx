import { useEffect, useState } from 'react';
import FusePageCarded from '@fuse/core/FusePageCarded';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import LabelsDialog from './dialogs/labels/LabelsDialog';
import NoteDialog from './dialogs/note/NoteDialog';
import NewNote from './components/NewNote';
import NotesHeader from './components/NotesHeader';
import NotesSidebarContent from './components/NotesSidebarContent';
import NoteList from './components/note-list/NoteList';
import { NotesAppContextProvider } from './contexts/NotesAppContext/NotesAppContextProvider';
import usePathname from '@fuse/hooks/usePathname';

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
		<FusePageCarded
			header={<NotesHeader onSetSidebarOpen={setLeftSidebarOpen} />}
			content={
				<div className="flex w-full flex-col items-center p-4 md:p-6">
					<div className="flex w-full justify-center pb-4">
						<NewNote />
					</div>
					<NoteList />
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
	);
}

const NotesAppWrapper = () => {
	return (
		<NotesAppContextProvider>
			<NotesApp />
		</NotesAppContextProvider>
	);
};

export default NotesAppWrapper;
