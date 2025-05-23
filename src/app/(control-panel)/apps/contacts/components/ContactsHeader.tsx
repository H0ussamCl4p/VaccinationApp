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
		<div className="px-6 py-4 w-full">
			<PageBreadcrumb className="mb-2" />

			<div className="flex sm:flex-row gap-1 items-center md:items-start">
				<div className="flex flex-col flex-auto gap-1">
					<motion.span
						initial={{ x: -20 }}
						animate={{ x: 0, transition: { delay: 0.2 } }}
					>
						<Typography className="text-4xl font-extrabold leading-none tracking-tight">
							Contacts
						</Typography>
					</motion.span>
					<motion.span
						initial={{ y: -20, opacity: 0 }}
						animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
					>
						<Typography
							component={motion.span}
							className="text-base font-medium ml-0.5"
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
						className="flex sm:w-auto items-center px-3 border-1 rounded-lg h-9 gap-2"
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
						<span className="hidden sm:flex mx-2">Add</span>
					</Button>
				</div>
			</div>
		</div>
	);
}

export default ContactsHeader;
