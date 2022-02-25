import React from 'react';
import { Box, Typography } from '@material-ui/core';
import './style/main.scss';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import noRecordFound from '../../images/no-reports-img.svg';
const NoReports = (props: any) => {
	return (
		<Box className='no-records-area'>
			<Box className='no-record-message'>
				<Typography variant='h2' component='h2'>
					Oops! No Report Available
				</Typography>
				<Typography variant='h4'>
					There are no reports available for Q3 2019 in the system. Please select a different timeframe.
				</Typography>
				<AnimatedIcon
					className='no-record-img'
					width='530'
					type='image/svg+xml'
					alt={'No Reports Available'}
					imagePath={noRecordFound}
				/>
			</Box>
		</Box>
	);
};
export default NoReports;
