import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem, Typography } from '@material-ui/core';
import { UnlockIcon, LearningIcon, MarketPlaceIcon, SettingsIcon, HelpIcon } from '../../config/svg/DrawerSvg';

export default function DrawerList() {
	return (
		<Fragment>
			<MenuList className='drawer-link-list'>
				<MenuItem>
					<Link to={'/#'}>
						<UnlockIcon />
						<Typography>About UnlockOKR</Typography>
					</Link>
				</MenuItem>
				<MenuItem>
					<Link to={'/#'}>
						<LearningIcon />
						<Typography>Learning</Typography>
					</Link>
				</MenuItem>
				<MenuItem>
					<Link to={'/#'}>
						<MarketPlaceIcon />
						<Typography>Marketplace</Typography>
					</Link>
				</MenuItem>
				<MenuItem className='settings-link'>
					<Link to={'/#'}>
						<SettingsIcon />
						<Typography>Settings</Typography>
					</Link>
				</MenuItem>
			</MenuList>
			<MenuList className='drawer-bottom-links'>
				<MenuItem>
					<Link to={'/#'} onClick={() => window.showCollectorDialog()}>
						<HelpIcon />
						<Typography>Share your opinion</Typography>
					</Link>
				</MenuItem>
			</MenuList>
		</Fragment>
	);
}
