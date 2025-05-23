import BtcMainChart from './widgets/BTCMainChart';

/**
 * Crypto Dashboard App Content
 */
function CryptoDashboardAppContent() {
	return (
		<div className="flex flex-col flex-auto min-w-0 max-w-full overflow-hidden">
			<BtcMainChart />
		</div>
	);
}

export default CryptoDashboardAppContent;
