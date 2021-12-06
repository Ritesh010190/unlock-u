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
import store from './../../store/configureStore';
import { LoginUrl } from '../../config/constant';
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
		guideTourVisible,
		listOkrSuccess,
	} = props;
	const history = useHistory();
	const [profileOpen, setProfileOpen] = useState(false);
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [open, setOpen] = useState(false);
	const { t } = useTranslation();

	useEffect(() => {
		// restrict api call if toShowGuidedTour is set to false
		let checkGuidedTourStatus = JSON.parse(getLocalStorageItem('guidedTourCompleted')) || null;
		if (listOkrSuccess === 'success' && !checkGuidedTourStatus) {
			props.getGuidedTourActivity().then((res) => {
				if (res.data.entity.toShowGuidedTour) {
					showGuidedTour(true);
				} else {
					setLocalStorageItem('guidedTourCompleted', true);
				}
			});
		}
	}, [listOkrResult]);

	if (!userDetail) {
		//==== if clearing storage then
		//==== save redirect Url before clearing storage

		let redirectUrl = getLocalStorageItem('redirectUrl');
		let otherCycleObjective = getLocalStorageItem('otherCycleObjective');
		let empId = getLocalStorageItem('empId');
		clearLocalStorage();
		if (redirectUrl) {
			setLocalStorageItem('redirectUrl', redirectUrl);
			setLocalStorageItem('otherCycleObjective', otherCycleObjective);
		}
		if (empId) {
			setLocalStorageItem('empId', empId);
		}
		window.location = LOGIN_INITIATOR_URL;
	}

	useEffect(() => {
		if (guideTourVisible) {
			setOpen(false);
		} else if (!guideTourVisible && props.isClosedByUser) {
			setOpen(true);
			props.userClosedGuidedTour(false);
		}
	}, [guideTourVisible]);
	useEffect(() => {
		if (open) {
			document.body.classList.add('guide-me-check');
		} else {
			document.body.classList.remove('guide-me-check');
		}
	}, [open]);

	const handleToggle = (flag) => {
		if (flag === 1) {
			setOpen((prevOpen) => !prevOpen);
		} else {
			setOpen(false);
		}
	};

	const openGuidedMenu = (e) => {
		e.preventDefault();
		setOpen(false);
		showGuidedTour(true);
	};

	const handleDrawerClose = () => {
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
						<DrawerList {...props} handleToggle={handleToggle} openGuidedMenu={openGuidedMenu} />
					</Drawer>
				</Fragment>
			)}
		</Fragment>
	);
}
