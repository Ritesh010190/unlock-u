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
				<MenuItem className='disable-link'>
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<UnlockOkrIcon />
							<Typography>{t('aboutUnlockOKR')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className='disable-link'>
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<LearningIcon />
							<Typography>{t('learning')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className='disable-link'>
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<MarketPlaceIcon />
							<Typography>{t('marketplace')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className='settings-link disable-link'>
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<SettingsIcon />
							<Typography>{t('settings')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>

				{userDetail && userDetail.loggedInAs && userDetail.loggedInAs === 'Admin' && <DownloadReports {...props} />}
			</MenuList>
			<MenuList className='drawer-bottom-links'>
				<MenuItem>
					<Link onClick={(e) => openJiraIssueCollector(e)}>
						<OpinionIcon />
						<Typography>{t('shareOpinion')}</Typography>
					</Link>
				</MenuItem>
				<MenuItem className='disable-link'>
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<JourneyIcon />
							<Typography>{t('productTour')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className='disable-link'>
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<HelpIcon />
							<Typography>{t('helpCenter')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
			</MenuList>
		</Fragment>
	);
}
