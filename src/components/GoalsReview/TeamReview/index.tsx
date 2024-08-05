import React, { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	Box,
	List,
	Typography,
	Avatar,
	ListItem,
	FormControlLabel,
	Checkbox,
	TableContainer,
	Table,
	TableHead,
	TableRow,
	TableCell,
	TableBody,
	Tooltip,
	Link,
	Badge,
	Chip,
} from '@material-ui/core';
import { getMonthDateYear, getUserDetails, getUserName } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import { DownloadIcon, Perform360Icon, SortingIcon, TickIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import '../../../styles/pages/user-performance/userTeamsAssessment.scss';
import {
	AlertInfoIcon,
	ConversationIcon,
	DirectReportReviewIcon,
	FinalAssessmentIcon,
	PerformUserMgtIcon,
} from '../../../config/svg/CommonSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { supportModuleAlignOkr } from '../../Admin/AdminConstant';
import assessmentYetToBegin from '../../../images/assessment-yet-to-begin.svg';
import { getOkrMasterData } from '../../../action/myGoal';
import { Assessment360DegreeIcon, CommittedColoredIcon } from '../../../config/svg/AssessmentSvg';

export const TeamReview = (props: any) => {
	const { setImageList, imageList, uploadCase, activeStep, cycleData, drUserData, fromTeamDetails } = props;
	const { okrMasterData } = useSelector((state: any) => state?.okrReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const tenantData = JSON.parse(getLocalStorageItem('TenantData') || '{}');
	const { currentGoalReviewCycle } = useSelector((state: any) => state.adminSettingReducer);

	useEffect(() => {
		window.scroll({ top: 0, left: 0, behavior: 'smooth' });
	}, []);

	return (
		<>
			<Box className='goals-review-stats-area' id='goals-team-review-stats-area'>
				<Box className='goals-review-stats-box-area'>
					<Box className='team-review-box'>
						<Box className='team-review-box-head'>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>5</Typography>
								<Chip className='lagging-chip' label={'Pending'} />
							</Box>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>2</Typography>
								<Chip className='at-risk-chip' label={'Reconsider'} />
							</Box>
						</Box>
						<Box className={'box-content'}>
							<Typography variant='h5'>
								<span>{t('selfReviewLevel')} </span>
							</Typography>
							<Typography variant='h6' className='font-weight-normal'>
								{t('selfReviewDescriptionText')}
							</Typography>
						</Box>
					</Box>
					<Box className='team-review-box'>
						<Box className='team-review-box-head'>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>3</Typography>
								<Chip className='lagging-chip' label={'Pending'} />
							</Box>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>1</Typography>
								<Chip className='at-risk-chip' label={'Reconsider'} />
							</Box>
						</Box>
						<Box className={'box-content'}>
							<Typography variant='h5'>
								<span>{t('managerReviewLevel')} </span>
							</Typography>
							<Typography variant='h6' className='font-weight-normal'>
								{t('managerReviewDescriptionText')}
							</Typography>
						</Box>
					</Box>
					<Box className='team-review-box'>
						<Box className='team-review-box-head'>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>2</Typography>
								<Chip className='lagging-chip' label={'Pending'} />
							</Box>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>0</Typography>
								<Chip className='at-risk-chip' label={'Reconsider'} />
							</Box>
						</Box>
						<Box className={'box-content'}>
							<Typography variant='h5'>
								<span>{t('skipManagerReviewLabel')} </span>
							</Typography>
							<Typography variant='h6' className='font-weight-normal'>
								{t('skipManagerReviewDescriptionText')}
							</Typography>
						</Box>
					</Box>
					<Box className='team-review-box'>
						<Box className='team-review-box-head'>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>5</Typography>
								<Chip className='lagging-chip' label={'Pending'} />
							</Box>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>0</Typography>
								<Chip className='at-risk-chip' label={'Reconsider'} />
							</Box>
						</Box>
						<Box className={'box-content'}>
							<Typography variant='h5'>
								<span>{t('buHeadReviewLabel')} </span>
							</Typography>
							<Typography variant='h6' className='font-weight-normal'>
								{t('buHeadReviewDescriptionText')}
							</Typography>
						</Box>
					</Box>
					<Box className='team-review-box'>
						<Box className='team-review-box-head'>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>10</Typography>
								<Chip className='lagging-chip' label={'Pending'} />
							</Box>
						</Box>
						<Box className={'box-content'}>
							<Typography variant='h5'>
								<span>{t('hrReviewLabel')} </span>
							</Typography>
							<Typography variant='h6' className='font-weight-normal'>
								{t('hrReviewDescriptionText')}
							</Typography>
						</Box>
					</Box>
					<Box className='team-review-box'>
						<Box className='team-review-box-head'>
							<Box className='team-review-head-status'>
								<Typography variant='h2'>3</Typography>
								<Chip className='on-track-chip' label={t('publishedLabel')} />
							</Box>
						</Box>
						<Box className={'box-content'}>
							<Typography variant='h5'>
								<span>{t('publishedLabel')} </span>
							</Typography>
							<Typography variant='h6' className='font-weight-normal'>
								{t('publishedDescriptionText')}
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className={`goals-review-stats-notes goal-review-error-notes`}>
					<AlertInfoIcon />
					<Typography variant='body2' className='font-weight-normal'>
						<strong>{t('3 days remaining ')}</strong>
						{t('review period: Mar 1,2023 - Mar 1,2023')}
					</Typography>
				</Box>
			</Box>

			<TableContainer className='team-assessment-listing my-team-assessment-listing'>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell
								align='center'
								id={`team-assessment-cell-2`}
								className='user-col2 col-small self-assessment-col'
							>
								<Box className='cell-wrap'>
									<Typography variant='body2' className={'sort-title asc'} id={'name'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('nameLabel')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>

							<TableCell align='center' id={`team-assessment-cell-3`} className='user-col3 manage-assessment-col'>
								<Box className='cell-wrap'>
									<Typography variant='body2' className={'sort-title asc'} id={'team'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('teamLabel')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-3-1`} className='user-col3-1 col-small'>
								<Box className='cell-wrap'>
									<Typography variant='body2' className={'sort-title asc'} id={'self-review'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('selfReviewLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-3-1`} className='user-col3-1 col-small'>
								<Box className='cell-wrap'>
									<Typography variant='body2' className={'sort-title asc'} id={'manager-review'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('managerReviewLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-3-1`} className='user-col3-1 col-small'>
								<Box className='cell-wrap'>
									<Typography variant='body2' className={'sort-title asc'} id={'review-status'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('reviewStatusLabel')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-6`} className='user-col6'></TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						<Fragment key={`permission${1}`}>
							<TableRow className={'team-assessment-row'}>
								<TableCell className='user-col1'>
									<Box className='cell-wrap'>
										<Typography>Name</Typography>
									</Box>
								</TableCell>
								<TableCell className='user-col2 col-small self-assessment-col'>
									<Box className='cell-wrap'>
										<Typography>team</Typography>
									</Box>
								</TableCell>
								<TableCell className='user-col3 manage-assessment-col'>
									<Box className='cell-wrap'>
										<Typography>self review</Typography>
									</Box>
								</TableCell>
								<TableCell className='user-col3-1 three-sixty-column col-small'>
									<Box className='cell-wrap'>
										<Typography>manager review</Typography>
									</Box>
								</TableCell>

								<TableCell className='user-col4 blue-color-column col-small'>
									<Box className='cell-wrap'>
										<Typography>review status</Typography>
									</Box>
								</TableCell>

								<TableCell className='user-col4 blue-color-column col-small'>
									<Box className='cell-wrap'>
										<Typography>
											<OKRButton
												className={`conversation-btn`}
												wrapClassName={'conversation-btn-wrap'}
												icon={
													<Badge
														variant='dot'
														className='dot-bubble'
														overlap='circular'
														//invisible={!item.isConversationRedDotAlert ? true : false}
													>
														<ConversationIcon />
													</Badge>
												}
												title={t('conversationLabel')}
												//handleClick={(event: any) => handleSettingsDrawerOpen(event, item, 'conversation')}
											/>
										</Typography>
									</Box>
								</TableCell>
							</TableRow>
						</Fragment>
					</TableBody>
				</Table>
			</TableContainer>
		</>
	);
};
