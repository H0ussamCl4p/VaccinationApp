import AccountBalanceWidgetType from './types/AccountBalanceWidgetType';
import BudgetWidgetType from './types/BudgetWidgetType';
import CurrentStatementWidgetType from './types/CurrentStatementWidgetType';
import PreviousStatementWidgetType from './types/PreviousStatementWidgetType';
import RecentTransactionsWidgetType from './types/RecentTransactionsWidgetType';

export type FinanceDashboardWidgetType =
	| AccountBalanceWidgetType
	| BudgetWidgetType
	| CurrentStatementWidgetType
	| PreviousStatementWidgetType
	| RecentTransactionsWidgetType;
