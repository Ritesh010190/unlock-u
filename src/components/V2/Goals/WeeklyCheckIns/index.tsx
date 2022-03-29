import { Avatar, Box, Typography } from '@material-ui/core';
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
				<Box className='col-two-third'>
					<Box className='user-info'>
						<Avatar className='user-avatar' key={`user-avtar`} src={''}>
							SG
						</Avatar>
						<Box className='user-info-details'>
							<Typography variant='h4'>Natelie Smith</Typography>
							<Typography variant='body2'>Direct Sales Manager</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='col-one-third'>sds</Box>
			</Box>
		</Box>
	);
};
