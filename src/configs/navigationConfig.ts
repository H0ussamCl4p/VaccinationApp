import i18n from '@i18n';
import { FuseNavItemType } from '@fuse/core/FuseNavigation/types/FuseNavItemType';
import ar from './navigation-i18n/ar';
import en from './navigation-i18n/en';
import SettingsAppNavigation from '../app/(control-panel)/apps/settings/lib/constants/SettingsAppNavigation';

i18n.addResourceBundle('en', 'navigation', en);
i18n.addResourceBundle('ar', 'navigation', ar);

/**
 * The navigationConfig object is an array of navigation items for the Fuse application.
 */
const navigationConfig: FuseNavItemType[] = [
	{
		id: 'dashboards',
		title: 'Dashboards',
		subtitle: 'Unique dashboard designs',
		type: 'group',
		icon: 'lucide:layout-dashboard',
		translate: 'DASHBOARDS',
		children: [
			{
				id: 'dashboards.welcome',
				title: 'Welcome',
				type: 'item',
				icon: 'lucide:home',
				url: '/dashboards/welcome' 
			},
		]
	},
	{
		id: 'apps',
		title: 'Applications',
		subtitle: 'Custom made application designs',
		type: 'group',
		icon: 'lucide:box',
		translate: 'APPLICATIONS',
		children: [
			// 1. Calendar
			{
				id: 'apps.calendar',
				title: 'Calendar',
				subtitle: `Today's date: ${new Date().toLocaleDateString()}`,
				type: 'item',
				icon: 'lucide:calendar',
				url: '/apps/calendar',
				translate: 'CALENDAR'
			},
			// 2. Patients
			{
				id: 'apps.patients',
				title: 'Patients',
				type: 'item',
				icon: 'lucide:users',
				url: '/apps/patients'
			},
			// 3. Help Center (collapse)
			{
				id: 'apps.help-center',
				title: 'Help Center',
				type: 'collapse',
				icon: 'lucide:info',
				url: '/apps/help-center',
				children: [
					{ id: 'apps.help-center.home', title: 'Home', type: 'item', url: '/apps/help-center', end: true },
					{ id: 'apps.help-center.faqs', title: 'FAQs', type: 'item', url: '/apps/help-center/faqs' },
					{ id: 'apps.help-center.guides', title: 'Guides', type: 'item', url: '/apps/help-center/guides' },
					{ id: 'apps.help-center.support', title: 'Support', type: 'item', url: '/apps/help-center/support' }
				]
			},
			// 4. Users
			{
				id: 'apps.users',
				title: 'Users',
				type: 'item',
				icon: 'lucide:user-cog',
				url: '/apps/users',
				// Only show to admin or root
				auth: ['admin', 'root']
			},
			// 5. Vaccine Patient (assignment)
			{
				id: 'apps.vaccine-patient',
				title: 'Vaccine Patient',
				type: 'item',
				icon: 'lucide:shield-plus',
				url: '/apps/vaccine-patient',
				// visible to all roles
			},
			// 6. Vaccines (catalog)
			{
				id: 'apps.vaccines',
				title: 'Vaccines',
				type: 'item',
				icon: 'lucide:syringe',
				url: '/apps/vaccines',
				auth: ['admin','root']
			},
			// 6. Centers (catalog)
			{
				id: 'apps.centers',
				title: 'Centers',
				type: 'item',
				icon: 'lucide:map-pin',
				url: '/apps/centers',
				auth: ['admin','root']
			},
			// 5. Settings
			{
				...SettingsAppNavigation,
				type: 'item',
				badge: { title: 'NEW' }
			}
		]
	}
];

export default navigationConfig;
