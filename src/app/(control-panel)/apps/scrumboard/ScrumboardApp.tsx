import { Outlet } from 'react-router';
import { ScrumboardAppContextProvider } from './contexts/ScrumboardAppContext/ScrumboardAppContextProvider';

/**
 * The scrumboard app.
 */
function ScrumboardApp() {
	return (
		<ScrumboardAppContextProvider>
			<Outlet />
		</ScrumboardAppContextProvider>
	);
}

export default ScrumboardApp;
