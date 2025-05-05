import { Outlet } from 'react-router';
import { ScrumboardAppProvider } from './contexts/ScrumboardAppContext';

/**
 * The scrumboard app.
 */
function ScrumboardApp() {
	return (
		<ScrumboardAppProvider>
			<Outlet />
		</ScrumboardAppProvider>
	);
}

export default ScrumboardApp;
