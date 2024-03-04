import React from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SettingsTabPanel } from '..';
import { AlignGoalsSettingsTab } from './AlignGoalsSettingsTab';
import '../../../../styles/pages/admin/settings/align-goals/createGoalForm.scss';
import '../../../../styles/pages/admin/settings/align-goals/createCycleForm.scss';
import { CreateGoalForm } from './GoalForm/CreateGoalForm';
import { GoalsFormsList } from './GoalForm/GoalFormListing/GoalsFormsList';
import { CreateCycleForm } from './GoalCycle/CreateCycleForm';

export const AlignGoalsSetting: React.FC<any> = (props: any) => {
	const {
		handleTabChange,
		a11yProps,
		setTabSelected,
		tabSelected,
		goalFormOpen,
		setGoalFormOpen,
		handleGoalFormOpen,
		goalCycleOpen,
		setGoalCycleOpen,
		handleGoalCycleOpen,
	} = props;
	const { t } = useTranslation();

	return (
		<>
			{goalFormOpen ? (
				<CreateGoalForm />
			) : goalCycleOpen ? (
				<CreateCycleForm
					{...props}
					tabSelected={tabSelected}
					setTabSelected={setTabSelected}
					goalCycleOpen={goalCycleOpen}
					setGoalCycleOpen={setGoalCycleOpen}
					handleGoalCycleOpen={handleGoalCycleOpen}
				/>
			) : (
				<Box className='align-settings'>
					<Box className='admin-tabpanel-inner'>
						<Box className='admin-tabpanel-head'>
							<Box className='admin-tabpanel-head-left'>
								<AlignGoalsSettingsTab
									a11yProps={a11yProps}
									tabSelected={tabSelected}
									handleTabChange={handleTabChange}
								/>
							</Box>
							<Box className='admin-tabpanel-head-right'></Box>
						</Box>
						<SettingsTabPanel value={tabSelected} index={0}>
							<>Goal Cycles List</>
						</SettingsTabPanel>
						<SettingsTabPanel value={tabSelected} index={1}>
							<GoalsFormsList />
						</SettingsTabPanel>
					</Box>
				</Box>
			)}
		</>
	);
};
