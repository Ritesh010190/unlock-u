import React from 'react';
import { Drawer, IconButton, Typography } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';

export const ObjectiveDrawer = (props) => {
	const { handleDrawerClose } = props;
	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div className='drawer-head'>
				<Typography variant='h4'>{'Create Objective	'}</Typography>
			</div>
		</Drawer>
	);
};
