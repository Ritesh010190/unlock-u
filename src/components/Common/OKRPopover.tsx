import React from 'react';
import Popover from '@material-ui/core/Popover';
import { Box, makeStyles, createStyles } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { CancelIcon } from '../../config/svg/Action';
const useStyles = makeStyles(() =>
	createStyles({
		root: {
			'&& .MuiPopover-paper': { height: 296 },
		},
	})
);

interface OKRPopoverProps {
	popperClassName?: string;
	popperInnerClass?: string;
	addButtonClassName?: string;
	anchorEl?: any;
	open?: boolean;
	setOpen?: any;
	setAnchorEl?: any;
	handlePopperClose?: (event: any) => void;
	isButtonVisible?: Boolean;
	isCancelButton?:Boolean;
	children?: React.ReactNode;
	useCustomStyle?: Boolean;
	popperAnchorOrigin?: any;
	popperTransformOrigin?: any;
}

export const OKRPopover: React.FC<OKRPopoverProps> = (props) => {
	const classes = useStyles();
	const {
		popperClassName,
		addButtonClassName,
		popperInnerClass,
		anchorEl,
		open,
		setOpen,
		setAnchorEl,
		handlePopperClose,
		isButtonVisible,
		isCancelButton,
		children,
		useCustomStyle,
		popperAnchorOrigin,
		popperTransformOrigin,
	} = props;

	const handleClose = (event: any) => {
		setOpen(false);
		setAnchorEl(null);
		handlePopperClose && handlePopperClose(event);
	};

	return (
		<Popover
			open={open || false}
			anchorEl={anchorEl}
			onClose={handleClose}
			className={popperClassName || ''}
			anchorOrigin={popperAnchorOrigin || { vertical: 'top', horizontal: 'left' }}
			transformOrigin={popperTransformOrigin || { vertical: 'top', horizontal: 'left' }}
			classes={{ root: useCustomStyle ? classes.root : '' }}
		>
			<Box className={popperInnerClass || ''}>
				{isButtonVisible ? (
					<OKRButton className={addButtonClassName || ''} icon={<AddIconSvg />} color='primary' />
				) : (
					<></>
				)}
				{isCancelButton ? (
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				): (
					<></>
				)}
				{children}
			</Box>
		</Popover>
	);
};
