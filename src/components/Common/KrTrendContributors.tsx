import React, { useState } from 'react';
import { Avatar, Box, ClickAwayListener, List, ListItem, Popper, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { HappyEmoji, NuetralEmoji, SadEmoji, NotSetEmoji } from '../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';
import { OKRButton } from './OKRButton';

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
				className='trend-contributors-group'
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup='true'
				onMouseOver={handleOpen}
				onMouseLeave={handleClose}
			>
				<Avatar className={'contributors-owner'} key={'owner-user-icon'} alt={'owner-user-icon'} src={''}>
					OA
				</Avatar>
				{/* /${assignedUserDetails.length - (max - 1) > 9 ? 'not-two-digit' : ''} */}
				{/* removeBlue */}
				<AvatarGroup max={3} className={`contributors-group-list`}>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						SG
					</Avatar>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						NV
					</Avatar>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						GP
					</Avatar>
					<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
						RS
					</Avatar>
				</AvatarGroup>
				<Popper
					open={open}
					anchorEl={anchorEl}
					transition
					container={anchorEl}
					className={'trend-contributors-popper'}
					placement='bottom-start'
				>
					<ClickAwayListener onClickAway={handleClose}>
						<List disablePadding>
							<ListItem>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
											GP
										</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Tooltip arrow title={'Smrita Gupta'}>
											<Typography variant='h5'>Smrita Gupta</Typography>
										</Tooltip>
									</Box>
								</Box>
								<Box className='col'>
									<Typography variant='h5'>67%</Typography>
									<OKRButton id={'confidence-lavel'} icon={<HappyEmoji />} />
								</Box>
							</ListItem>
							<ListItem>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar className={''} key={'user-icon'} alt={'user-icon'} src={''}>
											GP
										</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Tooltip arrow title={'Smrita Gupta'}>
											<Typography variant='h5'>Smrita Gupta</Typography>
										</Tooltip>
									</Box>
								</Box>
								<Box className='col'>
									<Typography variant='h5'>67%</Typography>
									<OKRButton id={'confidence-lavel'} icon={<NuetralEmoji />} />
								</Box>
							</ListItem>
						</List>
					</ClickAwayListener>
				</Popper>
			</Box>
		</Box>
	);
};
