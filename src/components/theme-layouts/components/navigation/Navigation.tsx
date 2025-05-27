import FuseNavigation from '@fuse/core/FuseNavigation';
import clsx from 'clsx';
import { useMemo } from 'react';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import { FuseNavigationProps } from '@fuse/core/FuseNavigation/FuseNavigation';
import useNavigationItems from './hooks/useNavigationItems';
import { useNavbar } from '../navbar/contexts/NavbarContext';
/**
 * Navigation
 */

type NavigationProps = Partial<FuseNavigationProps>;

function Navigation(props: NavigationProps) {
	const { className = '', layout = 'vertical', dense, active } = props;
	const { data: navigation } = useNavigationItems();
	const { closeMobileNavbar } = useNavbar();

	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));

	return useMemo(() => {
		function handleItemClick(item) {
			if (item?.url && isMobile) {
				closeMobileNavbar();
			}
		}

		return (
			<FuseNavigation
				className={clsx('navigation flex-1', className)}
				navigation={navigation}
				layout={layout}
				dense={dense}
				active={active}
				onItemClick={handleItemClick}
				checkPermission
			/>
		);
	}, [isMobile, navigation, active, className, dense, layout]);
}

export default Navigation;
