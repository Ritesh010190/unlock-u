import React, { Fragment, useState } from 'react';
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
import { CloseIcon } from '../../config/svg/GlobalSvg';
import DownloadReports from './DownloadReports';
import { getLocalStorageItem } from '../../services/StorageService';
import Dialog from '@material-ui/core/Dialog';
import '../../styles/about.scss';
import Logo from '../../images/okr-logo.svg';
import { getQuarterStartEnd } from '../../config/utils';

function SimpleDialog(props) {
	const { openAboutUs, aboutUsOpen } = props;
	const { t } = useTranslation();
	let { currentYear } = getQuarterStartEnd();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	return (
		<Dialog
			onClose={(e) => openAboutUs(e, false)}
			aria-labelledby='simple-dialog-title'
			open={aboutUsOpen}
			className='about-main-wrapper'
		>
			<Link className='close-icon-right' onClick={(e) => openAboutUs(e, false)}>
				<CloseIcon />
			</Link>
			<div className='about-us-wrapper'>
				<div className='logo-img'>
					<img src={Logo} alt={t('HeaderDrawerListLogo')} />
				</div>
				<div className='inner'>
					<div className='about-info'>
						<Typography>{`${t('version')} ${userDetail.version}`}</Typography>
						{/* <p>Product ID: {userDetail.productID}</p> */}
						<Typography>{`${t('license')} ${userDetail.license}`}</Typography>
						<Typography>{`${t('belongsTo')} ${userDetail.belongsTo}`}</Typography>
						<Typography className='about-copy-reserve'>
							&copy; {currentYear} {t('infoproRights')}
						</Typography>
						<p>
							{/* <Link onClick={(e) => handleMenuClick(e)}>{t('licenseTerms')}</Link>{' '} */}
							{/* |{' '}
							<a href='' target='_blank'>
								{t('thirdPartyNotice')}
							</a> */}
							<Link target='_blank' to='/terms-of-use'>
								{t('licenseTerms')}
							</Link>
							<span className='seprator'>|</span>
							<Link target='_blank' to='/privacy-policy'>
								{t('privacyPolicy')}
							</Link>
						</p>
					</div>
					<div className='warning-info'>{t('warningAboutUs')}</div>
				</div>
			</div>
		</Dialog>
	);
}

export default function DrawerList(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [aboutUsOpen, setAboutUsOpen] = useState(false);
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

	const openAboutUs = (e, value) => {
		e.preventDefault();
		e.stopPropagation();
		setAboutUsOpen(value);
	};

	return (
		<Fragment>
			<MenuList className='drawer-link-list'>
				<MenuItem className='settings-link'>
					<Link onClick={(e) => openAboutUs(e, true)}>
						<UnlockOkrIcon />
						<Typography>{t('aboutUnlockOKR')}</Typography>
					</Link>
				</MenuItem>
				{/* <MenuItem className='disable-link'>
					<Tooltip title={t('HeaderDrawerListComingSoon')} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<LearningIcon />
							<Typography>{t('learning')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem> */}
				{/* <MenuItem className='disable-link'>
					<Tooltip title={t('HeaderDrawerListComingSoon')} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<MarketPlaceIcon />
							<Typography>{t('marketplace')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem> */}
				{/* <MenuItem className='settings-link disable-link'>
					<Tooltip title={t('HeaderDrawerListComingSoon')} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<SettingsIcon />
							<Typography>{t('settings')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem> */}

				{userDetail && userDetail.loggedInAs && userDetail.loggedInAs === 'Admin' && <DownloadReports {...props} />}
			</MenuList>
			<MenuList className='drawer-bottom-links'>
				<MenuItem>
					<Link onClick={(e) => openJiraIssueCollector(e)}>
						<OpinionIcon />
						<Typography>{t('shareOpinion')}</Typography>
					</Link>
				</MenuItem>
				{/* <MenuItem className='disable-link'>
					<Tooltip title={t('HeaderDrawerListComingSoon')} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<JourneyIcon />
							<Typography>{t('productTour')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem> */}
				{/* <MenuItem className='disable-link'>
					<Tooltip title={t('HeaderDrawerListComingSoon')} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<HelpIcon />
							<Typography>{t('helpCenter')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem> */}
			</MenuList>
			<SimpleDialog aboutUsOpen={aboutUsOpen} openAboutUs={openAboutUs} handleMenuClick={handleMenuClick} />
		</Fragment>
	);
}
