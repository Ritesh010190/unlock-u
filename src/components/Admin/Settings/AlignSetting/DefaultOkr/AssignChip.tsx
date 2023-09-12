import React, { Fragment, useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	FormLabel,
	List,
	ListItem,
	Popper,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, TeamUserIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';

export const AssignChip: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [anchorTeamEl, setAnchorTeamEl] = useState<HTMLElement | null>(null);
	const [openPopper, setOpenPopper] = useState<boolean>(false);
	const handleTeamOpen = (event: any, employeeId: any) => {
		setAnchorTeamEl(event.currentTarget);
		setOpenPopper(true);
	};
	const handleClose = () => {
		setAnchorTeamEl(null);
	};
	const handleTeamClose = () => {
		setOpenPopper(false);
		setAnchorTeamEl(null);
		//setCurrentUser(0);
	};
	return (
		<Box className='default-assign'>
			<FormLabel id='set-a-duration' component='legend' className='custom-form-label'>
				<TeamUserIcon />
				{t('assignRole')}
			</FormLabel>
			<Box className='default-assign-role'>
				{/* no assign role start*/}
				<Box className='no-assign-role'>
					<Box className='chip-placeholder'></Box>
					<OKRButton
						id='add-member'
						className='add-btn2'
						icon={<AddIconSvg />}
						//handleClick={handleAddUserClick}
					/>
				</Box>
				{/* no assign role end*/}

				{/* assign role chip start*/}
				<Box className='list-assign-role'>
					{/*chip start*/}
					<Box
						className='list-item'
						aria-owns={openPopper ? 'mouse-over-popover' : undefined}
						aria-haspopup='true'
						onMouseOver={(e: any) => handleTeamOpen(e, '3')}
						onMouseLeave={handleTeamClose}
					>
						<Chip
							avatar={<Avatar className='avatar-default'>SG</Avatar>}
							label={
								<>
									<Tooltip title={'Darrell Steward'} arrow>
										<span>{'Darrell Steward'}</span>
									</Tooltip>
								</>
							}
							className='default-chip-avatar'
						/>
						<Popper
							//key={user?.employeeCode}
							open={openPopper}
							anchorEl={anchorTeamEl}
							transition
							className={`popper-wrap default-okr-popper`}
							placement='bottom-start'
							//container={anchorTeamEl}
						>
							<ClickAwayListener onClickAway={handleClose}>
								<List className='team-chip-hover popper-inner' component='div' disablePadding>
									<ListItem component='div'>
										<Box className='user-info '>
											<Box className='user-img'>
												<Avatar className='avatar-default' key={`user-icon-`}>
													SG
												</Avatar>
											</Box>
											<Box className='user-info-details'>
												<Typography variant='h4'>{'User Name'}</Typography>
											</Box>
										</Box>
									</ListItem>
									<ListItem component='div'>
										<Box className='user-info '>
											<Box className='user-img'>
												<Avatar className='avatar-default' key={`user-icon-`}>
													SG
												</Avatar>
											</Box>
											<Box className='user-info-details'>
												<Typography variant='h4'>{'User Name'}</Typography>
											</Box>
										</Box>
									</ListItem>
									<ListItem component='div'>
										<Box className='user-info '>
											<Box className='user-img'>
												<Avatar className='avatar-default' key={`user-icon-`}>
													SG
												</Avatar>
											</Box>
											<Box className='user-info-details'>
												<Typography variant='h4'>{'User Name'}</Typography>
											</Box>
										</Box>
									</ListItem>
								</List>
							</ClickAwayListener>
						</Popper>
					</Box>
					{/*chip end*/}
					{/*chip start*/}
					<Box
						className='list-item'
						aria-owns={openPopper ? 'mouse-over-popover' : undefined}
						aria-haspopup='true'
						onMouseOver={(e: any) => handleTeamOpen(e, '3')}
						onMouseLeave={handleTeamClose}
					>
						<Chip
							avatar={<Avatar className='avatar-default'>SG</Avatar>}
							label={
								<>
									<Tooltip title={'Darrell Steward'} arrow>
										<span>{'Darrell Steward'}</span>
									</Tooltip>
								</>
							}
							className='default-chip-avatar'
						/>
					</Box>
					{/*chip end*/}
					{/*count start*/}
					<Box
						className='list-item'
						aria-owns={openPopper ? 'mouse-over-popover' : undefined}
						aria-haspopup='true'
						onMouseOver={(e: any) => handleTeamOpen(e, '3')}
						onMouseLeave={handleTeamClose}
					>
						<OKRButton className='btn-count' text={'+5'} />
					</Box>
					{/*count end*/}
					<OKRButton
						id='add-member'
						className='add-btn2'
						icon={<AddIconSvg />}
						//handleClick={handleAddUserClick}
					/>
				</Box>
				{/* assign role chip end*/}
			</Box>
		</Box>
	);
};
