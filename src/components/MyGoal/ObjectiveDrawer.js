import React from 'react';
import { Drawer, IconButton } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';

export const ObjectiveDrawer = (props) => {
	const { handleDrawerClose } = props;
	return (
		<Drawer className='feedback-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div>Coming Soon...</div>
		</Drawer>
	);
};
