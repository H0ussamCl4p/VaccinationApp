import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { memo } from 'react';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseLoading from '@fuse/core/FuseLoading';
import PreviousStatementWidgetType from '../api/types/PreviousStatementWidgetType';
import { useGetWidget } from '../api/hooks/widgets/useGetWidget';

/**
 * The PreviousStatementWidget widget.
 */
function PreviousStatementWidget() {
	const { data: widget, isLoading } = useGetWidget<PreviousStatementWidgetType>('previousStatement');

	const status = widget?.status;
	const date = widget?.date;
	const limit = widget?.limit;
	const spent = widget?.spent;
	const minimum = widget?.minimum;

	if (isLoading) {
		return <FuseLoading />;
	}

	if (!widget) {
		return null;
	}

	return (
		<Paper className="relative flex flex-auto flex-col overflow-hidden rounded-xl shadow-sm">
			<div className="flex items-center justify-between px-2 pt-2">
				<div className="flex flex-col px-2">
					<Typography className="truncate text-lg leading-6 font-medium tracking-tight">
						Previous Statement
					</Typography>
					{status === 'paid' && (
						<Typography className="text-sm font-medium text-green-600">Paid on {date}</Typography>
					)}
					{status === 'pending' && (
						<Typography className="text-sm font-medium text-red-600">Must be paid before {date}</Typography>
					)}
				</div>
				<div className="">
					<IconButton aria-label="more">
						<FuseSvgIcon>heroicons-outline:ellipsis-vertical</FuseSvgIcon>
					</IconButton>
				</div>
			</div>
			<div className="flex flex-row flex-wrap gap-3 p-4">
				<div className="my-3 flex flex-col">
					<Typography
						color="text.secondary"
						className="text-sm leading-none font-medium"
					>
						Card Limit
					</Typography>
					<Typography className="mt-2 text-3xl leading-none font-medium">
						{limit.toLocaleString('en-US', {
							style: 'currency',
							currency: 'USD'
						})}
					</Typography>
				</div>
				<div className="my-3 flex flex-col">
					<Typography
						color="text.secondary"
						className="text-sm leading-none font-medium"
					>
						Spent
					</Typography>
					<Typography className="mt-2 text-3xl leading-none font-medium">
						{spent.toLocaleString('en-US', {
							style: 'currency',
							currency: 'USD'
						})}
					</Typography>
				</div>
				<div className="my-3 flex flex-col">
					<Typography
						color="text.secondary"
						className="text-sm leading-none font-medium"
					>
						Minimum
					</Typography>
					<Typography className="mt-2 text-3xl leading-none font-medium">
						{minimum.toLocaleString('en-US', {
							style: 'currency',
							currency: 'USD'
						})}
					</Typography>
				</div>
			</div>

			<div className="absolute bottom-0 -m-6 h-24 w-24 ltr:right-0 rtl:left-0">
				{status === 'paid' && (
					<FuseSvgIcon
						size={96}
						className="text-green-500 opacity-25 dark:text-green-400"
					>
						heroicons-outline:check-circle
					</FuseSvgIcon>
				)}

				{status === 'pending' && (
					<FuseSvgIcon
						size={96}
						className="text-red-500 opacity-25 dark:text-red-400"
					>
						heroicons-outline:exclamation-circle
					</FuseSvgIcon>
				)}
			</div>
		</Paper>
	);
}

export default memo(PreviousStatementWidget);
