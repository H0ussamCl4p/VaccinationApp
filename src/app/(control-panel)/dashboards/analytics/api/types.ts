import AgeWidgetType from './types/AgeWidgetType';
import ConversionsWidgetType from './types/ConversionsWidgetType';
import GenderWidgetType from './types/GenderWidgetType';
import ImpressionsWidgetType from './types/ImpressionsWidgetType';
import LanguageWidgetType from './types/LanguageWidgetType';
import NewVsReturningWidgetType from './types/NewVsReturningWidgetType';
import VisitsWidgetType from './types/VisitsWidgetType';
import VisitorsVsPageViewsType from './types/VisitorsVsPageViewsType';

export type AnalyticsDashboardWidgetType =
	| AgeWidgetType
	| ConversionsWidgetType
	| GenderWidgetType
	| ImpressionsWidgetType
	| LanguageWidgetType
	| NewVsReturningWidgetType
	| VisitsWidgetType
	| VisitorsVsPageViewsType;
