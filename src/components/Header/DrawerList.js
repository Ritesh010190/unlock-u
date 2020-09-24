import React from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem, Typography } from '@material-ui/core';
import { ReportsIcon, AdminIcon, MarketPlaceIcon, HelpIcon } from '../../config/svg/DrawerSvg';

export default function DrawerList() {
	return (
		<MenuList className='drawer-link-list'>
			<MenuItem className=''>
				<Link to={'/#'}>
					<AdminIcon />
					<Typography>Admin</Typography>
				</Link>
			</MenuItem>
			<MenuItem className=''>
				<Link to={'/#'}>
					<ReportsIcon />
					<Typography>Insights</Typography>
				</Link>
			</MenuItem>
			<MenuItem className=''>
				<Link to={'/#'}>
					<MarketPlaceIcon />
					<Typography>Marketplace</Typography>
				</Link>
			</MenuItem>
			<MenuItem className='feedback-link'>
				<Link to={'/#'} onClick={() => window.showCollectorDialog()}>
					<HelpIcon />
					<Typography>Share your opinion</Typography>
				</Link>
			</MenuItem>
		</MenuList>
	);
}
