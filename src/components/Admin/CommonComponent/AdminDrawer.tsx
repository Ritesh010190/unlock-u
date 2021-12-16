import React from 'react';
import { Drawer, Button, Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { DrawerTransitionSetting } from '../../../config/utils';
import { useTranslation } from 'react-i18next';
import LinearLoader from '../../Common/Loader';

interface TransitionDurationProps {
	enter?: number;
	exit?: number;
}
interface AdminDrawerProps {
	drawerClassName?: string;
	open?: boolean;
	transitionDuration?: TransitionDurationProps;
	headerTitle?: String;
	children?: React.ReactNode;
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

export const AdminDrawer: React.FC<AdminDrawerProps> = (props) => {
	const {
		drawerClassName,
		open,
		headerTitle,
		children,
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
	const { t } = useTranslation();

	return (
		<Drawer
			className={drawerClassName || 'main-drawer-panel'}
			onClose={handleDrawerClose}
			anchor='right'
			open={open || false}
			transitionDuration={DrawerTransitionSetting}
		>
			<Box className='drawer-area'>
				{headerTitle && (
					<Box className='drawer-head'>
						<Box className='drawer-head-left'>
							<Typography variant='h3'>{headerTitle}</Typography>
						</Box>
						<Box className='drawer-head-right'>
							<OKRButton className={'button-close'} text={'Close'} handleClick={handleDrawerClose} />
						</Box>
					</Box>
				)}
				{loader && <LinearLoader />}
				<Box className='drawer-content'>
					{/* Need to render children */}
					{children}
				</Box>
				<Box className='drawer-footer-actions' display='flex' justifyContent='space-between'>
					<Box>
						<OKRButton
							icon={cancelBtnIcon}
							disabled={isCancelButtonDisabled || false}
							className={cancelBtnClass || 'button-blue-text'}
							text={cancelBtnText || 'Cancel'}
							handleClick={handleCancelClick}
						/>
					</Box>
					<Box>
						<OKRButton
							disabled={isSaveButtonDisabled || false}
							className='button-blue-filled'
							text={saveButtonText || 'Save'}
							handleClick={handleSaveClick}
						/>
					</Box>
				</Box>
			</Box>
		</Drawer>
	);
};
