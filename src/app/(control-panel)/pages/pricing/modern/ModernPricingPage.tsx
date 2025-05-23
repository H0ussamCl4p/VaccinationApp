import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { motion } from 'motion/react';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import ModernPricingCard from './ModernPricingCard';
import ModernPricingItemType from './ModernPricingItemType';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PricingContent from '../components/PricingContent';

/**
 * The modern pricing page.
 */
function ModernPricingPage() {
	const [period, setPeriod] = useState<ModernPricingItemType['period']>('month');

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
			<div className="relative overflow-hidden px-6 pb-12 pt-8 sm:px-16 sm:pb-24 sm:pt-20">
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
						<div className="text-center text-4xl font-extrabold leading-[1.25] tracking-tight sm:text-7xl">
							Take control of your productivity
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { delay: 0.15 } }}
					>
						<Typography
							className="mt-3 text-center tracking-tight sm:text-2xl w-full"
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
							className="grid grid-cols-1 gap-y-1.5 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3 lg:gap-y-0"
						>
							<motion.div variants={item}>
								<ModernPricingCard
									period={period}
									title="Personal"
									subtitle="Perfect for an individual or a small team starting to get bigger"
									yearlyPrice="$9.00"
									monthlyPrice="$6.00"
									buttonTitle="Get Started"
									details={
										<div className="mt-12 flex flex-col">
											<Typography className="font-semibold">Core features, including:</Typography>
											<div className="flex flex-col gap-2 mt-4">
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														<b>10</b> projects
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														<b>5GB</b> storage
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">Analytics</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														Free mobile app
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														Access to forums
													</Typography>
												</div>
											</div>
										</div>
									}
								/>
							</motion.div>
							<motion.div variants={item}>
								<ModernPricingCard
									period={period}
									title="Premium"
									subtitle="Perfect for growing teams wanting to be in more control"
									yearlyPrice="$12.00"
									monthlyPrice="$15.00"
									buttonTitle="Start a free 14-day trial"
									details={
										<div className="mt-12 flex flex-col">
											<Typography className="font-semibold">Personal features, plus:</Typography>
											<div className="flex flex-col gap-2 mt-4">
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														<b>Unlimited</b> projects
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														<b>Unlimited</b> storage
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">Custom domains</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">Bulk editing</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">12 / 5 support</Typography>
												</div>
											</div>
										</div>
									}
									isPopular
								/>
							</motion.div>
							<motion.div variants={item}>
								<ModernPricingCard
									period={period}
									title="Enterprise"
									subtitle="Perfect for companies wanting advanced tools and support"
									yearlyPrice="$49.00"
									monthlyPrice="$69.00"
									buttonTitle="Start a free 7-day trial"
									details={
										<div className="mt-12 flex flex-col">
											<Typography className="font-semibold">Premium features, plus:</Typography>
											<div className="flex flex-col gap-2 mt-4">
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														<b>Dedicated</b> hardware
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														<b>%99.9</b> uptime
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														Advanced analytics
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">
														3rd party integrations
													</Typography>
												</div>
												<div className="flex">
													<FuseSvgIcon
														className="text-green-600"
														size={20}
													>
														heroicons-solid:check
													</FuseSvgIcon>
													<Typography className="ml-0.5 leading-5">24 / 7 support</Typography>
												</div>
											</div>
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

export default ModernPricingPage;
