import React from 'react';
import Popover from '@material-ui/core/Popover';
import { Box } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { AddIconSvg } from '../../config/svg/CommonSvg';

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
	children?: React.ReactNode;
}

export const OKRPopover: React.FC<OKRPopoverProps> = (props) => {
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
		children,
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
			anchorOrigin={{
				vertical: 'top',
				horizontal: 'left',
			}}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'left',
			}}
		>
			<Box className={popperInnerClass || ''}>
				{isButtonVisible ? (
					<OKRButton className={addButtonClassName || ''} icon={<AddIconSvg />} color='primary' />
				) : (
					<></>
				)}
				{children}
			</Box>
		</Popover>
	);
};
