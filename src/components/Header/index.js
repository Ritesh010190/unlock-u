import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import { useSnackbar } from 'notistack';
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
import { AppBar, Toolbar, IconButton, Drawer } from '@material-ui/core';
import { loginRequest, msalConfig } from '../../config/azureAuthConfig';
import { PublicClientApplication } from '@azure/msal-browser';
import { LOGOUT_INITIATOR_URL } from '../../config/app-url';
import { showHideSnackbar } from './../../action/common';
import store from './../../store/configureStore';
import {
	clearLocalStorage,
	getLocalStorageItem,
	setLocalStorageItem,
	removeLocalStorageItem,
} from '../../services/StorageService';
import { HOME, ORGANIZATIONS, LOGIN_INITIATOR_URL } from '../../config/app-url';
import '../../styles/header.scss';
import { ClientLogo } from '../Common/ClientLogo';

export default function Header(props) {
	const msalInstance = new PublicClientApplication(msalConfig);
	const { enqueueSnackbar } = useSnackbar();
	const {
		loaderStatus,
		listOkrResult,
		giveFeedbackStatus,
		askFeedbackStatus,
		resetFeedback,
		showGuidedTour,
		guidedTour,
	} = props;
	const history = useHistory();
	const [profileOpen, setProfileOpen] = useState(false);
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [open, setOpen] = useState(false);
	const { t } = useTranslation();

	if (!userDetail) {
		//==== if clearing storage then
		//==== save redirect Url before clearing storage

		let redirectUrl = getLocalStorageItem('redirectUrl');
		let empId = getLocalStorageItem('empId');
		clearLocalStorage();
		if (redirectUrl) {
			setLocalStorageItem('redirectUrl', redirectUrl);
		}
		if (empId) {
			setLocalStorageItem('empId', empId);
		}
		window.location = LOGIN_INITIATOR_URL;
	}

	const handleToggle = (flag) => {
		if (flag === 1) {
			setOpen((prevOpen) => !prevOpen);
			showGuidedTour(false);
		} else {
			setOpen(false);
			showGuidedTour(false);
		}
	};
	const handleDrawerClose = () => {
		showGuidedTour(false);
		setOpen(false);
	};

	const navigateToHomePage = () => {
		removeLocalStorageItem('currentUser');
		props.resetOkr();
		if (getLocalStorageItem('LoginAs') === 'user') {
			history.push(HOME);
			props.updateRoute(HOME);
		} else {
			history.push(ORGANIZATIONS);
			props.updateRoute(ORGANIZATIONS);
		}
	};

	const checkDrawer = () => {
		if (open) {
			setOpen(false);
			showGuidedTour(false);
		}
	};

	useEffect(() => {
		window.onfocus = function () {
			const url = getLocalStorageItem('currentRoute');
			if (url && url !== props.currentRoute) {
				props.updateRoute(url);
				window.location.href = url;
			} else if (
				getLocalStorageItem('userDetail') &&
				userDetail &&
				userDetail.employeeId !== JSON.parse(getLocalStorageItem('userDetail'))?.employeeId
			) {
				props.updateRoute(url);
				window.location.href = url;
			}
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props]);

	useEffect(() => {
		if (props.showNotifier) {
			enqueueSnackbar(t('sessionExpired'), {
				variant: 'info',
			});
			logoutUser();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.showNotifier]);

	const logoutUser = () => {
		const msalAccounts = JSON.parse(getLocalStorageItem('msalAccounts'));
		if (msalAccounts) {
			msalInstance.logoutRedirect({
				account: msalAccounts,
				postLogoutRedirectUri: LOGOUT_INITIATOR_URL,
			});
		} else {
			msalInstance.logoutRedirect({
				postLogoutRedirectUri: LOGOUT_INITIATOR_URL,
			});
		}
		clearAllStorage();
	};

	const clearAllStorage = () => {
		store.dispatch(showHideSnackbar(true));
		setTimeout(() => {
			store.dispatch(showHideSnackbar(false));
			clearLocalStorage();
			window.location.reload();
		}, 1000);
	};

	useEffect(() => {
		if (giveFeedbackStatus === 'success') {
			enqueueSnackbar(t('givenFeedback'), {
				variant: 'success',
			});
		} else if (giveFeedbackStatus === 'error') {
			enqueueSnackbar(t('givingFeedbackError'), { variant: 'error' });
		}

		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [giveFeedbackStatus]);

	useEffect(() => {
		if (askFeedbackStatus === 'success') {
			enqueueSnackbar(t('feedbackRequest'), {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (askFeedbackStatus === 'error') {
			enqueueSnackbar(t('feedbackRequestError'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}

		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [askFeedbackStatus]);

	useEffect(() => {
		if (guidedTour) {
			setOpen(true);
		}
	}, [guidedTour]);

	return (
		<Fragment>
			{userDetail && (
				<Fragment>
					<AppBar className='app-header' position='fixed' onClick={checkDrawer}>
						<Toolbar>
							<div className='header-left'>
								<IconButton
									color='inherit'
									aria-label={t('HeaderMainAriaLabel')}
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
								<ClientLogo className='client-logo' />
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
