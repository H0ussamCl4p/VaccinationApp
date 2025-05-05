import { useQuery } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';

export const noteQueryKey = (noteId: string) => ['notes', 'detail', noteId] as const;

export const useNote = (noteId: string) => {
	return useQuery({
		queryFn: () => notesApi.getNote(noteId),
		queryKey: noteQueryKey(noteId),
		enabled: !!noteId
	});
};
