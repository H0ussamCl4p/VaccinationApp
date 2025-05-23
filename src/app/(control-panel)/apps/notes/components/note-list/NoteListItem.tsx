import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import { motion } from 'motion/react';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import NoteLabel from '../NoteLabel';
import NoteReminderLabel from '../NoteReminderLabel';
import setDescriptionStyle from '../../utils/setDescriptionStyle';
import { NotesNote } from '../../api/types';
import { useNotesApp } from '../../contexts/NotesAppContext';

type NoteListItemProps = {
	note: NotesNote;
	className?: string;
};

/**
 * The note list item.
 */
function NoteListItem(props: NoteListItemProps) {
	const { note, className } = props;

	const { variateDesc, openNoteDialog } = useNotesApp();

	return (
		<motion.div
			initial={{ y: 20, opacity: 0 }}
			animate={{ y: 0, opacity: 1, transition: { delay: 0.1 } }}
		>
			<Card
				className={clsx('cursor-pointer', className)}
				onClick={() => openNoteDialog(note.id)}
				sx={{
					backgroundColor: 'background.default'
				}}
				elevation={0}
			>
				{note.image && note.image !== '' && (
					<img
						src={note.image}
						className="w-full block"
						alt="note"
					/>
				)}

				{note.title && note.title !== '' && (
					<Typography className="px-4 my-3 text-base font-semibold">{note.title}</Typography>
				)}

				{note.content && note.content !== '' && (
					<Typography
						className="px-4 my-3 "
						component="div"
					>
						<div
							className={clsx('w-full break-words', variateDesc ? 'font-medium' : 'text-base')}
							ref={(el) => {
								setTimeout(() => setDescriptionStyle(note.content, el, Boolean(variateDesc)));
							}}
						>
							{note.content}
						</div>
					</Typography>
				)}

				{note.tasks && note.tasks.length > 0 && (
					<ul className="px-4 my-3 flex flex-wrap">
						{note.tasks.map((item) => (
							<li
								key={item.id}
								className="flex items-center w-full"
							>
								<FuseSvgIcon
									color={item.completed ? 'secondary' : 'disabled'}
									size={16}
								>
									heroicons-solid:check-circle
								</FuseSvgIcon>
								<Typography
									className={clsx('truncate text-md mx-2', item.completed && 'line-through')}
									color={item.completed ? 'text.secondary' : 'inherit'}
								>
									{item.content}
								</Typography>
							</li>
						))}
					</ul>
				)}

				{(note.labels.length > 0 || note.reminder) && (
					<div className="px-4 my-3 flex flex-wrap w-full -mx-0.5">
						{note.reminder && (
							<NoteReminderLabel
								className="mt-1 mx-0.5 max-w-full"
								date={note.reminder}
							/>
						)}
						{note.labels.map((id) => (
							<NoteLabel
								id={id}
								key={id}
								className="mt-1 mx-0.5 max-w-full"
								linkable
							/>
						))}
					</div>
				)}
			</Card>
		</motion.div>
	);
}

export default NoteListItem;
