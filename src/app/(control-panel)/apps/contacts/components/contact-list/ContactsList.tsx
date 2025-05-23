import { motion } from 'motion/react';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ContactListItem from './ContactListItem';
import { useFilteredContacts } from '../../hooks/useFilteredContacts';
import { useGroupedContacts } from '../../hooks/useGroupedContacts';
import { Contact, GroupedContacts } from '../../api/types';

/**
 * The contacts list.
 */
function ContactsList() {
	const filteredContacts = useFilteredContacts();
	const groupedFilteredContacts = useGroupedContacts();

	if (filteredContacts?.length === 0) {
		return (
			<div className="flex flex-1 items-center justify-center h-full">
				<Typography
					color="text.secondary"
					variant="h5"
				>
					There are no contacts!
				</Typography>
			</div>
		);
	}

	return (
		<motion.div
			initial={{ y: 20, opacity: 0 }}
			animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
			className="flex flex-col flex-auto w-full max-h-full"
		>
			{Object?.entries(groupedFilteredContacts)?.map(([key, group]: [string, GroupedContacts]) => {
				return (
					<div
						key={key}
						className="relative"
					>
						<Typography
							color="text.secondary"
							className="px-8 py-1 text-base font-semibold sticky top-0 z-10 border-b-1 border-divider"
							sx={{
								backgroundColor: 'background.paper'
							}}
						>
							{key}
						</Typography>
						<List className="w-full m-0 p-0">
							{group?.children?.map((item: Contact) => (
								<ContactListItem
									key={item.id}
									contact={item}
								/>
							))}
						</List>
					</div>
				);
			})}
		</motion.div>
	);
}

export default ContactsList;
