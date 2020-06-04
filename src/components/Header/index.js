import React, { Fragment, useState } from 'react';
import clsx from 'clsx';
import { AppBar, Toolbar, IconButton, Typography, Drawer } from '@material-ui/core';
import { ReactComponent as Logo } from '../../images/logo.svg';
import { ReactComponent as MenuIcon } from '../../images/menu-icon.svg';
import DrawerList from './DrawerList';
import PrimarySearch from './PrimarySearch';
import MainNavigation from './MainNavigation';
import MyAccount from './MyAccount';

export default function Header() {
	const [openDrawer, setOpenDrawer] = useState(false);
	const handleDrawerToggle = () => {
		setOpenDrawer({ openDrawer: !openDrawer });
	};
	return (
		<Fragment>
			<AppBar className="app-header" position="fixed" >
				<Toolbar>
					<div className="header-left">
						<IconButton
							color="inherit"
							aria-label="open drawer"
							onClick={handleDrawerToggle}
							edge="start"
							className="drawer-open"
						>
							<MenuIcon />
						</IconButton>
						<div className="app-logo">
							<Logo />
						</div>
						<PrimarySearch />
					</div>
					<nav className="main-nav" aria-label="Main">
						<MainNavigation />
					</nav>
					<div className="header-right">
						<MyAccount />
					</div>
				</Toolbar>
			</AppBar >
			<Drawer className="drawer-nav" anchor="left" open={openDrawer}>
				<DrawerList />
			</Drawer>
		</Fragment>
	);
}
