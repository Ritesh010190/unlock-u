import React from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem, Typography } from '@material-ui/core';
import { ReportsIcon, AdminIcon, MarketPlaceIcon } from '../../config/svg/DrawerSvg';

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
					<Typography>Reports</Typography>
				</Link>
			</MenuItem>
			<MenuItem className=''>
				<Link to={'/#'}>
					<MarketPlaceIcon />
					<Typography>Marketplace</Typography>
				</Link>
			</MenuItem>
			<MenuItem className='feedback-btn'>
				<Typography component="a" onClick={()=>window.showCollectorDialog()}  >Provide Feedback</Typography>
			</MenuItem>
		</MenuList>
	);
}
