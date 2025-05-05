import { api } from '@/utils/api';
import { FinanceDashboardWidgetType } from './types';

export const financeApi = {
	getWidgets: async (): Promise<Record<string, FinanceDashboardWidgetType>> => {
		return await api.get('mock/finance-dashboard/widgets').json();
	}
};
