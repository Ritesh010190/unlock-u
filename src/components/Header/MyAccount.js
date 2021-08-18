import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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
import { LogoutIcon, SwitchToAdmin } from '../../config/svg/ProfileSvg';
import { clearLocalStorage, getLocalStorageItem } from '../../services/StorageService';
import { getUserName, isModulePermission } from '../../config/utils';
import { LOGOUT_INITIATOR_URL } from '../../config/app-url';
import PersonalFeedbackMenu from '../PersonalFeedback';
import { PersonalFeedbackIcon } from '../../config/svg/PersonalFeedbackSvg';
import { ProfileIcon } from '../../config/svg/CommonSvg';
import { useMsal, useIsAuthenticated } from '@azure/msal-react';
import {
	PublicClientApplication,
	AuthenticationResult,
	AccountInfo,
	EndSessionRequest,
	RedirectRequest,
	PopupRequest,
} from '@azure/msal-browser';

export default function MyAccount(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const { profileOpen, setProfileOpen } = props;
	const anchorRef = useRef(null);
	const { t } = useTranslation();
	const [open, setOpen] = useState(false);
	const [feedbackRedirection, setFeedbackRedirection] = useState(false);
	const [showPersonalFeedback, setShowPersonalFeedback] = useState('');

	const handleToggle = () => {
		setOpen((prev) => !prev);
	};

	const handleClose = (event) => {
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpen(false);
	};

	const openPersonalFeedback = () => {
		setFeedbackRedirection(true);
		setShowPersonalFeedback('view');
	};

	const { instance } = useMsal();
	const logoutUser = () => {
		// const accounts = JSON.parse(getLocalStorageItem('msalAccounts'));
		// if (accounts) {
		// 	instance.logoutRedirect({
		// 		account: accounts,
		// 		postLogoutRedirectUri: LOGOUT_INITIATOR_URL,
		// 	});
		// } else {
		// 	instance.logoutRedirect({
		// 		postLogoutRedirectUri: LOGOUT_INITIATOR_URL,
		// 	});
		// }
		props.logoutAction();
		clearLocalStorage();
		sessionStorage.clear();
		//window.location.href = process.env.REACT_APP_AZURE_LOGOUTURI;
		window.location.href =
			'https://login.microsoftonline.com/common/oauth2/logout?post_logout_redirect_uri=' +
			window.location.origin +
			'/logout';
	};

	const resetPFData = () => {
		setFeedbackRedirection(false);
		setShowPersonalFeedback('');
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
									{isModulePermission(6, 'Profile', 'Edit Profile') && (
										<MenuItem className='profile-btn' onClick={handleClose}>
											<MaterialLink underline='none' to={'#'} onClick={() => setProfileOpen(true)}>
												<ProfileIcon />
												<Typography>{t('profile')}</Typography>
											</MaterialLink>
										</MenuItem>
									)}
									{userDetail &&
										userDetail.loggedInAs &&
										userDetail.loggedInAs === 'Admin' &&
										(getLocalStorageItem('LoginAs') === 'admin' ? (
											<MenuItem className='user-btn' onClick={handleClose}>
												<Link to={'#'} onClick={(e) => props.switchUser(e, 'user')}>
													<SwitchToAdmin />
													<Typography>{t('switchUser')}</Typography>
												</Link>
											</MenuItem>
										) : (
											<MenuItem className='admin-btn' onClick={handleClose}>
												<Link to={'#'} onClick={(e) => props.switchUser(e, 'admin')}>
													<SwitchToAdmin />
													<Typography>{t('switchAdmin')}</Typography>
												</Link>
											</MenuItem>
										))}
									{getLocalStorageItem('LoginAs') === 'user' && (
										<MenuItem className='logout-btn pfeedback-btn' onClick={openPersonalFeedback}>
											<PersonalFeedbackIcon />
											<Typography>{t('myPF')}</Typography>
										</MenuItem>
									)}
									<MenuItem className='logout-btn' onClick={logoutUser}>
										<LogoutIcon />
										<Typography>{t('logout')}</Typography>
									</MenuItem>
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
			{feedbackRedirection && Boolean(showPersonalFeedback) && (
				<PersonalFeedbackMenu
					{...props}
					loggedInUser={true}
					feedbackRedirection={feedbackRedirection}
					showPersonalFeedback={showPersonalFeedback}
					userDetail={userDetail}
					resetPFData={resetPFData}
					setFeedbackData={() => {}}
				/>
			)}
			{profileOpen && <Profile {...props} setProfileOpen={setProfileOpen} open={profileOpen} />}
		</div>
	);
}
