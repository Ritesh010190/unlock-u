import React, { useEffect } from 'react';
import { ClickAwayListener, Grow, Popper, Typography } from '@material-ui/core';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';

export const CallOutTooltip: React.FC<any> = (props) => {
	const { open, timer } = props;
	const handleClose = () => {
		props.setAnchorEl(null);
		props.setCallOut({ open: false, text: '' });
	};
	useEffect(() => {
		if (open) {
			setTimeout(() => {
				props.setAnchorEl(null);
				props.setCallOut({ open: false, text: '', timer: 0 });
			}, timer);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [open, timer]);
	return (
		<Popper
			className={`callout-tooltip  ${props.classname ? props.classname : ''}`}
			open={open}
			anchorEl={props.anchorEl}
			placement={props.placement ? props.placement : 'bottom-start'}
		>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<ClickAwayListener onClickAway={handleClose}>
						<>
							<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleClose} />
							<Typography variant='body1'>{props.text}</Typography>
						</>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
};
