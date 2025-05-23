import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { motion } from 'motion/react';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import SimplePricingCard from './SimplePricingCard';
import SimplePricingItemType from './SimplePricingItemType';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PricingContent from '../components/PricingContent';

/**
 * The simple pricing page.
 */
function SimplePricingPage() {
	const [period, setPeriod] = useState<SimplePricingItemType['period']>('month');

	const container = {
		show: {
			transition: {
				staggerChildren: 0.04
			}
		}
	};

	const item = {
		hidden: { opacity: 0, y: 100 },
		show: { opacity: 1, y: 0 }
	};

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
							className="mt-3 w-full text-center tracking-tight sm:text-2xl"
							color="text.secondary"
						>
							Start small and free, upgrade as you go. Take control of everything.
						</Typography>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { delay: 0.2 } }}
					>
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
					</motion.div>
				</div>
				<div className="mt-16 flex justify-center">
					<div className="container">
						<motion.div
							variants={container}
							initial="hidden"
							animate="show"
							className="grid grid-cols-1 items-center gap-y-6 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3 lg:gap-0"
						>
							<motion.div variants={item}>
								<SimplePricingCard
									className="lg:rounded-r-none"
									period={period}
									title="Personal"
									subtitle="Perfect for an individual or a small team starting to get bigger"
									yearlyPrice="$9"
									monthlyPrice="$6"
									buttonTitle="Start your trial"
									details={
										<div className="mt-8 flex flex-col gap-2">
											<Typography className="ml-0.5 leading-5">
												<b>10</b> projects
											</Typography>
											<Typography className="ml-0.5 leading-5">
												<b>5GB</b> storage
											</Typography>
											<Typography className="ml-0.5 leading-5">Analytics</Typography>
											<Typography className="ml-0.5 leading-5">Free mobile app</Typography>
											<Typography className="ml-0.5 leading-5">Access to forums</Typography>
										</div>
									}
								/>
							</motion.div>
							<motion.div
								variants={item}
								className="lg:z-99 lg:overflow-visible"
							>
								<SimplePricingCard
									className="lg:pb-28 lg:shadow-2xl"
									period={period}
									title="Premium"
									subtitle="Perfect for growing teams wanting to be in more control"
									yearlyPrice="$12"
									monthlyPrice="$15"
									buttonTitle="Start your trial"
									details={
										<div className="mt-8 flex flex-col gap-2">
											<Typography className="ml-0.5 leading-5">
												<b>Unlimited</b> projects
											</Typography>
											<Typography className="ml-0.5 leading-5">
												<b>Unlimited</b> storage
											</Typography>
											<Typography className="ml-0.5 leading-5">Custom domains</Typography>
											<Typography className="ml-0.5 leading-5">Bulk editing</Typography>
											<Typography className="ml-0.5 leading-5">12 / 5 support</Typography>
										</div>
									}
									isPopular
								/>
							</motion.div>
							<motion.div variants={item}>
								<SimplePricingCard
									className="lg:rounded-l-none"
									period={period}
									title="Enterprise"
									subtitle="Perfect for companies wanting advanced tools and support"
									yearlyPrice="$49"
									monthlyPrice="$69"
									buttonTitle="Start your trial"
									details={
										<div className="mt-8 flex flex-col gap-2">
											<Typography className="ml-0.5 leading-5">
												<b>Dedicated</b> hardware
											</Typography>
											<Typography className="ml-0.5 leading-5">
												<b>%99.9</b> uptime
											</Typography>
											<Typography className="ml-0.5 leading-5">Advanced analytics</Typography>
											<Typography className="ml-0.5 leading-5">3rd party integrations</Typography>
											<Typography className="ml-0.5 leading-5">24 / 7 support</Typography>
										</div>
									}
								/>
							</motion.div>
						</motion.div>
					</div>
				</div>
			</div>

			<PricingContent />
		</div>
	);
}

export default SimplePricingPage;
