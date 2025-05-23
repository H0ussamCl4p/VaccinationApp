import MailList from './MailList';
import MailsToolbar from './MailsToolbar';

type MailsProps = {
	onToggleLeftSidebar: () => void;
};

/**
 * The mails component.
 */
function Mails(props: MailsProps) {
	const { onToggleLeftSidebar } = props;

	return (
		<div className="flex min-h-full w-full flex-col">
			<MailsToolbar onToggleLeftSidebar={onToggleLeftSidebar} />
			<MailList />
		</div>
	);
}

export default Mails;
