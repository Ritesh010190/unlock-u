import React from 'react';
import './style.scss';
import MyGoal from '../../MyGoal';

export const Dashboard: React.FC<any> = (_props) => {
	return <MyGoal {..._props} isNewDashboard={true} />;
};
