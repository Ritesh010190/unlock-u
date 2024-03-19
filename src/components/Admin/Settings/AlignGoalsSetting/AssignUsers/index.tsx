import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AssignUsersTab, AssignUsersTabPanel } from './AssignUsersTab';
import { GoalCycleAssignUsersList } from '../GoalCycle/GoalCycleAssignUsersList';

export const AssignUsers: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [selectedAssignUsersTab, setSelectedAssignUsersTab] = useState<any>(0);

	const setTabValue = (newValue: Number) => {
		setSelectedAssignUsersTab(newValue);
	};

	const handleAssignUsersTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setTabValue(newValue);
	};

	return (
		<Box className='full-rectangular-card assign-users-card'>
			<Box className='assign-users-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('assigneUser')}
				</Typography>
			</Box>
			<Box className='assign-users-tab-section'>
				<AssignUsersTab
					{...props}
					selectedAssignUsersTab={selectedAssignUsersTab}
					handleAssignUsersTabChange={handleAssignUsersTabChange}
				/>
			</Box>
			<Box className=''>
				<AssignUsersTabPanel value={selectedAssignUsersTab} index={0}>
					<GoalCycleAssignUsersList />
				</AssignUsersTabPanel>
				<AssignUsersTabPanel value={selectedAssignUsersTab} index={1}>
					<>Goal Roles</>
				</AssignUsersTabPanel>
				<AssignUsersTabPanel value={selectedAssignUsersTab} index={2}>
					<>Date of joining</>
				</AssignUsersTabPanel>
			</Box>
		</Box>
	);
};
