import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
	Avatar,
	ClickAwayListener,
	MenuList,
	MenuItem,
	Popper,
	Grow,
	IconButton,
	Paper,
	Typography,
	Link as MaterialLink,
} from '@material-ui/core';
import Profile from '../Profile';
// import { SwitchToAdmin } from '../../config/svg/ProfileSvg';
import { ProfileIcon, LogoutIcon, SwitchToAdmin } from '../../config/svgnew/ProfileSvg';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { getUserName, isPermission } from '../../config/utils';

export default function MyAccount(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [open, setOpen] = useState(false);
	const { profileOpen, setProfileOpen } = props;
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
				{userDetail && userDetail.imagePath && userDetail.imagePath.trim() !== '' ? (
					<Avatar src={userDetail.imagePath} />
				) : userDetail && userDetail.firstName ? (
					<Avatar>{getUserName(userDetail)}</Avatar>
				) : (
					<Avatar></Avatar>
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
									{isPermission(3, 'People') && (
										<MenuItem className='profile-btn' onClick={handleClose}>
											<MaterialLink underline='none' to={'#'} onClick={() => setProfileOpen(true)}>
												<ProfileIcon />
												<Typography>Profile</Typography>
											</MaterialLink>
										</MenuItem>
									)}
									{userDetail.loggedInAs &&
										userDetail.loggedInAs === 'Admin' &&
										(getLocalStorageItem('LoginAs') === 'admin' ? (
											<MenuItem className='user-btn' onClick={handleClose}>
												<Link to={'#'} onClick={(e) => props.switchUser(e, 'user')}>
													<SwitchToAdmin />
													<Typography>Switch to User</Typography>
												</Link>
											</MenuItem>
										) : (
											<MenuItem className='admin-btn' onClick={handleClose}>
												<Link to={'#'} onClick={(e) => props.switchUser(e, 'admin')}>
													<SwitchToAdmin />
													<Typography>Switch to Admin</Typography>
												</Link>
											</MenuItem>
										))}
									<MenuItem className='logout-btn' onClick={logoutUser}>
										<LogoutIcon />
										<Typography>Logout</Typography>
									</MenuItem>
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
			
			{profileOpen && <Profile {...props} setProfileOpen={setProfileOpen} open={profileOpen} />}
		</div>
	);
}
