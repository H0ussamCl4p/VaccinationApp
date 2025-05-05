import { useQuery } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';

export const useArchivedNotes = () => {
	return useQuery({
		queryKey: ['notes', 'archived'],
		queryFn: () => notesApi.getArchivedNotes()
	});
};
