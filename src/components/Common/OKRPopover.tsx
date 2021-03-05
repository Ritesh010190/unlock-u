import React from 'react';
import Popover from '@material-ui/core/Popover';
import { Box, makeStyles, createStyles } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { AddIconSvg } from '../../config/svg/CommonSvg';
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
	children?: React.ReactNode;
	useCustomStyle?: Boolean;
	popperAnchorOrigin?: any;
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
		children,
		useCustomStyle,
		popperAnchorOrigin,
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
			anchorOrigin={
				popperAnchorOrigin
					? popperAnchorOrigin
					: {
							vertical: 'top',
							horizontal: 'left',
					  }
			}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'left',
			}}
			classes={{ root: useCustomStyle ? classes.root : '' }}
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
