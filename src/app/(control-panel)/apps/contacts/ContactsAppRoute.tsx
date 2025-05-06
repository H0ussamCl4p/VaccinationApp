import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import ContactView from './contact/ContactView';
import ContactNewEditForm from './contact/ContactNewEditForm';

const ContactsApp = lazy(() => import('./ContactsApp'));

/**
 * The ContactsApp Route.
 */
const ContactsAppRoute: FuseRouteItemType = {
	path: 'apps/contacts',
	element: <ContactsApp />,
	children: [
		{
			path: ':contactId',
			element: <ContactView />
		},
		{
			path: ':contactId/edit',
			element: <ContactNewEditForm />
		}
	]
};

export default ContactsAppRoute;
