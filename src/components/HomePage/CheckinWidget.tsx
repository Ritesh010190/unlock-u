import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';

export const CheckinWidget: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='checkin-widget'>
			<Box className='box-head'>
				<Typography variant='h2'>
					<span>2</span>Days Left
				</Typography>
				<Typography variant='h5' className='font-weight-normal'>
					Fill out your Current Check-in
				</Typography>
			</Box>

			<Box className='box-content'>
				<List disablePadding>
					<ListItem>
						<Typography>
							<span className='week-status checked-in'></span> Checked-in
						</Typography>
						<Typography>Nov 21 - Nov 25</Typography>
					</ListItem>
					<ListItem>
						<Typography>
							<span className='week-status checked-in'></span> Missed
						</Typography>
						<Typography>Nov 28 - Dec 02</Typography>
					</ListItem>
					<ListItem>
						<Typography>
							<span className='week-status checked-in'></span> Missed
						</Typography>
						<Typography>Nov 28 - Dec 02</Typography>
					</ListItem>
					<ListItem>
						<Typography>
							<span className='week-status checked-in'></span> Check-in Pending
						</Typography>
						<Typography>Nov 28 - Dec 02</Typography>
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};
