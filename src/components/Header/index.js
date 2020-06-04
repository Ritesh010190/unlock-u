import React, { Fragment, useRef, useState } from 'react';
import { AppBar, Toolbar, IconButton, Typography, Drawer } from '@material-ui/core';
import { ReactComponent as Logo } from '../../images/logo.svg';
import { ReactComponent as MenuIcon } from '../../images/menu-icon.svg';
import DrawerList from './DrawerList';
import PrimarySearch from './PrimarySearch';
import MainNavigation from './MainNavigation';
import MyAccount from './MyAccount';

export default function Header() {
	const [open, setOpen] = useState(false)
	const [openList, setOpenList] = useState(false);
	const prevOpen = useRef(open);

	const handleToggle = (flag) => {
		if (flag === 1) {
			setOpenList(false);
			setOpen(prevOpen => !prevOpen);
		} else {
			setOpen(false);
			setOpenList(false);
		}
	};
	return (
		<Fragment>
			<AppBar className="app-header" position="fixed" >
				<Toolbar>
					<div className="header-left">
						<IconButton
							color="inherit"
							aria-label="open drawer"
							onClick={() => handleToggle(1)}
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
			<Drawer className="drawer-nav" anchor="left" open={open}>
				<DrawerList />
			</Drawer>
		</Fragment>
	);
}
