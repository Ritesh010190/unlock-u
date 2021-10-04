import React, { useEffect } from 'react';
import { ClickAwayListener, Popper, Typography } from '@material-ui/core';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';

export const CallOutTooltip: React.FC<any> = (props) => {
	const handleClose = () => {
		props.setAnchorEl(null);
	};
	useEffect(() => {
		if (props.open) {
			setTimeout(() => {
				//	props.setAnchorEl(null);
				//props.setOpen(false);
			}, 5000);
		}
	});
	return (
		<Popper className='callout-tooltip' open={props.open} anchorEl={props.anchorEl} placement='bottom-start'>
			<ClickAwayListener onClickAway={handleClose}>
				<>
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
					<Typography variant='body1'>
						Show some love. Linking to organization and team goals will boost morale of the organization and teams to do
						the best.
					</Typography>
				</>
			</ClickAwayListener>
		</Popper>
	);
};
