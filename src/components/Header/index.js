import React, { Fragment, useRef, useState } from 'react';
import { AppBar, Toolbar, IconButton, Drawer } from '@material-ui/core';
import { Logo, MenuIcon, LeftArrowIcon } from '../../config/svg/HeaderSvg';
import DrawerList from './DrawerList';
import PrimarySearch from './PrimarySearch';
import MainNavigation from './MainNavigation';
import MyAccount from './MyAccount';
import Notification from './Notification';

export default function Header(props) {
	const [open, setOpen] = useState(false);
	const prevOpen = useRef(open);

	const handleToggle = (flag) => {
		if (flag === 1) {
			setOpen((prevOpen) => !prevOpen);
		} else {
			setOpen(false);
		}
	};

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
							{open ? <LeftArrowIcon /> : <MenuIcon />}
						</IconButton>
						<div className='app-logo'>
							<Logo />
						</div>
						<PrimarySearch {...props} />
					</div>
					<nav className='main-nav' aria-label='Main'>
						<MainNavigation />
					</nav>
<<<<<<< HEAD
					<div className="header-right">
						<Notification />
=======
					<div className='header-right'>
>>>>>>> 637d9950e2535ab05363d6977e45bf655becf560
						<MyAccount />
					</div>
				</Toolbar>
			</AppBar>
			<Drawer className='drawer-nav' anchor='left' open={open}>
				<DrawerList />
			</Drawer>
		</Fragment>
	);
}
