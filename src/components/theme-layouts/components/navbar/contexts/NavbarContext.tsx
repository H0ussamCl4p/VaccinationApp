import { createContext, useContext, useState, ReactNode } from 'react';

type NavbarContextType = {
	isOpen: boolean;
	mobileOpen: boolean;
	foldedOpen: boolean;
	toggleFolded: () => void;
	openFolded: () => void;
	closeFolded: () => void;
	toggleMobileNavbar: () => void;
	openMobileNavbar: () => void;
	closeMobileNavbar: () => void;
	closeNavbar: () => void;
	openNavbar: () => void;
	toggleNavbar: () => void;
	reset: () => void;
};

const initialState = {
	isOpen: true,
	mobileOpen: false,
	foldedOpen: false
};

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

type NavbarProviderProps = {
	children: ReactNode;
};

export function NavbarProvider({ children }: NavbarProviderProps) {
	const [state, setState] = useState(initialState);

	const toggleFolded = () => setState((prev) => ({ ...prev, foldedOpen: !prev.foldedOpen }));
	const openFolded = () => setState((prev) => ({ ...prev, foldedOpen: true }));
	const closeFolded = () => setState((prev) => ({ ...prev, foldedOpen: false }));

	const toggleMobileNavbar = () => setState((prev) => ({ ...prev, mobileOpen: !prev.mobileOpen }));
	const openMobileNavbar = () => setState((prev) => ({ ...prev, mobileOpen: true }));
	const closeMobileNavbar = () => setState((prev) => ({ ...prev, mobileOpen: false }));

	const closeNavbar = () => setState((prev) => ({ ...prev, isOpen: false }));
	const openNavbar = () => setState((prev) => ({ ...prev, isOpen: true }));
	const toggleNavbar = () => setState((prev) => ({ ...prev, isOpen: !prev.isOpen }));

	const reset = () => setState(initialState);

	const value = {
		...state,
		toggleFolded,
		openFolded,
		closeFolded,
		toggleMobileNavbar,
		openMobileNavbar,
		closeMobileNavbar,
		closeNavbar,
		openNavbar,
		toggleNavbar,
		reset
	};

	return <NavbarContext.Provider value={value}>{children}</NavbarContext.Provider>;
}

export function useNavbar() {
	const context = useContext(NavbarContext);

	if (context === undefined) {
		throw new Error('useNavbar must be used within a NavbarProvider');
	}

	return context;
}

export { NavbarContext };
