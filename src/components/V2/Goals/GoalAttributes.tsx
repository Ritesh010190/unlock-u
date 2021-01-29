import React, { useState } from 'react';
import { Box, Button, Drawer } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';

export const GoalAttributes: React.FC<any> = (props) => {
	const { openDrawer, open } = props;
	const { t } = useTranslation();

	return (
		<Drawer className='okr-drawer' anchor='right' open={open}>
			<Button className='drawer-close-btn'>
				<RightArrowIcon />
			</Button>
			<Box className='okr-drawer-area'></Box>
		</Drawer>
	);
};
