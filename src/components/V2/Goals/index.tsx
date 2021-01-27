import React, { useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { Dashboard } from '../Dashboard';
import { PageHeader } from '../PageHeader';
import './style.scss';
import { CreateOkr } from './CreateObjective';
import { useTranslation } from 'react-i18next';

export const Goals: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [showAddGoal, setShowAddGoal] = useState<Boolean>(false);
	const showAddGoalForm = (show: Boolean) => {
		setShowAddGoal(show);
	};

	return (
		<Box className='wrapper-container'>
			<PageHeader {...props} showAddGoalForm={showAddGoalForm} />
			<Dashboard {...props} />
			<Box className='my-goals-area'>
				<Box className='my-goals-title'>
					<Typography variant='h4'>{t('myGoals')}</Typography>
				</Box>
				<CreateOkr {...props} showAddGoalForm={showAddGoalForm} showAddGoal={showAddGoal} />
			</Box>
		</Box>
	);
};
