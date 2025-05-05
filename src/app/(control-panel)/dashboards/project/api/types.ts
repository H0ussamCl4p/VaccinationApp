import BudgetDetailsDataType from './types/budget/BudgetDetailsDataType';
import BudgetDistributionDataType from './types/budget/BudgetDistributionDataType';
import ExpensesDataType from './types/budget/ExpensesDataType';
import WidgetDataType from './types/home/WidgetDataType';
import GithubIssuesDataType from './types/home/GithubIssuesDataType';
import ScheduleDataType from './types/home/ScheduleDataType';
import TaskDistributionDataType from './types/home/TaskDistributionDataType';
import TeamMemberType from './types/team/TeamMemberType';

export type ProjectDashboardWidgetType =
	| BudgetDetailsDataType
	| BudgetDistributionDataType
	| ExpensesDataType
	| WidgetDataType
	| GithubIssuesDataType
	| ScheduleDataType
	| TaskDistributionDataType
	| TeamMemberType[];

export type ProjectType = {
	id: number;
	name: string;
};
