import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, ClickAwayListener, MenuList, MenuItem, Popper, Grow, IconButton, Paper, Typography } from '@material-ui/core';
import { ProfileIcon, LogOutIcon } from '../../config/svg/ProfileSvg';
import { getLocalStorageItem } from '../../services/StorageService';

export default function MyAccount(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [open, setOpen] = useState(false);
	const anchorRef = useRef(null);
	const handleToggle = () => {
		setOpen((prev) => !prev);
	};

	const handleClose = (event) => {
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpen(false);
	};

	const logoutUser = () => {
		props.logoutAction();
		localStorage.clear();
		window.location.reload();
	};

	return (
		<div className='user-tab'>
			<IconButton
				className='profile-btn'
				type='button'
				ref={anchorRef}
				aria-controls={open ? 'menu-list-grow' : undefined}
				onClick={handleToggle}
			>
				{userDetail && userDetail.imagePath.trim() ? (
					<Avatar src={userDetail.imagePath} />
				) : (
						<Avatar>
							{userDetail &&
								`${userDetail.firstName ? userDetail.firstName.charAt(0) : ''}${
								userDetail.lastName ? userDetail.lastName.charAt(0) : ''
								}`}
						</Avatar>
					)}
			</IconButton>
			<Popper className='my-account' open={open} anchorEl={anchorRef.current} transition>
				{({ TransitionProps, placement }) => (
					<Grow
						{...TransitionProps}
						style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
					>
						<Paper className=''>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList id='menu-list-grow'>
									<MenuItem className='profile-btn' onClick={handleClose}>
										<Link to={'#'}>
											<ProfileIcon />
											<Typography variant="subtitle1">Profile</Typography>
										</Link>
									</MenuItem>
									<MenuItem className='logout-btn' onClick={logoutUser}>
										<LogOutIcon />
										<Typography variant="subtitle1">Logout</Typography>
									</MenuItem>
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</div >
	);
}
