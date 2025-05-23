import OrdersHeader from './components/OrdersHeader';
import OrdersTable from './components/OrdersTable';
import FusePageCarded from '@fuse/core/FusePageCarded';

/**
 * The orders page.
 */
function Orders() {
	return (
		<FusePageCarded
			header={<OrdersHeader />}
			content={<OrdersTable />}
		/>
	);
}

export default Orders;
