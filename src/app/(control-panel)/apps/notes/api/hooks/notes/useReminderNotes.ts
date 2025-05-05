import { useQuery } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';

export const reminderNotesQueryKey = ['notes', 'reminders'] as const;

export const useReminderNotes = () => {
	return useQuery({
		queryFn: notesApi.getReminderNotes,
		queryKey: reminderNotesQueryKey
	});
};
