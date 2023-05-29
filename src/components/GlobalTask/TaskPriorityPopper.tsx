import React, { useState } from 'react';
import { Box, ClickAwayListener, Paper, Popper, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { LowPriorityIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';

export const TaskPriorityPopper: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};
	return (
		<>
			<OKRButton
				className='blue-btn low-priority'
				icon={<LowPriorityIcon />}
				title={'Low Priority'}
				handleClick={handleClick}
			/>
			<Popper
				className='task-quick-link-popup priority-popup'
				open={open}
				anchorEl={anchorEl}
				placement='bottom-start'
				modifiers={{
					flip: {
						enabled: false,
					},
				}}
			>
				<Paper>
					<ClickAwayListener onClickAway={handleClose}>
						<Box>Priority</Box>
					</ClickAwayListener>
				</Paper>
			</Popper>
		</>
	);
};
