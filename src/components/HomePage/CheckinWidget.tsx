import React from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const CheckinWidget: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='checkin-widget box-rectangle-info'>
			<Box className='box-head'>
				<Typography variant='h2'>
					<span className='count-days'>2</span>
					{t('daysLeft')}
					{/* Checked In */}
				</Typography>
				<Typography variant='h5' className='font-weight-normal'>
					{t('fillOutCheckin')}

					{/*Check-in submitted for the current week. X day remaining to edit your answers */}
				</Typography>
			</Box>

			<Box className='box-content'>
				<Typography variant='h6'>{t('statusCheckins')}</Typography>
				<List disablePadding>
					<ListItem>
						<Typography variant='body2'>
							<span className='week-status checked-in'></span> {t('checkedInLabel')}
						</Typography>
						<Typography variant='h6'>Nov 21 - Nov 25</Typography>
					</ListItem>
					<ListItem>
						<Typography variant='body2'>
							<span className='week-status checked-in-missed'></span> Missed
						</Typography>
						<Typography variant='h6'>Nov 28 - Dec 02</Typography>
					</ListItem>
					<ListItem>
						<Typography variant='body2'>
							<span className='week-status checked-no-data'></span> Missed
						</Typography>
						<Typography variant='h6'>Nov 28 - Dec 02</Typography>
					</ListItem>
					<ListItem>
						<Typography variant='body2'>
							<span className='week-status '></span> Check-in Pending
						</Typography>
						<Typography variant='h6'>Nov 28 - Dec 02</Typography>
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};
