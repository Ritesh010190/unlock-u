import React, { Fragment } from 'react';
import { Box } from '@material-ui/core';
import { DashboardV2 } from '../Dashboard';
import { customCall } from './utils';
import { PageHeader } from '../PageHeader';
import './style.scss';

export const Goals: React.FC<any> = (props) => {
	console.log(props);

	return (
		<Fragment>
			<PageHeader />
			<DashboardV2 {...props} />
			<Box className='myGoal'>Hi, I am V2 --- {customCall()}</Box>
		</Fragment>
	);
};
