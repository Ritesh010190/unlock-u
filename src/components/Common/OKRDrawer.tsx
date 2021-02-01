import React from 'react';
import { Drawer, Button, Box, Typography } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';

interface TransitionDurationProps {
	enter?: number;
	exit?: number;
}
interface OKRDrawerProps {
	open?: boolean;
	transitionDuration?: TransitionDurationProps;
	headerTitle?: String;
	children?: React.ReactChildren;
	moreButton?: React.ReactNode;
	handleDrawerClose?: (event: any) => void;
	handleSaveClick?: (event: any) => void;
	handleCancelClick?: (event: any) => void;
}

export const OKRDrawer: React.FC<OKRDrawerProps> = (props) => {
	const {
		open,
		transitionDuration,
		headerTitle,
		children,
		moreButton,
		handleDrawerClose,
		handleSaveClick,
		handleCancelClick,
	} = props;

	return (
		<Drawer className='okr-drawer' anchor='right' open={open || false} transitionDuration={transitionDuration || {}}>
			<Button className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</Button>
			<Box className='okr-drawer-area'>
				<Box className='drawer-head'>
					<Typography variant='h3'>{headerTitle || ''}</Typography>
				</Box>
				{/* Need to render children */}
				{children}
			</Box>
			<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
				{/* Two button will be default */}
				<OKRButton className='button-blue-filled' text={'Save'} handleClick={handleSaveClick} />
				<OKRButton className='button-blue-text' text={'Cancel'} handleClick={handleCancelClick} />
				{/* Add more button */}
				{moreButton}
			</Box>
		</Drawer>
	);
};
