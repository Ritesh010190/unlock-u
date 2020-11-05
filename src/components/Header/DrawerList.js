import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MenuList, MenuItem, Typography, Tooltip } from '@material-ui/core';
import {
	UnlockOkrIcon,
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
	const { t } = useTranslation();

	const handleMenuClick = (e) => {
		e.preventDefault();
		e.stopPropagation();
		return false;
	};

	const openJiraIssueCollector = (e) => {
		e.preventDefault();
		e.stopPropagation();
		props.handleToggle(2);
		window.showCollectorDialog(e);
	};
	return (
		<Fragment>
			<MenuList className='drawer-link-list'>
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<UnlockOkrIcon /><Typography>{t('aboutUnlockOKR')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<LearningIcon />
							<Typography>Learning</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<MarketPlaceIcon />
							<Typography>Marketplace</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className='settings-link disable-link'>
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<SettingsIcon />
							<Typography>Settings</Typography>
						</Link>
					</Tooltip>
				</MenuItem>

				{userDetail && userDetail.loggedInAs && userDetail.loggedInAs === 'Admin' && <DownloadReports {...props} />}
			</MenuList>
			<MenuList className='drawer-bottom-links'>
				<MenuItem>
					<Link onClick={(e) => openJiraIssueCollector(e)}>
						<OpinionIcon />
						<Typography>Share your opinion</Typography>
					</Link>
				</MenuItem>
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<JourneyIcon />
							<Typography>Product Tour</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<HelpIcon />
							<Typography>Help Center</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
			</MenuList>
		</Fragment>
	);
}
