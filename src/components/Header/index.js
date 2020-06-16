import React, { Fragment, useState } from 'react';
import { AppBar, Toolbar, IconButton, Drawer, Typography } from '@material-ui/core';
import { Logo, MenuIcon, LeftArrowIcon } from '../../config/svg/HeaderSvg';
import DrawerList from './DrawerList';
import PrimarySearch from './PrimarySearch';
import MainNavigation from './MainNavigation';
import MyAccount from './MyAccount';
import Notification from './Notification';
import TenureNavigation from './TenureNavigation';
import '../../styles/header.scss';

export default function Header(props) {
	const userDetail = JSON.parse(localStorage.getItem('userDetail'));
	const token = localStorage.getItem('tokenId');

	if (!userDetail || !token) {
		localStorage.clear();
		props.history.push('/');
	}

	const [open, setOpen] = useState(false);

	const handleToggle = (flag) => {
		if (flag === 1) {
			setOpen((prevOpen) => !prevOpen);
		} else {
			setOpen(false);
		}
	};
	const handleDrawerClose = () => {
		setOpen(false);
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
							<Typography component="h1"><Logo /></Typography>
						</div>
						<PrimarySearch {...props} />
					</div>
					<nav className='main-nav' aria-label='Main'>
						<MainNavigation {...props} />
					</nav>
					<div className='header-right'>
						<TenureNavigation {...props} />
						<Notification {...props} />
						<MyAccount {...props} />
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
		</Fragment>
	);
}
