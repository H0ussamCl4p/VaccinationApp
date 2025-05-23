import FusePageSimple from '@fuse/core/FusePageSimple';
import { useState } from 'react';
import { styled } from '@mui/material/styles';
import * as React from 'react';
import FuseLoading from '@fuse/core/FuseLoading';
import { Tabs, Tab } from '@mui/material';
import ProjectDashboardAppHeader from './components/ProjectDashboardAppHeader';
import HomeTab from './tabs/home/HomeTab';
import TeamTab from './tabs/team/TeamTab';
import BudgetTab from './tabs/budget/BudgetTab';
import { useGetWidgets } from './api/hooks/widgets/useGetWidgets';
import ProjectSelector from './components/ProjectSelector';

const Root = styled(FusePageSimple)(({ theme }) => ({
	'& .FusePageSimple-header': {
		// backgroundColor: theme.vars.palette.background.paper,
		// boxShadow: `inset 0 -1px 0 0px  ${theme.vars.palette.divider}`
	}
}));

/**
 * The ProjectDashboardApp page.
 */
function ProjectDashboardApp() {
	const { isLoading } = useGetWidgets();

	const [tabValue, setTabValue] = useState('home');

	function handleTabChange(event: React.SyntheticEvent, value: string) {
		setTabValue(value);
	}

	if (isLoading) {
		return <FuseLoading />;
	}

	return (
		<Root
			header={<ProjectDashboardAppHeader />}
			content={
				<div className="w-full pt-4 sm:pt-6">
					<div className="flex flex-col sm:flex-row gap-2 w-full px-6 md:px-8 flex sm:items-center justify-between">
						<Tabs
							value={tabValue}
							onChange={handleTabChange}
							aria-label="New user tabs"
						>
							<Tab
								value="home"
								label="Home"
							/>
							<Tab
								value="budget"
								label="Budget"
							/>
							<Tab
								value="team"
								label="Team"
							/>
						</Tabs>

						<ProjectSelector />
					</div>
					{tabValue === 'home' && <HomeTab />}
					{tabValue === 'budget' && <BudgetTab />}
					{tabValue === 'team' && <TeamTab />}
				</div>
			}
		/>
	);
}

export default ProjectDashboardApp;
