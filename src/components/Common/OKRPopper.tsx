import React, { Fragment, useState } from 'react';
import { Popper, Grow, Paper, ClickAwayListener } from '@material-ui/core';

interface OKRPopperProps {
	popperClassName?: string;
	handlePopperClose?: (event: any) => void;
	children?: React.ReactNode;
	popperPlacement?: any;
	popperContainer?: any;
}

export const OKRPopper: React.FC<OKRPopperProps> = (props) => {
	const { popperClassName, handlePopperClose, children, popperPlacement, popperContainer } = props;
	const [openPopper, setOpenPopper] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleClose = (event: any) => {
		setOpenPopper(false);
		setAnchorEl(null);
		handlePopperClose && handlePopperClose(event);
	};

	return (
		<Fragment>
			<Popper
				className={popperClassName || ''}
				open={openPopper || false}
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
