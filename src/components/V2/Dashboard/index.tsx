import React from 'react';
import { Box, Typography } from '@material-ui/core';
import './style.scss';

export const DashboardV2: React.FC<any> = (_props) => {
	return (
		<Box className='my-progress-area'>
			<Typography variant='h4'>My Progress</Typography>
			<Box className='my-progress-content'></Box>
		</Box>
	);
};
