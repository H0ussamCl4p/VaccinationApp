import { createContext, useState, useContext, useCallback, ReactNode } from 'react';
import { PartialDeep } from 'type-fest';
import { FuseFlatNavItemType, FuseNavItemType } from '@fuse/core/FuseNavigation/types/FuseNavItemType';
import FuseNavigationHelper from '@fuse/utils/FuseNavigationHelper';
import FuseNavItemModel from '@fuse/core/FuseNavigation/models/FuseNavItemModel';
import navigationConfig from 'src/configs/navigationConfig';

// Define the context type
type NavigationContextType = {
	navigationItems: FuseFlatNavItemType[];
	appendNavigationItem: (item: FuseNavItemType, parentId?: string | null) => void;
	prependNavigationItem: (item: FuseNavItemType, parentId?: string | null) => void;
	updateNavigationItem: (id: string, item: PartialDeep<FuseNavItemType>) => void;
	removeNavigationItem: (id: string) => void;
	resetNavigation: () => void;
	getNavigationItemById: (id: string) => FuseFlatNavItemType | undefined;
	setNavigation: (items: FuseNavItemType[]) => void;
};

// Create the context
const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

// Create the provider component
export function NavigationProvider({ children }: { children: ReactNode }) {
	const [navigationItems, setNavigationItems] = useState<FuseFlatNavItemType[]>(
		FuseNavigationHelper.flattenNavigation(navigationConfig)
	);

	const setNavigation = useCallback((items: FuseNavItemType[]) => {
		setNavigationItems(FuseNavigationHelper.flattenNavigation(items));
	}, []);

	const appendNavigationItem = useCallback(
		(item: FuseNavItemType, parentId?: string | null) => {
			const navigation = FuseNavigationHelper.unflattenNavigation(navigationItems);
			setNavigation(FuseNavigationHelper.appendNavItem(navigation, FuseNavItemModel(item), parentId));
		},
		[navigationItems, setNavigation]
	);

	const prependNavigationItem = useCallback(
		(item: FuseNavItemType, parentId?: string | null) => {
			const navigation = FuseNavigationHelper.unflattenNavigation(navigationItems);
			setNavigation(FuseNavigationHelper.prependNavItem(navigation, FuseNavItemModel(item), parentId));
		},
		[navigationItems, setNavigation]
	);

	const updateNavigationItem = useCallback(
		(id: string, item: PartialDeep<FuseNavItemType>) => {
			const navigation = FuseNavigationHelper.unflattenNavigation(navigationItems);
			setNavigation(FuseNavigationHelper.updateNavItem(navigation, id, item));
		},
		[navigationItems, setNavigation]
	);

	const removeNavigationItem = useCallback(
		(id: string) => {
			const navigation = FuseNavigationHelper.unflattenNavigation(navigationItems);
			setNavigation(FuseNavigationHelper.removeNavItem(navigation, id));
		},
		[navigationItems, setNavigation]
	);

	const resetNavigation = useCallback(() => {
		setNavigationItems(FuseNavigationHelper.flattenNavigation(navigationConfig));
	}, []);

	const getNavigationItemById = useCallback(
		(id: string) => navigationItems.find((item) => item.id === id),
		[navigationItems]
	);

	const value = {
		setNavigation,
		navigationItems,
		appendNavigationItem,
		prependNavigationItem,
		updateNavigationItem,
		removeNavigationItem,
		resetNavigation,
		getNavigationItemById
	};

	return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

// Custom hooks to use the context
export function useNavigation() {
	const context = useContext(NavigationContext);

	if (context === undefined) {
		throw new Error('useNavigation must be used within a NavigationProvider');
	}

	return context;
}
