import React, { Fragment, useEffect, useState } from 'react';
import { AppBar, Toolbar, IconButton, Drawer } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { Logo } from '../../config/svg/GlobalSvg';
import { MenuIcon } from '../../config/svg/HeaderActionSvg';
import { LeftArrow } from '../../config/svg/ArrowSvg';
import DrawerList from './DrawerList';
import PrimarySearch from './PrimarySearch';
import AdminNavigation from './AdminNavigation';
import MainNavigation from './MainNavigation';
import MyAccount from './MyAccount';
import Notification from './Notification';
import AdminNotification from './AdminNotification';
import TenureNavigation from './TenureNavigation';
import LinearLoader from '../Common/Loader';
import '../../styles/header.scss';
import { getLocalStorageItem } from '../../services/StorageService';
import { HOME, ORGANIZATIONS, LOGIN_INITIATOR_URL } from '../../config/app-url';
import { useSnackbar } from 'notistack';

export default function Header(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { loaderStatus, listOkrResult, giveFeedbackStatus, askFeedbackStatus, feedbackOneOnOneStatus, resetFeedback } = props;
	const history = useHistory();
	const [profileOpen, setProfileOpen] = useState(false);
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [open, setOpen] = useState(false);

	if (!userDetail) {
		localStorage.clear();
		window.location = LOGIN_INITIATOR_URL;
	}

	const handleToggle = (flag) => {
		if (flag === 1) {
			setOpen((prevOpen) => !prevOpen);
		} else {
			setOpen(false);
		}
	};
	const handleDrawerClose = () => {
		setOpen(false);
	};

	const navigateToHomePage = () => {
		props.resetOkr();
		if (getLocalStorageItem('LoginAs') === 'user') {
			history.push(HOME);
			props.updateRoute(HOME);
		} else {
			history.push(ORGANIZATIONS);
			props.updateRoute(ORGANIZATIONS);
		}
	};


	useEffect(() => {
		if (giveFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has been given successfully', {
				variant: 'success',
			});
		} else if (giveFeedbackStatus === 'error') {
			enqueueSnackbar('Error while giving feedback', { variant: 'error' });
		}

		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		if (askFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has been requested successfully', {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (askFeedbackStatus === 'error') {
			enqueueSnackbar('Error while requesting feedback', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}

		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		if (feedbackOneOnOneStatus === 'success') {
			enqueueSnackbar('Request 1:1 has been raised successfully', {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (feedbackOneOnOneStatus === 'error') {
			enqueueSnackbar('Error while raising Request 1:1', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}

		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
	}, [feedbackOneOnOneStatus]);

	return (
		<Fragment>
			{userDetail && (
				<Fragment>
					<AppBar className='app-header' position='fixed'>
						<Toolbar>
							<div className='header-left'>
								<IconButton
									color='inherit'
									aria-label='open drawer'
									onClick={() => handleToggle(1)}
									edge='start'
									className='drawer-open'
								>
									{open ? <LeftArrow /> : <MenuIcon />}
								</IconButton>
								<div className='app-logo'>
									<IconButton color='inherit' onClick={() => navigateToHomePage()}>
										<Logo />
									</IconButton>
								</div>
								{getLocalStorageItem('LoginAs') === 'user' && <PrimarySearch {...props} />}
							</div>
							<nav className='main-nav' aria-label='Main'>
								{getLocalStorageItem('LoginAs') === 'admin' ? (
									<AdminNavigation {...props} />
								) : (
									<MainNavigation {...props} />
								)}
							</nav>
							<div className='header-right'>
								<TenureNavigation {...props} handleToggle={handleToggle} />
								{getLocalStorageItem('LoginAs') === 'admin' ? (
									<AdminNotification {...props} />
								) : (
									<Notification {...props} />
								)}
								
								<MyAccount
									{...props}
									profileOpen={profileOpen}
									setProfileOpen={setProfileOpen}
									switchUser={props.switchUser}
									loginAs={props.loginAs}
								/>
							</div>
						</Toolbar>
						{loaderStatus && <LinearLoader data={listOkrResult && listOkrResult.length > 0 ? true : false} />}
					</AppBar>
					<Drawer
						className='drawer-nav'
						anchor='left'
						open={open}
						onEscapeKeyDown={handleDrawerClose}
						onBackdropClick={handleDrawerClose}
					>
						<DrawerList {...props} handleToggle={handleToggle} />
					</Drawer>
				</Fragment>
			)}
		</Fragment>
	);
}
