import { OutlinedInput } from '@mui/material';
import { motion } from 'motion/react';
import InputAdornment from '@mui/material/InputAdornment';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useNotesApp } from '../contexts/NotesAppContext';

/**
 * The notes search.
 */
function NotesSearch() {
	const { searchText, setSearchText } = useNotesApp();

	return (
		<motion.div
			className="flex flex-auto sm:grow-0"
			initial={{ y: -20, opacity: 0 }}
			animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
		>
			<OutlinedInput
				className="flex flex-1 items-center w-full sm:max-w-64 rounded-lg"
				placeholder="Search note"
				fullWidth
				startAdornment={
					<InputAdornment position="start">
						<FuseSvgIcon color="disabled">heroicons-solid:magnifying-glass</FuseSvgIcon>
					</InputAdornment>
				}
				slotProps={{
					input: {
						'aria-label': 'Search'
					}
				}}
				value={searchText}
				onChange={(ev) => setSearchText(ev)}
			/>
		</motion.div>
	);
}

export default NotesSearch;
