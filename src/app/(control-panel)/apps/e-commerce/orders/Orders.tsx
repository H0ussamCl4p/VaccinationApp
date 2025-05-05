import GlobalStyles from '@mui/material/GlobalStyles';
import OrdersHeader from './components/OrdersHeader';
import OrdersTable from './components/OrdersTable';

/**
 * The orders page.
 */
function Orders() {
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
				<OrdersHeader />
				<OrdersTable />
			</div>
		</>
	);
}

export default Orders;
