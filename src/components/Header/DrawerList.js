import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem, Typography } from '@material-ui/core';
import {
	UnlockIcon,
	LearningIcon,
	MarketPlaceIcon,
	SettingsIcon,
	OpinionIcon,
	JourneyIcon,
	HelpIcon,
} from '../../config/svg/DrawerSvg';
import DownloadReports from './DownloadReports';
import { getLocalStorageItem } from '../../services/StorageService';

export default function DrawerList(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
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

				{userDetail.loggedInAs &&
					userDetail.loggedInAs === 'Admin' && 
					getLocalStorageItem('LoginAs') === 'user' && 
						<DownloadReports {...props}/>
				}
			</MenuList>
			<MenuList className='drawer-bottom-links'>
				<MenuItem>
					<Link to={'/#'} onClick={() => window.showCollectorDialog()}>
						<OpinionIcon />
						<Typography>Share your opinion</Typography>
					</Link>
				</MenuItem>
				<MenuItem>
					<Link to={'/#'}>
						<JourneyIcon />
						<Typography>Product Tour</Typography>
					</Link>
				</MenuItem>
				<MenuItem>
					<Link to={'/#'}>
						<HelpIcon />
						<Typography>Help Center</Typography>
					</Link>
				</MenuItem>
			</MenuList>
		</Fragment>
	);
}
