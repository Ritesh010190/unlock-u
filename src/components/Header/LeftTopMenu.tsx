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
	const { t } = useTranslation();

	const handleMenuClick = (e: any, tabToOpen: number) => {
		props.currentDashboardTab(tabToOpen);
		props.switchUser(e, 'user', HOME);
	};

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
							<Badge variant='dot' className='dot-bubble' overlap='circular'>
								<AlignIcon />
							</Badge>
						}
						btnTooltip={t('alignLabel')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem onClick={(e) => handleMenuClick(e, 0)}>
									<ObjectiveIcon />
									<Typography variant='h5'>
										<Badge variant='dot' className='dot-bubble' overlap='circular'>
											{t('myOkrsLabel')}
										</Badge>
									</Typography>
								</ListItem>
								<ListItem onClick={(e) => handleMenuClick(e, 1)}>
									<TeamIcon />
									<Typography variant='h5'>{t('TeamOkrsLabel')}</Typography>
								</ListItem>
								<ListItem>
									<AlignIcon />
									<Typography variant='h5'>{t('alignmentMaps')}</Typography>
								</ListItem>
								<ListItem onClick={(e) => handleMenuClick(e, 4)}>
									<OrgChartIcon />
									<Typography variant='h5'>{t('orgChartLabel')}</Typography>
								</ListItem>
								<ListItem onClick={(e) => handleMenuClick(e, 2)}>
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
									className={props.currentRoute === REPORTS ? 'active' : ''}
									onClick={(e) => {
										props.switchUser(e, 'user', REPORTS);
									}}
								>
									<ReportsIcon />
									<Typography variant='h5'>{t('myReportsLabel')}</Typography>
								</ListItem>
								<ListItem>
									<TeamReportsIcon />
									<Typography variant='h5'>{t('teamReportsLabel')}</Typography>
								</ListItem>
								<ListItem>
									<OrgReportsIcon />
									<Typography variant='h5'>{t('orgReportLabel')}</Typography>
								</ListItem>
								<ListItem>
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
