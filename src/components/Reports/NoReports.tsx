import React from 'react';
import { Box, Typography } from '@material-ui/core';
import './style/main.scss';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import noRecordFound from '../../images/no-reports-img.svg';
const NoReports = (props: any) => {
	const { t } = props;
	return (
		<Box className='no-records-area'>
			<Box className='no-record-message'>
				<Typography variant='h2' component='h2'>
					{t('noReportHead')}
				</Typography>
				<Typography variant='h4'>
					{t('noReportMsg')}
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
