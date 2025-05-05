import { useContactsApp } from '../context/ContactsAppContext';

export function useSearch() {
	const { searchText, setSearchText, resetSearchText } = useContactsApp();

	return {
		searchText,
		setSearchText,
		resetSearchText
	};
}
