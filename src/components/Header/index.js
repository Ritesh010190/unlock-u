import React, { Fragment, useState } from 'react';
import { AppBar, Toolbar, IconButton, Drawer, Typography } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { Logo, MenuIcon, LeftArrowIcon } from '../../config/svg/HeaderSvg';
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

export default function Header(props) {

	const { loaderStatus, listOkrResult } = props;
	const history = useHistory();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const token = localStorage.getItem('tokenId');
	const [open, setOpen] = useState(false);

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

	
	const [loginAs, setLoginAs] = useState(getLocalStorageItem('LoginAs'));
	const switchUser = (e, type) => {
		e.preventDefault();
		if (type === 'admin') {
			setLocalStorageItem('LoginAs', 'admin');
			setLoginAs('admin');
		} else if (type === 'user') {
			setLocalStorageItem('LoginAs', 'user');
			setLoginAs('user');
		}
	}

	

	return (
		<Fragment>
			<AppBar className='app-header' position='relative'>
				<Toolbar>
					<div className='header-left'>
						<IconButton
							color='inherit'
							aria-label='open drawer'
							onClick={() => handleToggle(1)}
							edge='start'
							className='drawer-open'
						>
							{open ? <LeftArrowIcon /> : <MenuIcon />}
						</IconButton>
						<div className='app-logo'>
							<Typography component='h1'>
								<Logo />
							</Typography>
						</div>
						<PrimarySearch {...props} />
					</div>
					<nav className='main-nav' aria-label='Main'>
						{ loginAs === 'admin' ? (
								<AdminNavigation {...props} />
							) : (
								<MainNavigation {...props} />
							)
						}

					</nav>
					<div className='header-right'>
						<TenureNavigation {...props} />
						<Notification {...props} />
						<MyAccount {...props} switchUser={switchUser} />
					</div>
				</Toolbar>
			</AppBar>
			<Drawer
				className='drawer-nav'
				anchor='left'
				open={open}
				onEscapeKeyDown={handleDrawerClose}
				onBackdropClick={handleDrawerClose}
			>
				<DrawerList />
			</Drawer>
			{loaderStatus && <LinearLoader data={listOkrResult && listOkrResult.length > 0 ? true : false} />}
		</Fragment>
	);
}
