import GlobalStyles from '@mui/material/GlobalStyles';
import ProductsHeader from './components/ProductsHeader';
import ProductsTable from './components/ProductsTable';

/**
 * The products page.
 */
function Products() {
	return (
		<>
			<GlobalStyles
				styles={() => ({
					'#root': {
						maxHeight: '100vh'
					}
				})}
			/>
			<div className="w-full h-full flex flex-col px-4">
				<ProductsHeader />
				<ProductsTable />
			</div>
		</>
	);
}

export default Products;
