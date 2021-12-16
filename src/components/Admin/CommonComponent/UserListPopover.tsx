import React from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Popper,
	Typography,
} from '@material-ui/core';
import { getUserName } from '../../../config/utils';

export const AssignedUserListPopover: React.FC<any> = (props) => {
	const { open, anchorEl, setOpen, setAnchorEl, poperContainer, t, assignedUserDetails } = props;
	console.log(assignedUserDetails);
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};

	return (
		<Popper
			className={'assigned-user-popover'}
			open={open}
			anchorEl={anchorEl}
			transition
			placement={'bottom-start'}
			container={poperContainer === true ? anchorEl : document.body}
		>
			<ClickAwayListener onClickAway={handleClose}>
				<Box className='assignedUser-details-inner'>
					<Box className='assignedUser-details-head'>
						<Typography variant='h4'>{t('assignedUsers')}</Typography>
					</Box>
					<MenuList className='assignedUser-details-list'>
						{assignedUserDetails &&
							assignedUserDetails.length > 0 &&
							assignedUserDetails.map((item: any, index: number) => (
								<MenuItem key={index}>
									<Box className='assignedUser-details-left'>
										<ListItemAvatar>
											<Avatar
												className='avatar-default'
												key={`user-icon-${item.employeeId}`}
												src={item.imagePath || ''}
											>
												{getUserName({
													firstName: item.firstName || '',
													lastName: item.lastName || '',
													fullName: item.label || '',
												})}
											</Avatar>
										</ListItemAvatar>
										<Box className='assignedUser-info'>
											<ListItemText
												className='contributor-name'
												primary={<Typography variant='h4'>{item.label}</Typography>}
												secondary={
													<Typography variant='subtitle2' className='secondary-text'>
														{item.designation}
													</Typography>
												}
											/>
										</Box>
									</Box>
									{/* <Box className='assignedUser-details-right'>
										<Chip className='chip' label={'Admin'} />
									</Box> */}
								</MenuItem>
							))}
					</MenuList>
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};
