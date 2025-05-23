import _ from 'lodash';
import clsx from 'clsx';
import orderStatuses from '../constants/orderStatuses';

/**
 * The orders status properties.
 */
type OrdersStatusProps = {
	name: string;
};

/**
 * The orders status component.
 */
function OrdersStatus(props: OrdersStatusProps) {
	const { name } = props;

	return (
		<div
			className={clsx(
				'inline text-sm font-medium py-1 px-2 rounded-sm truncate',
				_.find(orderStatuses, { name })?.color
			)}
		>
			{name}
		</div>
	);
}

export default OrdersStatus;
