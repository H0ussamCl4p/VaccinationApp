import Paper from '@mui/material/Paper';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { memo, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { ApexOptions } from 'apexcharts';
import FuseLoading from '@fuse/core/FuseLoading';
import _ from 'lodash';
import { Tabs, Tab } from '@mui/material';
import GithubIssuesDataType from '../../../api/types/home/GithubIssuesDataType';
import ReactApexChart from 'react-apexcharts';
import { useGetWidget } from '../../../api/hooks/widgets/useGetWidget';

/**
 * The GithubIssuesWidget widget.
 */
function GithubIssuesWidget() {
	const theme = useTheme();
	const [awaitRender, setAwaitRender] = useState(true);
	const [tabValue, setTabValue] = useState(0);
	const { data: widget, isLoading } = useGetWidget<GithubIssuesDataType>('githubIssues');

	const overview = widget?.overview;
	const series = widget?.series;
	const ranges = widget?.ranges;
	const labels = widget?.labels;
	const currentRange = Object.keys(ranges || {})[tabValue];

	const chartOptions: ApexOptions = {
		chart: {
			fontFamily: 'inherit',
			foreColor: 'inherit',
			height: '100%',
			type: 'line',
			toolbar: {
				show: false
			},
			zoom: {
				enabled: false
			}
		},
		colors: [theme.palette.primary.main, theme.palette.secondary.main],
		labels,
		dataLabels: {
			enabled: true,
			enabledOnSeries: [0],
			background: {
				borderWidth: 0
			}
		},
		grid: {
			borderColor: theme.palette.divider
		},
		legend: {
			show: false
		},
		plotOptions: {
			bar: {
				columnWidth: '50%'
			}
		},
		states: {
			hover: {
				filter: {
					type: 'darken'
				}
			}
		},
		stroke: {
			width: [3, 0]
		},
		tooltip: {
			followCursor: true,
			theme: theme.palette.mode
		},
		xaxis: {
			axisBorder: {
				show: false
			},
			axisTicks: {
				color: theme.palette.divider
			},
			labels: {
				style: {
					colors: theme.palette.text.secondary
				}
			},
			tooltip: {
				enabled: false
			}
		},
		yaxis: {
			labels: {
				offsetX: -16,
				style: {
					colors: theme.palette.text.secondary
				}
			}
		}
	};

	useEffect(() => {
		setAwaitRender(false);
	}, []);

	if (isLoading) {
		return <FuseLoading />;
	}

	if (!widget) {
		return null;
	}

	if (awaitRender) {
		return null;
	}

	return (
		<Paper className="flex flex-col flex-auto p-6 shadow-sm rounded-xl overflow-hidden">
			<div className="flex flex-col sm:flex-row items-start justify-between">
				<Typography className="text-xl font-medium tracking-tight leading-6 truncate">
					Github Issues Summary
				</Typography>
				<div className="mt-3 sm:mt-0">
					<Tabs
						value={tabValue}
						onChange={(_ev, value: number) => setTabValue(value)}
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
			<div className="grid grid-cols-1 lg:grid-cols-2 grid-flow-row gap-6 w-full mt-8 sm:mt-4">
				<div className="flex flex-col flex-auto">
					<Typography
						className="font-medium"
						color="text.secondary"
					>
						New vs. Closed
					</Typography>
					<div className="flex flex-col flex-auto">
						<ReactApexChart
							className="flex-auto w-full"
							options={chartOptions}
							series={_.cloneDeep(series[currentRange])}
							height={320}
						/>
					</div>
				</div>
				<div className="flex flex-col">
					<Typography
						className="font-medium"
						color="text.secondary"
					>
						Overview
					</Typography>
					<div className="flex-auto grid grid-cols-4 gap-3 mt-6">
						<Box
							sx={{ backgroundColor: 'var(--mui-palette-background-default)' }}
							className="col-span-2 flex flex-col items-center justify-center py-8 px-1 rounded-xl border"
						>
							<Typography
								className="text-5xl sm:text-7xl font-semibold leading-none tracking-tight"
								color="primary.dark"
							>
								{overview[currentRange]['new-issues']}
							</Typography>
							<Typography
								className="mt-1 text-sm sm:text-lg font-medium"
								color="primary.dark"
							>
								New Issues
							</Typography>
						</Box>
						<Box
							sx={{ backgroundColor: 'var(--mui-palette-background-default)' }}
							className="col-span-2 flex flex-col items-center justify-center py-8 px-1 rounded-xl border"
						>
							<Typography
								className="text-5xl sm:text-7xl font-semibold leading-none tracking-tight"
								color="secondary.dark"
							>
								{overview[currentRange]['closed-issues']}
							</Typography>
							<Typography
								className="mt-1 text-sm sm:text-lg font-medium"
								color="secondary.dark"
							>
								Closed
							</Typography>
						</Box>
						<Box
							sx={{ backgroundColor: 'var(--mui-palette-background-default)' }}
							className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center py-8 px-1 rounded-xl border"
						>
							<Typography
								className="text-5xl font-semibold leading-none tracking-tight"
								color="text.secondary"
							>
								{overview[currentRange].fixed}
							</Typography>
							<Typography
								className="mt-1 text-sm font-medium text-center"
								color="text.secondary"
							>
								Fixed
							</Typography>
						</Box>
						<Box
							sx={{ backgroundColor: 'var(--mui-palette-background-default)' }}
							className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center py-8 px-1 rounded-xl border"
						>
							<Typography
								className="text-5xl font-semibold leading-none tracking-tight"
								color="text.secondary"
							>
								{overview[currentRange]['wont-fix']}
							</Typography>
							<Typography
								className="mt-1 text-sm font-medium text-center"
								color="text.secondary"
							>
								Won't Fix
							</Typography>
						</Box>
						<Box
							sx={{ backgroundColor: 'var(--mui-palette-background-default)' }}
							className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center py-8 px-1 rounded-xl border"
						>
							<Typography
								className="text-5xl font-semibold leading-none tracking-tight"
								color="text.secondary"
							>
								{overview[currentRange]['re-opened']}
							</Typography>
							<Typography
								className="mt-1 text-sm font-medium text-center"
								color="text.secondary"
							>
								Re-opened
							</Typography>
						</Box>
						<Box
							sx={{ backgroundColor: 'var(--mui-palette-background-default)' }}
							className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center py-8 px-1 rounded-xl border"
						>
							<Typography
								className="text-5xl font-semibold leading-none tracking-tight"
								color="text.secondary"
							>
								{overview[currentRange]['needs-triage']}
							</Typography>
							<Typography
								className="mt-1 text-sm font-medium text-center"
								color="text.secondary"
							>
								Needs Triage
							</Typography>
						</Box>
					</div>
				</div>
			</div>
		</Paper>
	);
}

export default memo(GithubIssuesWidget);
