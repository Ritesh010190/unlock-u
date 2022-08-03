import React, { useState } from 'react';
import { Avatar, Box, ClickAwayListener, Popper, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { HappyEmoji, NuetralEmoji, SadEmoji, NotSetEmoji, AlertInfoIcon } from '../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';

export const KrTrendContributors: React.FC<any> = (props) => {
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	return (
		<Box className='trend-contributors'>
			<Box
				display='flex'
				className='trend-contributors-list'
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup='true'
				onMouseOver={handleOpen}
				onMouseLeave={handleClose}
			>
				<AvatarGroup max={4} className={'contributors-group'}>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						text
					</Avatar>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						text
					</Avatar>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						text
					</Avatar>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						text
					</Avatar>
				</AvatarGroup>
				<Popper
					open={open }
					anchorEl={anchorEl}
					transition
					container={anchorEl}
					className={`confidence-list-popper `}
					placement='top-start'
				>
					<ClickAwayListener onClickAway={handleClose}>list</ClickAwayListener>
				</Popper>
			</Box>
		</Box>
	);
};
