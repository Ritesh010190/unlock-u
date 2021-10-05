import React, { Fragment, useState } from 'react';
import { Popper, Grow, Paper, ClickAwayListener } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { KebabIcon } from '../../config/svg/CommonSvg';

interface OKRPopperProps {
	popperClassName?: string;
	handlePopperClose?: (event: any) => void;
	children?: React.ReactNode;
	popperPlacement?: any;
	popperContainer?: any;
}

export const OKRPopper: React.FC<OKRPopperProps> = (props) => {
	const { popperClassName, handlePopperClose, children, popperPlacement, popperContainer } = props;
	const [open, setOpen] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleClose = (event: any) => {
		setOpen(false);
		setAnchorEl(null);
		handlePopperClose && handlePopperClose(event);
	};
	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpen(anchorEl ? false : true);
	};

	return (
		<Fragment>
			<OKRButton className='kebab-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper
				className={popperClassName || ''}
				open={open || false}
				anchorEl={anchorEl}
				transition
				placement={popperPlacement || 'bottom-end'}
				container={popperContainer === true ? anchorEl : document.body}
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>{children}</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
