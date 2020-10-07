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
import TenureNavigation from './TenureNavigation';
import LinearLoader from '../Common/Loader';
import '../../styles/header.scss';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { HOME, ORGANIZATIONS } from '../../config/app-url';
import { getQuarterStartEnd } from '../../config/utils';

export default function Header(props) {
	const { loaderStatus, listOkrResult } = props;
	const history = useHistory();
	const [profileOpen, setProfileOpen] = useState(false);
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const token = localStorage.getItem('tokenId');
	const [open, setOpen] = useState(false);

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
    const cycleId = getLocalStorageItem('cycleId') || 0;

	if (!userDetail || !token) {
		localStorage.clear();
		history.push('/');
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
		if (userDetail.loggedInAs &&
			userDetail.loggedInAs === 'Admin' && 
			getLocalStorageItem('LoginAs') === 'user') {
				fetchReportsData();
		}
	})

	const fetchReportsData = async () => {
		const data = `cycle=${cycleId}&year=${selectedYear}`;
		if (!getLocalStorageItem('fetchStatusReport')){
			let respStatus = await props.fetchStatusReport(data);
			setLocalStorageItem('fetchStatusReport', JSON.stringify(respStatus.data.entity));
		}
		
		if (!getLocalStorageItem('fetchQuarterReport')){
			let respQuarter = await props.fetchQuarterReport(data);
			setLocalStorageItem('fetchQuarterReport', JSON.stringify(respQuarter.data.entity));
		}
		
		if (!getLocalStorageItem('fetchProgressReport')){
			let respProgress = await props.fetchProgressReport(data);
        	setLocalStorageItem('fetchProgressReport', JSON.stringify(respProgress.data.entity));
		}
	}

	return (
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
						<TenureNavigation {...props} />
						<Notification {...props} />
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
				<DrawerList {...props} />
			</Drawer>
		</Fragment>
	);
}
