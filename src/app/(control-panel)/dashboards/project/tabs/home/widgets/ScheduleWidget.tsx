import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { memo, useState } from 'react';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseLoading from '@fuse/core/FuseLoading';
import { Tabs, Tab } from '@mui/material';
import ScheduleDataType from '../../../api/types/home/ScheduleDataType';
import { useGetWidget } from '../../../api/hooks/widgets/useGetWidget';

/**
 * The ScheduleWidget widget.
 */
function ScheduleWidget() {
	const { data: widget, isLoading } = useGetWidget<ScheduleDataType>('schedule');

	const series = widget?.series;
	const ranges = widget?.ranges;
	const [tabValue, setTabValue] = useState(0);
	const currentRange = Object.keys(ranges)[tabValue];

	if (isLoading) {
		return <FuseLoading />;
	}

	if (!widget) {
		return null;
	}

	return (
		<Paper className="flex flex-col flex-auto p-6 shadow-sm rounded-xl overflow-hidden h-full">
			<div className="flex flex-col sm:flex-row items-start justify-between">
				<Typography className="text-lg font-medium tracking-tight leading-6 truncate">Schedule</Typography>
				<div className="mt-3 sm:mt-0">
					<Tabs
						value={tabValue}
						onChange={(ev, value: number) => setTabValue(value)}
					>
						{Object.entries(ranges).map(([key, label], index) => (
							<Tab
								key={key}
								value={index}
								label={label}
							/>
						))}
					</Tabs>
				</div>
			</div>
			<List className="py-0 mt-2 divide-y">
				{series[currentRange].map((item, index) => (
					<ListItem
						key={index}
						secondaryAction={
							<IconButton aria-label="more">
								<FuseSvgIcon>heroicons-solid:chevron-right</FuseSvgIcon>
							</IconButton>
						}
						disableGutters
					>
						<ListItemText
							classes={{ primary: 'font-medium' }}
							primary={item.title}
							secondary={
								<span className="flex flex-col sm:flex-row sm:items-center gap-1.5">
									{item.time && (
										<span className="flex items-center gap-1">
											<FuseSvgIcon color="disabled">heroicons-solid:clock</FuseSvgIcon>
											<Typography
												component="span"
												className="text-md"
												color="text.secondary"
											>
												{item.time}
											</Typography>
										</span>
									)}

									{item.location && (
										<span className="flex items-center gap-1">
											<FuseSvgIcon color="disabled">heroicons-solid:map-pin</FuseSvgIcon>
											<Typography
												component="span"
												className="text-md"
												color="text.secondary"
											>
												{item.location}
											</Typography>
										</span>
									)}
								</span>
							}
						/>
					</ListItem>
				))}
			</List>
		</Paper>
	);
}

export default memo(ScheduleWidget);
