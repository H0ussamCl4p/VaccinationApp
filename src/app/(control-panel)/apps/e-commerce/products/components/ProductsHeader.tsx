import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { motion } from 'motion/react';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import NavLinkAdapter from '@fuse/core/NavLinkAdapter';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import PageBreadcrumb from 'src/components/PageBreadcrumb';

/**
 * The products header.
 */
function ProductsHeader() {
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));

	return (
		<div className="flex flex-col flex-auto py-4">
			<PageBreadcrumb className="mb-2" />
			<div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 gap-2">
				<div className="flex flex-auto items-center gap-2">
					<motion.span
						initial={{ x: -20 }}
						animate={{ x: 0, transition: { delay: 0.2 } }}
					>
						<Typography className="text-4xl font-extrabold leading-none tracking-tight">
							Products
						</Typography>
					</motion.span>

					<div className="flex flex-1 items-center justify-end gap-2">
						<motion.div
							className="flex grow-0"
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
						>
							<Button
								className=""
								variant="contained"
								color="secondary"
								component={NavLinkAdapter}
								to="/apps/e-commerce/products/new"
								size={isMobile ? 'small' : 'medium'}
							>
								<FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>
								<span className="mx-1 sm:mx-2">Add</span>
							</Button>
						</motion.div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ProductsHeader;
