import React from 'react';
import './style.scss';
import OkrFilter from '../../../MyGoal/OkrFilter';

export const GoalOkrFilter: React.FC<any> = (props) => {
	return <OkrFilter {...props} isNewOkrFilter={true} />;
};
