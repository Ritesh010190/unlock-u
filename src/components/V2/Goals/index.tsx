import React, { useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { DashboardV2 } from '../Dashboard';
import { PageHeader } from '../PageHeader';
import './style.scss';
import { CreateOkr } from './CreateObjective';
import { useTranslation } from 'react-i18next';

export const Goals: React.FC<any> = (props) => {
	const [showAddGoal, setShowAddGoal] = useState<boolean>(false);
	const showAddGoalForm = (show: boolean) => {
		setShowAddGoal(show);
	};
	const [date, setDate] = useState<Date | null>(new Date());

	const { t } = useTranslation();
	return (
		<Box className='wrapper-container'>
			<PageHeader {...props} showAddGoalForm={showAddGoalForm} />
			<DashboardV2 {...props} />
			<Box className='my-goals-area'>
				<Box className='my-goals-title'>
					<Typography variant='h4'>{t('myGoals')}</Typography>
				</Box>
				<CreateOkr {...props} showAddGoalForm={showAddGoalForm} showAddGoal={showAddGoal} />
			</Box>
		</Box>
	);
};
