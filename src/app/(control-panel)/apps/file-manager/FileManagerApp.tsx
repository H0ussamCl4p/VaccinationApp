import FusePageCarded from '@fuse/core/FusePageCarded';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import DetailSidebarContent from './components/DetailSidebarContent';
import FileManagerHeader from './components/FileManagerHeader';
import FileManagerList from './components/FileManagerList';
import { FileManagerProvider, useFileManager } from './context/FileManagerContext';

/**
 * The file manager app.
 */
function FileManagerApp() {
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));
	const { selectedItemId } = useFileManager();

	return (
		<FusePageCarded
			header={<FileManagerHeader />}
			content={<FileManagerList />}
			rightSidebarOpen={!!selectedItemId}
			rightSidebarContent={<DetailSidebarContent />}
			rightSidebarWidth={400}
			scroll={isMobile ? 'normal' : 'content'}
		/>
	);
}

const FileManagerAppWrapper = () => {
	return (
		<FileManagerProvider>
			<FileManagerApp />
		</FileManagerProvider>
	);
};

export default FileManagerAppWrapper;
