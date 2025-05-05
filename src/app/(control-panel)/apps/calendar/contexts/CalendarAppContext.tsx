import { createContext, useContext, useState, useCallback } from 'react';
import { DateSelectArg, EventClickArg } from '@fullcalendar/core';
import { formatISO } from 'date-fns/formatISO';
import { DeepPartial } from 'react-hook-form';
import { CalendarEvent } from '../api/types';

export const dateFormat = 'YYYY-MM-DDTHH:mm:ss.sssZ';

export type EventDialogType = {
	type: 'new' | 'edit';
	props: {
		open: boolean;
		anchorPosition?: { top: number; left: number };
	};
	data?: DeepPartial<CalendarEvent> | null;
};

type CalendarAppContextType = {
	selectedLabels: string[];
	eventDialog: EventDialogType;
	setSelectedLabels: (labels: string[]) => void;
	toggleSelectedLabels: (label: string) => void;
	openNewEventDialog: (selectInfo: Partial<DateSelectArg>) => void;
	openEditEventDialog: (clickInfo: EventClickArg) => void;
	closeNewEventDialog: () => void;
	closeEditEventDialog: () => void;
};

const initialState = {
	selectedLabels: [],
	eventDialog: {
		type: 'new' as const,
		props: {
			open: false,
			anchorPosition: { top: 200, left: 400 }
		},
		data: null
	}
};

const CalendarAppContext = createContext<CalendarAppContextType | null>(null);

export function CalendarAppProvider({ children }: { children: React.ReactNode }) {
	const [selectedLabels, setSelectedLabels] = useState<string[]>(initialState.selectedLabels);
	const [eventDialog, setEventDialog] = useState<EventDialogType>(initialState.eventDialog);

	const toggleSelectedLabels = useCallback((label: string) => {
		setSelectedLabels((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]));
	}, []);

	const openNewEventDialog = useCallback((selectInfo: Partial<DateSelectArg>) => {
		const { start, end, jsEvent } = selectInfo;
		setEventDialog({
			type: 'new',
			props: {
				open: true,
				anchorPosition: { top: jsEvent.pageY, left: jsEvent.pageX }
			},
			data: {
				start: formatISO(start),
				end: formatISO(end)
			}
		});
	}, []);

	const openEditEventDialog = useCallback((clickInfo: EventClickArg) => {
		const { jsEvent, event } = clickInfo;
		const { id, title, allDay, start, end, extendedProps } = event;
		setEventDialog({
			type: 'edit',
			props: {
				open: true,
				anchorPosition: { top: jsEvent.pageY, left: jsEvent.pageX }
			},
			data: {
				id,
				title,
				allDay,
				extendedProps,
				start: formatISO(start),
				end: formatISO(end)
			}
		});
	}, []);

	const closeNewEventDialog = useCallback(() => {
		setEventDialog(initialState.eventDialog);
	}, []);

	const closeEditEventDialog = useCallback(() => {
		setEventDialog({
			...initialState.eventDialog,
			type: 'edit'
		});
	}, []);

	return (
		<CalendarAppContext.Provider
			value={{
				selectedLabels,
				eventDialog,
				setSelectedLabels,
				toggleSelectedLabels,
				openNewEventDialog,
				openEditEventDialog,
				closeNewEventDialog,
				closeEditEventDialog
			}}
		>
			{children}
		</CalendarAppContext.Provider>
	);
}

export function useCalendarApp() {
	const context = useContext(CalendarAppContext);

	if (!context) {
		throw new Error('useCalendarApp must be used within a CalendarAppProvider');
	}

	return context;
}
