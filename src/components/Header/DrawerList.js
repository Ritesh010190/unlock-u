import React, { Fragment, useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MenuList, MenuItem, Typography, Tooltip } from '@material-ui/core';
import { UnlockOkrIcon, OpinionIcon, JourneyIcon } from '../../config/svg/DrawerSvg';
import { CloseIcon } from '../../config/svg/GlobalSvg';
import DownloadReports from './DownloadReports';
import { getLocalStorageItem } from '../../services/StorageService';
import Dialog from '@material-ui/core/Dialog';
import '../../styles/about.scss';
import Logo from '../../images/okr-logo.svg';
import { getQuarterStartEnd, getReadTimer } from '../../config/utils';
import { CallOutTooltip } from '../../components/OkrAction/CallOutTooltip';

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
	const currentView = getLocalStorageItem('currentRoute');
	const handleMenuClick = (e) => {
		e.preventDefault();
		e.stopPropagation();
		return false;
	};

	const openJiraIssueCollector = (e) => {
		e.preventDefault();
		e.stopPropagation();
		props.handleToggle(2);

		const script = document.createElement('script');
		const script2 = document.createElement('script');

		script.type = 'text/javascript';
		script.src =
			'https://workspace.compunnel.com/s/d41d8cd98f00b204e9800998ecf8427e-CDN/-vlzq2r/814001/1b2186679a631144916156ab6aec18b5/2.2.4.7/_/download/batch/com.atlassian.plugins.jquery:jquery/com.atlassian.plugins.jquery:jquery.js?collectorId=b7f0e5f9';
		script.async = true;
		script2.type = 'text/javascript';
		script2.src =
			'https://workspace.compunnel.com/s/56730ade5b3fdaa1e3162b422b430e6d-T/-vlzq2r/814001/1b2186679a631144916156ab6aec18b5/4.0.3/_/download/batch/com.atlassian.jira.collector.plugin.jira-issue-collector-plugin:issuecollector/com.atlassian.jira.collector.plugin.jira-issue-collector-plugin:issuecollector.js?locale=en-US&collectorId=b7f0e5f9';
		script2.async = true;

		document.head.append(script);
		document.head.append(script2);

		window.ATL_JQ_PAGE_PROPS = {
			triggerFunction: function (showCollectorDialog) {
				showCollectorDialog();
			},
			fieldValues: {
				fullname: (userDetail && userDetail.firstName) + ' ' + (userDetail && userDetail.lastName),
				email: userDetail && userDetail.emailId,
				customfield_11308: window.location.hostname,
			},
		};
	};

	const openAboutUs = (e, value) => {
		e.preventDefault();
		e.stopPropagation();
		setAboutUsOpen(value);
	};
	//callout popup
	const [callOut, setCallOut] = useState({ open: false, text: '', timer: 0 });
	const [anchorEl, setAnchorEl] = useState(null);
	const inputRefGuidedTourLink = useRef();

	useEffect(() => {
		if (props.listOkrSuccess !== 'success' || props.currentRoute !== '/unlock-me' || props.dashboardCurrentTab !== 0) {
			setCallOut({
				open: false,
			});
		} else {
			const timeout = setTimeout(() => {
				inputRefGuidedTourLink.current.focus();
				setAnchorEl(inputRefGuidedTourLink.current);
				setCallOut({
					open: true,
					timer: getReadTimer(t('guidedTourTooltip')),
					text: `${t('guidedTourTooltip')}`,
				});
			}, 500);
			return () => {
				clearTimeout(timeout);
			};
		}
	}, [props.currentRoute, props.listOkrSuccess, props.dashboardCurrentTab]);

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
				<MenuItem
					disabled={
						props.listOkrSuccess !== 'success' || props.currentRoute !== '/unlock-me' || props.dashboardCurrentTab !== 0
					}
					ref={inputRefGuidedTourLink}
				>
					<Link
						onClick={(e) => {
							props.openGuidedMenu(e);
						}}
					>
						<JourneyIcon />
						<Typography>{t('guidedTour')}</Typography>
					</Link>
				</MenuItem>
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
			<CallOutTooltip
				open={callOut.open}
				anchorEl={anchorEl}
				setAnchorEl={setAnchorEl}
				setCallOut={setCallOut}
				text={t(callOut.text)}
				timer={callOut.timer}
				iconForText={true}
				classname={'guided-tour-callout'}
			/>
		</Fragment>
	);
}
