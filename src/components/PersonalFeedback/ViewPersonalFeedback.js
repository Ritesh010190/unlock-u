import React, { Fragment, useState } from 'react';
import { Drawer, IconButton } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';

const ViewPersonalFeedback = (props) => {
	return (
		<Drawer className='okr-drawer' anchor='right' open={props.open}>
			<IconButton className='drawer-close-btn' onClick={() => props.setDrawer(false)}>
				<RightArrowIcon />
			</IconButton>
		</Drawer>
	);
};

export default ViewPersonalFeedback;
