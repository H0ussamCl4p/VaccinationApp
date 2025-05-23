import ProductsHeader from './components/ProductsHeader';
import ProductsTable from './components/ProductsTable';
import FusePageCarded from '@fuse/core/FusePageCarded';

/**
 * The products page.
 */
function Products() {
	return (
		<FusePageCarded
			header={<ProductsHeader />}
			content={<ProductsTable />}
		/>
	);
}

export default Products;
