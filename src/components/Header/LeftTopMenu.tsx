import React, { Fragment, useEffect, useState } from 'react';
import { Badge, Box, ClickAwayListener, List, ListItem, Paper, Popper, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import {
	AlignIcon,
	DashboardIcon,
	DownloadIcon,
	EngageIcon,
	LearningPlusIcon,
	LearnLinkIcon,
	OrgChartIcon,
	PerformanceIcon,
	ReportsLinkIcon,
	RewardsIcon,
	SelfReviewIcon,
	TeamIcon,
	TeamReviewIcon,
} from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { LeftMenuItem } from './LeftMenuItem';
import { CheckInsIcon, DirectReportsIcon, ObjectiveIcon } from '../../config/svg/MyGoalSvg';
import { HOME, ALIGNMENTMAPS, ADMIN, REPORTS } from '../../config/app-url';
import { GiveFeedbackIcon, RequestOneOnOneIcon } from '../../config/svg/PersonalFeedbackSvg';
import { OrgReportsIcon, ReportsIcon, TeamReportsIcon } from '../../config/svg/CommonSvgIcon';
import { LearningIcon } from '../../config/svg/DrawerSvg';

export const LeftTopMenu: React.FC<any> = (props: any) => {
	const { currentRoute, updateRoute, location, resetOkr } = props;
	const { t } = useTranslation();

	const handleMenuClick = (e: any, tabToOpen: number, routeToOpen?: string) => {
		if (routeToOpen === 'REPORTS') {
			props.currentDashboardTab(tabToOpen);
			props.updateRoute('/reports');
			props.switchUser(e, 'user', REPORTS);
		} else {
			props.currentDashboardTab(tabToOpen);
			props.updateRoute('/unlock-me');
			props.switchUser(e, 'user', HOME);
		}
		// if (props.currentRoute !== '/unlock-me') {
		// }
	};

	useEffect(() => {
		const path = location && location.pathname ? location.pathname : '';
		resetOkr();
		updateRoute(path);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<Box>
			<List className='left-menu-links' disablePadding>
				<ListItem>
					<OKRButton
						handleClick={(e) => {
							props.switchUser(e, 'user', HOME);
						}}
						icon={<DashboardIcon />}
						title={t('dashboardLabel')}
						tooltipPlacement={'right'}
					/>
				</ListItem>
				<ListItem>
					<LeftMenuItem
						btnIcon={
							<Badge invisible={!props.confidenceAlertData} variant='dot' className='dot-bubble' overlap='circular'>
								<AlignIcon />
							</Badge>
						}
						btnTooltip={t('alignLabel')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem
									className={`${props.dashboardCurrentTab === 0 ? 'active' : ''}`}
									onClick={(e) => handleMenuClick(e, 0, HOME)}
								>
									<ObjectiveIcon />
									<Typography variant='h5'>
										<Badge
											variant='dot'
											invisible={!props.confidenceAlertData}
											className='dot-bubble'
											overlap='circular'
										>
											{t('myOkrsLabel')}
										</Badge>
									</Typography>
								</ListItem>
								<ListItem
									className={`${props.dashboardCurrentTab === 1 ? 'active' : ''}`}
									onClick={(e) => handleMenuClick(e, 1, HOME)}
								>
									<TeamIcon />
									<Typography variant='h5'>{t('TeamOkrsLabel')}</Typography>
								</ListItem>
								<ListItem>
									<AlignIcon />
									<Typography variant='h5'>{t('alignmentMaps')}</Typography>
								</ListItem>
								<ListItem
									className={`${props.dashboardCurrentTab === 4 ? 'active' : ''}`}
									onClick={(e) => handleMenuClick(e, 0, HOME)}
								>
									<OrgChartIcon />
									<Typography variant='h5'>{t('orgChartLabel')}</Typography>
								</ListItem>
								<ListItem
									className={`${props.dashboardCurrentTab === 2 ? 'active' : ''}`}
									onClick={(e) => handleMenuClick(e, 2, HOME)}
								>
									<DirectReportsIcon />
									<Typography variant='h5'>{t('DirectReportsLable')}</Typography>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
				<ListItem>
					<LeftMenuItem
						btnIcon={<EngageIcon />}
						btnTooltip={t('engageLabel')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem>
									<RequestOneOnOneIcon />
									<Typography variant='h5'>{t('requestOnLabel')}</Typography>
								</ListItem>
								<ListItem>
									<GiveFeedbackIcon />
									<Typography variant='h5'>{t('feedbackLabel')}</Typography>
								</ListItem>
								<ListItem>
									<CheckInsIcon />
									<Typography variant='h5'>{t('checkInsLabel')}</Typography>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
				<ListItem>
					<LeftMenuItem
						btnIcon={<PerformanceIcon />}
						btnTooltip={t('performanceLabel')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem>
									<SelfReviewIcon />
									<Typography variant='h5'>{t('myAssessment')}</Typography>
								</ListItem>
								<ListItem>
									<TeamReviewIcon />
									<Typography variant='h5'>{t('myTeamsAssessment')}</Typography>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
				<ListItem>
					<LeftMenuItem btnIcon={<RewardsIcon />} btnTooltip={t('rewardsLabel')} />
				</ListItem>
				<ListItem>
					<LeftMenuItem
						btnIcon={<LearnLinkIcon />}
						btnTooltip={t('learnLabel')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem>
									<LearningIcon />
									<Typography variant='h5'>{t('academyLabel')}</Typography>
								</ListItem>
								<ListItem>
									<LearningPlusIcon />
									<Typography variant='h5'>{t('academyPlusLabel')}</Typography>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
				<ListItem>
					<LeftMenuItem
						btnIcon={<ReportsLinkIcon />}
						btnTooltip={t('reports')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem
									className={`${props.currentRoute === REPORTS && props.dashboardCurrentTab === 0 ? 'active' : ''}`}
									onClick={(e) => {
										handleMenuClick(e, 0, 'REPORTS');
									}}
								>
									<ReportsIcon />
									<Typography variant='h5'>{t('myReportsLabel')}</Typography>
								</ListItem>
								<ListItem
									className={`${props.currentRoute === REPORTS && props.dashboardCurrentTab === 1 ? 'active' : ''}`}
									onClick={(e) => {
										handleMenuClick(e, 1, 'REPORTS');
									}}
								>
									<TeamReportsIcon />
									<Typography variant='h5'>{t('teamReportsLabel')}</Typography>
								</ListItem>
								<ListItem
									className={`${props.currentRoute === REPORTS && props.dashboardCurrentTab === 2 ? 'active' : ''}`}
									onClick={(e) => {
										props.updateRoute('/reports');
										handleMenuClick(e, 2, 'REPORTS');
									}}
								>
									<OrgReportsIcon />
									<Typography variant='h5'>{t('orgReportLabel')}</Typography>
								</ListItem>
								<ListItem
									className={`${props.currentRoute === REPORTS && props.dashboardCurrentTab === 3 ? 'active' : ''}`}
									onClick={(e) => {
										props.updateRoute('/reports');
										handleMenuClick(e, 3, 'REPORTS');
									}}
								>
									<DownloadIcon />
									<Typography variant='h5'>{t('downloadableReports')}</Typography>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
			</List>
		</Box>
	);
};
