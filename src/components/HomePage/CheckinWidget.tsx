import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';

export const CheckinWidget: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='checkin-widget box-rectangle-info'>
			<Box className='box-head'>
				<Typography variant='h2'>
					<span className='count-days'>2</span>Checked In
					{/* Days Left */}
				</Typography>
				<Typography variant='h5' className='font-weight-normal'>
				Check-in submitted for the current week. X day remaining to edit your answers
					{/* Fill out your Current Check-in */}
				</Typography>
			</Box>

			<Box className='box-content'>
				<Typography variant='h6'>Status of Check-ins</Typography>
				<List disablePadding>
					<ListItem>
						<Typography variant='body2'>
							<span className='week-status checked-in'></span> Checked-in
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
