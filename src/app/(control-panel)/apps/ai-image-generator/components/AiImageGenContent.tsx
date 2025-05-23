import { useState, useMemo } from 'react';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseLoading from '@fuse/core/FuseLoading';
import _ from 'lodash';
import { Tabs, Tab } from '@mui/material';
import GeneratedImagesList from './AiImageGenList';
import { useItems } from '../api/hooks/items/useItems';
import AiImageGenItemInfoDialog from '../dialogs/item-info/AiImageGenItemInfoDialog';

const tabValues = [
	{
		label: 'All',
		value: 'all',
		icon: null
	},
	{
		label: 'Favorites',
		value: 'favorites',
		icon: 'heroicons-solid:heart'
	}
];

function AiImageGenContent() {
	const [tabValue, setTabValue] = useState(0);
	const { data, isLoading } = useItems();

	const items = useMemo(() => _.filter(data, (item) => (tabValue === 1 ? item.favorite : true)), [data, tabValue]);

	if (isLoading) {
		return <FuseLoading />;
	}

	return (
		<div className="h-full w-full px-4 py-4">
			<div className="w-full mb-4">
				<Tabs
					value={tabValue}
					onChange={(_ev, value: number) => setTabValue(value)}
				>
					{tabValues.map((tab) => (
						<Tab
							key={tab.value}
							label={tab.label}
							icon={<FuseSvgIcon>{tab.icon}</FuseSvgIcon>}
							iconPosition="start"
						/>
					))}
				</Tabs>
			</div>

			<GeneratedImagesList items={items} />

			<AiImageGenItemInfoDialog />
		</div>
	);
}

export default AiImageGenContent;
