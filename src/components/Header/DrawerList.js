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
import {
	CloseIcon,
} from '../../config/svg/GlobalSvg';
import DownloadReports from './DownloadReports';
import { getLocalStorageItem } from '../../services/StorageService';
import DialogTitle from '@material-ui/core/DialogTitle';
import Dialog from '@material-ui/core/Dialog';
import '../../styles/about.scss';
import Logo from '../../images/okr-logo.svg'


  
  function SimpleDialog(props) {
	const { onClose, selectedValue, open } = props;
  
	const handleClose = () => {
	  onClose(selectedValue);
	};
  
	return (
	  <Dialog onClose={handleClose} aria-labelledby="simple-dialog-title" open={open} className="about-main-wrapper">
		  <div className="close-icon-right" onClose={handleClose}>
				<CloseIcon />
			</div>
		<div className="about-us-wrapper">
			
			<div className="logo-img">
				<img src={Logo} alt="Logo" />
			</div>
			<div className="inner">
				<div className="about-info">
					<p>Version 1.03 (20201108)</p>
					<p> Product ID: 0265-XXD-443D654</p>
					<p>License: Infopro Learning </p> 
					<p>Belongs to : ABCD-XYZ Company</p> 
					<p> &copy; 2020 Infopro Learning. All right reserved. </p>
					<p><a href="#" target="_blank">License Terms</a> | <a href="" target="_blank">Third Party Notices</a></p>
				</div>
				<div className="warning-info">
					Warning: This computer program is protected by copyright law and international treaties. Unauthorized reproduction or distribution of this program, or any portion of it, may result in server civil and criminal penalties, and will be prosecuted to the maxmium extent possible under the law.
				</div>
			</div>
		</div>
	  </Dialog>
	);
  }
  

export default function DrawerList(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [open, setOpen] = React.useState(false);
	const { t } = useTranslation();

	const handleClickOpen = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setOpen(true);
	  };

	const handleClose = (value) => {
		setOpen(false);
	};
	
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
						<Link onClick={(e) => handleClickOpen(e)}>
							<UnlockOkrIcon />
							<Typography >{t('aboutUnlockOKR')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<LearningIcon />
							<Typography>{t('learning')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className="disable-link">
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
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<JourneyIcon />
							<Typography>{t('productTour')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
				<MenuItem className="disable-link">
					<Tooltip title={'coming soon'} arrow>
						<Link onClick={(e) => handleMenuClick(e)}>
							<HelpIcon />
							<Typography>{t('helpCenter')}</Typography>
						</Link>
					</Tooltip>
				</MenuItem>
			</MenuList>
			<SimpleDialog  open={open} onClose={handleClose} />
		</Fragment>
	);
}
