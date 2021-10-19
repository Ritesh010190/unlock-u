import React, { Fragment, useRef, useState } from 'react';
import { Drawer, Button, Box, Typography, Grid, Switch } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import LinearLoader from './Loader';
import { DrawerTransitionSetting, getReadTimer } from '../../config/utils';
import { CallOutTooltip } from '../OkrAction/CallOutTooltip';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem } from '../../services/StorageService';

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
	showToggle?: boolean;
	toggleText?: any;
	toggleClicked?: (event: any) => void;
	toggleValue?: any;
	showBackButton?: boolean;
	backButton?: any;
	headerPostFix?: any;
	hideCloseIcon?: boolean;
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
		showToggle,
		toggleText,
		toggleClicked,
		toggleValue,
		showBackButton,
		backButton,
		headerPostFix,
		hideCloseIcon,
	} = props;
	const { t } = useTranslation();
	//callout popup
	const [callOut, setCallOut] = useState({ open: false, text: '', timer: 0, placement: '', classname: '' });
	const saveButtonRef: any = useRef();
	const [anchorElCallout, setAnchorElCallout] = useState(null);
	const callOutSaveButton = () => {
		//Callout for Save Button
		if (props.headerTitle === 'Objective Attributes' && getLocalStorageItem('showCallouts')) {
			setAnchorElCallout(saveButtonRef.current);
			setCallOut({
				open: true,
				timer: 5000,
				text: `${t('submitGuidedText')}`,
				placement: 'top-start',
				classname: 'submitGuidedText',
			});
		}
	};

	return (
		<Drawer
			className={drawerClassName || 'okr-right-panel'}
			onClose={handleDrawerClose}
			anchor='right'
			open={open || false}
			transitionDuration={DrawerTransitionSetting}
		>
			{!hideCloseIcon && (
				<Button className='drawer-close-btn' onClick={handleDrawerClose}>
					<RightArrowIcon />
				</Button>
			)}
			<Box className='drawer-area'>
				<Box className='drawer-head'>
					<Box className='drawer-title'>
						<Typography variant='h3'>
							{headerTitle || ''}
							{headerPostFix && (
								<span>
									({headerPostFix.icon}
									{headerPostFix.value})
								</span>
							)}
						</Typography>
					</Box>

					{showToggle && (
						<Typography className='coach-toggle'>
							<Grid component='label' container alignItems='center' spacing={1}>
								<Grid item>{toggleText.mainLabel}:</Grid>
								<Grid item>
									<Switch
										name='checkedToggle'
										checked={toggleValue}
										onChange={(event) => {
											toggleClicked && toggleClicked(event);
										}}
									/>
								</Grid>
								<Grid item>{toggleText.label}</Grid>
							</Grid>
						</Typography>
					)}
				</Box>
				{loader && <LinearLoader />}
				<Box className='drawer-content'>
					{/* Need to render children */}
					{children}
					<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
						{Boolean(showBackButton) && backButton}
						{/* Two button will be default */}
						{!Boolean(hideDefaultButton) ? (
							<Typography component='div' ref={saveButtonRef}>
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
									text={saveButtonText || 'Save'}
									handleClick={handleSaveClick}
									handleOver={callOutSaveButton}
									//handleLeave={callOutClose}
								/>
							</Typography>
						) : (
							<></>
						)}
						{/* Add more button */}
						{moreButton}
					</Box>
				</Box>
			</Box>
			<CallOutTooltip
				open={callOut.open}
				anchorEl={anchorElCallout}
				setAnchorEl={setAnchorElCallout}
				setCallOut={setCallOut}
				text={callOut.text}
				timer={callOut.timer}
				placement={callOut.placement}
				classname={callOut.classname}
			/>
		</Drawer>
	);
};
