import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ItemIcon from './ItemIcon';
import { FileManagerItem } from '../api/types';
import { useFileManager } from '../context/FileManagerContext';

type FileItemProps = {
	item: FileManagerItem;
};

/**
 * The file item.
 */
function FileItem(props: FileItemProps) {
	const { item } = props;
	const { setSelectedItemId } = useFileManager();

	if (!item) {
		return null;
	}

	return (
		<Box
			className="relative w-full sm:w-28 h-28 p-2 shadow-xs border-1 rounded-xl flex flex-col items-center justify-center gap-1"
			onClick={() => setSelectedItemId(item.id)}
		>
			<ItemIcon type={item.type} />
			<div className="flex shrink flex-col justify-center text-center w-full">
				<Typography className="truncate text-md font-medium">{item.name}</Typography>
				{item.contents && (
					<Typography
						className="truncate text-md font-medium w-full"
						color="text.secondary"
					>
						{item.contents}
					</Typography>
				)}
			</div>
		</Box>
	);
}

export default FileItem;
