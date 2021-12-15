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
	Tooltip,
	Typography,
} from '@material-ui/core';

export const AssignedUserListPopover: React.FC<any> = (props) => {
	const { assignedUserDetails, open, anchorEl, setOpen, setAnchorEl, poperContainer } = props;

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
						<Typography variant='h4'>Assigned Users</Typography>
					</Box>
					<MenuList className='assignedUser-details-list'>
						<MenuItem>
							<Box className='assignedUser-details-left'>
								<ListItemAvatar>
									<Avatar className='avatar-default'>Evan Colon</Avatar>
								</ListItemAvatar>
								<Box className='assignedUser-info'>
									<ListItemText
										className='contributor-name'
										primary={<Typography variant='h4'>Evan Colon</Typography>}
										secondary={
											<Typography variant='body2' className='secondary-text'>
												Distribution Sales Representative
											</Typography>
										}
									/>
								</Box>
							</Box>
							<Box className='assignedUser-details-right'>
								<Chip className='chip' label={'Admin'} />
							</Box>
						</MenuItem>
						<MenuItem>
							<Box className='assignedUser-details-left'>
								<ListItemAvatar>
									<Avatar className='avatar-default'>Evan Colon</Avatar>
								</ListItemAvatar>
								<Box className='assignedUser-info'>
									<ListItemText
										className='contributor-name'
										primary={<Typography variant='h4'>Evan Colon</Typography>}
										secondary={
											<Typography variant='body2' className='secondary-text'>
												Distribution Sales Representative
											</Typography>
										}
									/>
								</Box>
							</Box>
							<Box className='assignedUser-details-right'>
								<Chip className='chip' label={'Admin'} />
							</Box>
						</MenuItem>
					</MenuList>
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};
