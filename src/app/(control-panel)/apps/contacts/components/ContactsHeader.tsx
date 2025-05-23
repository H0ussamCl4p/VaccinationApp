import Input from '@mui/material/Input';
import Typography from '@mui/material/Typography';
import { motion } from 'motion/react';
import Button from '@mui/material/Button';
import NavLinkAdapter from '@fuse/core/NavLinkAdapter';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import Box from '@mui/material/Box';
import { useEffect } from 'react';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import { useSearch } from '../hooks/useSearch';
import { useFilteredContacts } from '../hooks/useFilteredContacts';

/**
 * The contacts header.
 */
function ContactsHeader() {
	const { searchText, setSearchText, resetSearchText } = useSearch();

	const filteredData = useFilteredContacts();

	useEffect(() => {
		return () => {
			resetSearchText();
		};
	}, [resetSearchText]);

	return (
		<div className="w-full px-6 py-4">
			<PageBreadcrumb className="mb-2" />

			<div className="flex items-center gap-1 sm:flex-row md:items-start">
				<div className="flex flex-auto flex-col gap-1">
					<motion.span
						initial={{ x: -20 }}
						animate={{ x: 0, transition: { delay: 0.2 } }}
					>
						<Typography className="text-4xl leading-none font-extrabold tracking-tight">
							Contacts
						</Typography>
					</motion.span>
					<motion.span
						initial={{ y: -20, opacity: 0 }}
						animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
					>
						<Typography
							component={motion.span}
							className="ml-0.5 text-base font-medium"
							color="text.secondary"
						>
							{`${filteredData?.length} contacts`}
						</Typography>
					</motion.span>
				</div>
				<div className="flex flex-1 items-center justify-end gap-2">
					<Box
						component={motion.div}
						initial={{ y: -20, opacity: 0 }}
						animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
						className="flex h-9 items-center gap-2 rounded-lg border-1 px-3 sm:w-auto"
					>
						<FuseSvgIcon color="action">heroicons-outline:magnifying-glass</FuseSvgIcon>

						<Input
							placeholder="Search contacts"
							className="flex flex-1"
							disableUnderline
							fullWidth
							value={searchText}
							slotProps={{
								input: {
									'aria-label': 'Search'
								}
							}}
							onChange={(ev: React.ChangeEvent<HTMLInputElement>) => setSearchText(ev.target.value)}
						/>
					</Box>
					<Button
						className=""
						variant="contained"
						color="secondary"
						component={NavLinkAdapter}
						to="/apps/contacts/new"
					>
						<FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>
						<span className="mx-2 hidden sm:flex">Add</span>
					</Button>
				</div>
			</div>
		</div>
	);
}

export default ContactsHeader;
