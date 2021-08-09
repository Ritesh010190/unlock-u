import React, { Fragment } from 'react';
import { Drawer, Button, Box, Typography } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import LinearLoader from './Loader';
import { DrawerTransitionSetting } from '../../config/utils';

interface TransitionDurationProps {
	enter?: number;
	exit?: number;
}
interface OKRDrawerProps {
	drawerClassName?: string;
	open?: boolean;
	transitionDuration?: TransitionDurationProps;
	headerTitle?: String;
	children?: React.ReactNode;
	moreButton?: React.ReactNode;
	hideDefaultButton?: Boolean;
	handleDrawerClose?: (event: any) => void;
	handleSaveClick?: (event: any) => void;
	handleCancelClick?: (event: any) => void;
	isSaveButtonDisabled?: boolean;
	loader?: boolean;
	cancelBtnText?: String;
	saveButtonText?: String;
	cancelBtnClass?: string;
	cancelBtnIcon?: React.ReactNode;
	isCancelButtonDisabled?: boolean;
}

export const OKRDrawer: React.FC<OKRDrawerProps> = (props) => {
	const {
		drawerClassName,
		open,
		transitionDuration,
		headerTitle,
		children,
		moreButton,
		hideDefaultButton = false,
		handleDrawerClose,
		handleSaveClick,
		handleCancelClick,
		isSaveButtonDisabled,
		loader,
		cancelBtnText,
		saveButtonText,
		cancelBtnClass,
		cancelBtnIcon,
		isCancelButtonDisabled,
	} = props;

	return (
		<Drawer
			className={drawerClassName || 'okr-right-panel'}
			onClose={handleDrawerClose}
			anchor='right'
			open={open || false}
			transitionDuration={DrawerTransitionSetting}
		>
			<Button className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</Button>
			<Box className='drawer-area'>
				<Box className='drawer-head'>
					<Typography variant='h3'>{headerTitle || ''}</Typography>
				</Box>
				{loader && <LinearLoader />}
				<Box className='drawer-content'>
					{/* Need to render children */}
					{children}
					<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
						{/* Two button will be default */}
						{!Boolean(hideDefaultButton) ? (
							<Fragment>
								<OKRButton
									icon={cancelBtnIcon}
									disabled={isCancelButtonDisabled || false}
									className={cancelBtnClass || 'button-blue-text'}
									text={cancelBtnText || 'Cancel'}
									handleClick={handleCancelClick}
								/>
								<OKRButton
									disabled={isSaveButtonDisabled || false}
									className='button-blue-filled'
									text={saveButtonText || 'Submit'}
									handleClick={handleSaveClick}
								/>
							</Fragment>
						) : (
							<></>
						)}
						{/* Add more button */}
						{moreButton}
					</Box>
				</Box>
			</Box>
		</Drawer>
	);
};
