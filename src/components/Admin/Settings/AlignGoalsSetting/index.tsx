import React from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SettingsTabPanel } from '..';
import { AlignGoalsSettingsTab } from './AlignGoalsSettingsTab';
import '../../../../styles/pages/admin/settings/align-goals/createGoalForm.scss';
import { CreateGoalForm } from './GoalForm/CreateGoalForm';
import { GoalsFormsList } from './GoalForm/GoalListing/GoalsFormsList';

export const AlignGoalsSetting: React.FC<any> = (props: any) => {
	const { handleTabChange, a11yProps, tabSelected, goalFormOpen, setGoalFormOpen, handleGoalFormOpen } = props;
	const { t } = useTranslation();

	return (
		<>
			{goalFormOpen ? (
				<CreateGoalForm />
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
