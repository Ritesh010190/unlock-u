import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem, Typography } from '@material-ui/core';
import { AdminIcon, Insights, MarketplaceIcon, ShareOpinionSvg } from '../../config/svgnew/SideNavSvg';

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
					<Insights />
					<Typography>Insights</Typography>
				</Link>
			</MenuItem>
			<MenuItem className=''>
				<Link to={'/#'}>
					<MarketplaceIcon />
					<Typography>Marketplace</Typography>
				</Link>
			</MenuItem>
			<MenuItem className='feedback-link'>
				<Link to={'/#'} onClick={() => window.showCollectorDialog()}>
					<ShareOpinionSvg />
					<Typography>Share your opinion</Typography>
				</Link>
			</MenuItem>
		</MenuList>
	);
}
