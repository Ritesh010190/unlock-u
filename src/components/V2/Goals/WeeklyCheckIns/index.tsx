import { Box, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import '../../../../styles/weeklyCheckins.scss';

export const WeeklyCheckIns: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<Box className='weekly-check-ins-wrap'>
			<Box className='check-ins-head'>
				<Typography variant='h3'>{t('weeklyCheckInsHead')}</Typography>
				<Typography variant='h5'>{t('daysRemaining', { totalDays: 7 })}</Typography>
			</Box>
			<Box className='check-ins-content'>
				<Box className='col-two-third'>sd</Box>
				<Box className='col-one-third'>sds</Box>
			</Box>
		</Box>
	);
};
