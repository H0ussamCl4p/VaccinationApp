import { useTheme } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { ApexOptions } from 'apexcharts';
import _ from 'lodash';
import ConversionsWidgetType from '../api/types/ConversionsWidgetType';
import { useGetWidget } from '../api/hooks/widgets/useGetWidget';
import ReactApexChart from 'react-apexcharts';

/**
 * The conversions widget.
 */
function ConversionsWidget() {
	const theme = useTheme();
	const { data: widget } = useGetWidget<ConversionsWidgetType>('conversions');

	const series = widget?.series;
	const amount = widget?.amount;
	const labels = widget?.labels;

	const chartOptions: ApexOptions = {
		chart: {
			animations: {
				enabled: false
			},
			fontFamily: 'inherit',
			foreColor: 'inherit',
			height: '100%',
			type: 'area',
			sparkline: {
				enabled: true
			}
		},
		colors: [theme.palette.secondary.main],
		fill: {
			colors: [theme.palette.secondary.light],
			opacity: 0.5
		},
		stroke: {
			curve: 'smooth',
			width: 2
		},
		tooltip: {
			followCursor: true,
			theme: 'dark'
		},
		xaxis: {
			type: 'category',
			categories: labels
		}
	};

	if (!widget) {
		return null;
	}

	return (
		<Paper className="flex flex-col flex-auto shadow-sm rounded-xl overflow-hidden">
			<div className="flex items-start justify-between m-4 mb-0">
				<Typography className="text-lg font-medium tracking-tight leading-6 truncate">Conversions</Typography>
				<div className="ml-2">
					<Chip
						size="small"
						className="font-medium text-sm"
						label="30 days"
					/>
				</div>
			</div>
			<div className="flex flex-col lg:flex-row lg:items-center mx-4 mt-3 gap-3">
				<Typography className="text-6xl font-bold tracking-tighter leading-none">
					{amount.toLocaleString('en-US')}
				</Typography>
				<div className="flex lg:flex-col">
					<FuseSvgIcon
						size={20}
						className="text-red-500"
					>
						heroicons-solid:arrow-trending-down
					</FuseSvgIcon>
					<Typography
						className="flex items-center ml-1 lg:ml-0 lg:mt-0.5 text-md leading-none whitespace-nowrap"
						color="text.secondary"
					>
						<span className="font-medium text-red-500">2%</span>
						<span className="ml-1">below target</span>
					</Typography>
				</div>
			</div>
			<div className="flex flex-col flex-auto h-20 -mb-2">
				<ReactApexChart
					options={chartOptions}
					series={_.cloneDeep(series)}
					type={chartOptions?.chart?.type}
					height={chartOptions?.chart?.height}
				/>
			</div>
		</Paper>
	);
}

export default ConversionsWidget;
