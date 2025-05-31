import FusePageCarded from '@fuse/core/FusePageCarded';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import DetailSidebarContent from './components/DetailSidebarContent';
import FileManagerHeader from './components/FileManagerHeader';
import FileManagerList from './components/FileManagerList';
import { FileManagerAppProvider } from './contexts/FileManagerAppContext/FileManagerAppProvider';
import { useFileManagerAppContext } from './contexts/FileManagerAppContext/useFileManagerAppContext';

/**
 * The file manager app.
 */
function FileManagerApp() {
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));
	const { selectedItemId } = useFileManagerAppContext();

	return (
		<FusePageCarded
			header={<FileManagerHeader />}
			content={<FileManagerList />}
			rightSidebarProps={{
				open: !!selectedItemId,
				content: <DetailSidebarContent />,
				width: 400
			}}
			scroll={isMobile ? 'page' : 'content'}
		/>
	);
}

const FileManagerAppWrapper = () => {
	return (
		<FileManagerAppProvider>
			<FileManagerApp />
		</FileManagerAppProvider>
	);
};

export default FileManagerAppWrapper;
