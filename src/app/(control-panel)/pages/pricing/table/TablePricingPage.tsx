import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { motion } from 'motion/react';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import TablePricingTable from './TablePricingTable';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PricingContent from '../components/PricingContent';

/**
 * The table pricing page.
 */
function TablePricingPage() {
	const [period, setPeriod] = useState<'month' | 'year'>('month');

	return (
		<div className="relative flex min-w-0 flex-auto flex-col overflow-hidden">
			<div className="relative overflow-hidden px-6 pt-8 pb-12 sm:px-16 sm:pt-20 sm:pb-24">
				<svg
					className="pointer-events-none absolute inset-0 -z-1"
					viewBox="0 0 960 540"
					width="100%"
					height="100%"
					preserveAspectRatio="xMidYMax slice"
					xmlns="http://www.w3.org/2000/svg"
				>
					<Box
						component="g"
						sx={{ color: 'divider' }}
						className="opacity-20"
						fill="none"
						stroke="currentColor"
						strokeWidth="100"
					>
						<circle
							r="234"
							cx="196"
							cy="23"
						/>
						<circle
							r="234"
							cx="790"
							cy="491"
						/>
					</Box>
				</svg>

				<div className="flex flex-col items-center">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { delay: 0.05 } }}
					>
						<PageBreadcrumb className="mb-4" />
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
					>
						<div className="text-center text-4xl leading-[1.25] font-extrabold tracking-tight sm:text-7xl">
							Take control of your productivity
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { delay: 0.15 } }}
					>
						<Typography
							className="mt-3 text-center tracking-tight sm:text-2xl"
							color="text.secondary"
						>
							Start small and free, upgrade as you go.
							<br />
							Take control of everything.
						</Typography>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { delay: 0.2 } }}
					>
						<Tabs
							className="mt-8"
							value={period}
							onChange={(_, value) => setPeriod(value)}
						>
							<Tab
								label="Monthly"
								value="month"
							/>
							<Tab
								label="Yearly"
								value="year"
							/>
						</Tabs>
					</motion.div>
				</div>
				<TablePricingTable period={period} />
			</div>
			<PricingContent />
		</div>
	);
}

export default TablePricingPage;
