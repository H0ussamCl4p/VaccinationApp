import OrdersHeader from './components/OrdersHeader';
import OrdersTable from './components/OrdersTable';
import FusePageCarded from '@fuse/core/FusePageCarded';
import { styled } from '@mui/material/styles';

const Root = styled(FusePageCarded)(() => ({
	'& .container': {
		maxWidth: '100%!important'
	}
}));

/**
 * The orders page.
 */
function Orders() {
	return (
		<Root
			header={<OrdersHeader />}
			content={<OrdersTable />}
		/>
	);
}

export default Orders;
