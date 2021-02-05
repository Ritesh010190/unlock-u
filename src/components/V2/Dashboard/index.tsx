import React from 'react';
import './style.scss';
import MyGoal from '../../MyGoal';

export const Dashboard: React.FC<any> = (props) => {
	return <MyGoal {...props} isNewDashboard={true} />;
};
