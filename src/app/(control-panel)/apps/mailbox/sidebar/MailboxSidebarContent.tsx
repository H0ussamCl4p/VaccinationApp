import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import Typography from '@mui/material/Typography';
import FuseNavigation from '@fuse/core/FuseNavigation';
import FuseNavItemModel from '@fuse/core/FuseNavigation/models/FuseNavItemModel';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import { useMemo } from 'react';
import { FuseNavItemType } from '@fuse/core/FuseNavigation/types/FuseNavItemType';
import MailCompose from './MailCompose';
import { useMailboxFolders } from '../api/hooks/folders/useMailboxFolders';
import { useMailboxLabels } from '../api/hooks/labels/useMailboxLabels';
import { useMailboxFilters } from '../api/hooks/filters/useMailboxFilters';

/**
 * The mailbox app sidebar content.
 */
function MailboxAppSidebarContent() {
	const { data: folders } = useMailboxFolders();
	const { data: labels } = useMailboxLabels();
	const { data: filters } = useMailboxFilters();

	const { t } = useTranslation('mailboxApp');

	const navigationItems = useMemo(
		() => ({
			folders: folders?.map((item) => ({
				...item,
				type: 'item',
				url: `/apps/mailbox/folders/${item.slug}`
			})),
			filters: filters?.map((item) => ({
				...item,
				type: 'item',
				url: `/apps/mailbox/filters/${item.slug}`
			})),
			labels: labels?.map((item) =>
				FuseNavItemModel({
					...item,
					type: 'item',
					url: `/apps/mailbox/labels/${item.slug}`,
					icon: 'heroicons-outline:tag',
					sx: {
						'& > .fuse-list-item-icon': {
							color: `${item.color}!important`,
							opacity: 0.6
						}
					}
				})
			)
		}),
		[folders, filters, labels]
	);

	return (
		<div className="flex-auto border-l-1">
			<div className="pb-4 pt-1 mx-6">
				<PageBreadcrumb
					maxItems={3}
					className="mb-2"
				/>

				<Typography className="text-3xl font-extrabold tracking-tight leading-none mb-4">Mailbox</Typography>
				<MailCompose />
			</div>

			{['FOLDERS', 'FILTERS', 'LABELS'].map((section, index) => (
				<motion.div
					key={section}
					className="mb-6"
					initial={false}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.1 * (index + 1) }}
				>
					<Typography
						className="px-5 py-2.5 uppercase text-md font-semibold"
						color="secondary.main"
					>
						{t(section)}
					</Typography>

					<FuseNavigation
						navigation={navigationItems[section.toLowerCase()] as FuseNavItemType[]}
						className="px-3"
					/>
				</motion.div>
			))}
		</div>
	);
}

export default MailboxAppSidebarContent;
