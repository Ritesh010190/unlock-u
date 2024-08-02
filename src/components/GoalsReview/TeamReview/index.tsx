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
import { getOkrMasterData } from '../../../action/myGoal';
import { getTeamReviewUserList } from '../../../action/adminSettings';
import { Enums } from '../../../config/enums';

export const TeamReview = (props: any) => {
	const { setImageList, imageList, uploadCase, activeStep, cycleData, drUserData, fromTeamDetails } = props;
	const { okrMasterData } = useSelector((state: any) => state?.okrReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const tenantData = JSON.parse(getLocalStorageItem('TenantData') || '{}');
	const { currentGoalReviewCycle } = useSelector((state: any) => state.adminSettingReducer);
	const [teamReviewUserListResponse, setTeamReviewUserListResponse] = useState<any>({});
	const [teamReviewUserList, setTeamReviewUserList] = useState<any>([]);
	const [loader, setLoader] = useState<boolean>(false);
	const [searchText, setSearchText] = useState<any>('');
	const [isMyActionable, setIsMyActionable] = useState<boolean>(false);
	const [isPublished, setIsPublished] = useState<boolean>(false);
	const [performanceGoalReviewWorkFlowTypeId, setPerformanceGoalReviewWorkFlowTypeId] = useState<any>(0);
	const [sortingData, setSortingData] = useState<any>({ column: 'firstName', order: 'asc' });

	useEffect(() => {
		window.scroll({ top: 0, left: 0, behavior: 'smooth' });
	}, []);

	useEffect(() => {
		if (currentGoalReviewCycle && currentGoalReviewCycle?.performanceGoalReviewCycleId) {
			let performanceGoalCycleId =
				currentGoalReviewCycle && currentGoalReviewCycle.performanceGoalReviewCycleId
					? currentGoalReviewCycle.performanceGoalReviewCycleId
					: 0;

			let requestParam: any = {
				performanceGoalReviewCycleId: performanceGoalCycleId,
				sortingText: sortingData.column,
				order: sortingData.order,
				finder: searchText,
				isMyActionable: isMyActionable,
				performanceGoalReviewWorkFlowTypeId: performanceGoalReviewWorkFlowTypeId,
				isPublished: isPublished,
			};
			getTeamReviewUserListDetails(requestParam);
		}
	}, [currentGoalReviewCycle]);

	const getTeamReviewUserListDetails = async (requestPayload: any) => {
		try {
			setLoader(true);
			const response: any = await dispatch(getTeamReviewUserList(requestPayload));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				if (response?.data) {
					const { entity } = response.data;
					setTeamReviewUserListResponse(entity);
					const { reviewEmployeeDetailsResponse, reviewWorkFlowApprovalResponse, teamsReviewHeaderResponse } = entity;
					setTeamReviewUserList(reviewEmployeeDetailsResponse);
				} else {
					setTeamReviewUserListResponse(null);
					setTeamReviewUserList([]);
				}
				setLoader(false);
			} else {
				setLoader(false);
			}
		} catch (error) {}
	};

	return (
		<>
			<Box className='user-assessment-box-area'>
				<Box className='user-assessment-box-area-inner'>
					<Box className='user-assessment-box-area-left'>
						<div className={'assessment-box active enable-box'}>
							<Box className='box-outer-head'>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											5 PENDING
										</Typography>
									</Box>
								</Box>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											2 RECONSIDER
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className={'box-content'}>
								<Typography variant='h5'>
									<span>{t('selfReviewLevel')} </span>
								</Typography>
								<Typography variant='h6'>{t('selfReviewDescriptionText')}</Typography>
							</Box>
						</div>
						<div className={'assessment-box active enable-box'}>
							<Box className='box-outer-head'>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											5 PENDING
										</Typography>
									</Box>
								</Box>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											2 RECONSIDER
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className={'box-content'}>
								<Typography variant='h5'>
									<span>{t('managerReviewLevel')} </span>
								</Typography>
								<Typography variant='h6'>{t('managerReviewDescriptionText')}</Typography>
							</Box>
						</div>
						<div className={'assessment-box active enable-box'}>
							<Box className='box-outer-head'>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											5 PENDING
										</Typography>
									</Box>
								</Box>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											2 RECONSIDER
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className={'box-content'}>
								<Typography variant='h5'>
									<span>{t('skipManagerReviewLabel')} </span>
								</Typography>
								<Typography variant='h6'>{t('skipManagerReviewDescriptionText')}</Typography>
							</Box>
						</div>
						<div className={'assessment-box active enable-box'}>
							<Box className='box-outer-head'>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											5 PENDING
										</Typography>
									</Box>
								</Box>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											2 RECONSIDER
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className={'box-content'}>
								<Typography variant='h5'>
									<span>{t('buHeadReviewLabel')} </span>
								</Typography>
								<Typography variant='h6'>{t('buHeadReviewDescriptionText')}</Typography>
							</Box>
						</div>
						<div className={'assessment-box active enable-box'}>
							<Box className='box-outer-head'>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											5 PENDING
										</Typography>
									</Box>
								</Box>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											2 RECONSIDER
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className={'box-content'}>
								<Typography variant='h5'>
									<span>{t('hrReviewLabel')} </span>
								</Typography>
								<Typography variant='h6'>{t('hrReviewDescriptionText')}</Typography>
							</Box>
						</div>
						<div className={'assessment-box active enable-box'}>
							<Box className='box-outer-head'>
								<Box className='box-head'>
									<Box className='box-head-right'>
										<Typography variant='h5' className='blank-text'>
											5 PUBLISHED
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className={'box-content'}>
								<Typography variant='h5'>
									<span>{t('publishedLabel')} </span>
								</Typography>
								<Typography variant='h6'>{t('publishedDescriptionText')}</Typography>
							</Box>
						</div>
					</Box>
				</Box>
			</Box>

			<Box className='mid-year-review-info'>
				<Typography variant='h6' className='font-weight-normal'>
					<AlertInfoIcon />
					<strong>{t('3 days remaining ')}</strong>
					{t('review period: Mar 1,2023 - Mar 1,2023')}
				</Typography>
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
					{teamReviewUserList.map((users: any, index: any) => (
						<>
							<TableBody>
								<Fragment key={`permission${1}`}>
									<TableRow className={'team-assessment-row'}>
										<TableCell className='user-col1'>
											<Box className='cell-wrap'>
												<Box className='user-img'>
													<Avatar
														className='avatar-default'
														key={`user-icon-${users.employeeId}`}
														src={users.imagePath || ''}
													>
														{getUserName({
															firstName: users.firstName || '',
															lastName: users.lastName || '',
															fullName: users.firstName + ' ' + users.lastName || '',
														})}
													</Avatar>
												</Box>
												<Typography>{users.firstName + ' ' + users.lastName || ''}</Typography>
											</Box>
										</TableCell>
										<TableCell className='user-col2 col-small self-assessment-col'>
											<Box className='cell-wrap'>
												<Typography>
													{users.employeeTeamDetails.length > 0 && users.employeeTeamDetails[0].teamName}
												</Typography>
												<Typography>{users.employeeTeamDetails.length - 1}</Typography>
											</Box>
										</TableCell>
										<TableCell className='user-col3 manage-assessment-col'>
											<Box className='cell-wrap'>
												<Typography>
													{users.selfReviewStatus} {users.selfFinalRatingId > 0 && users.selfFinalRating}
												</Typography>
											</Box>
										</TableCell>
										<TableCell className='user-col3-1 three-sixty-column col-small'>
											<Box className='cell-wrap'>
												<Typography>{users.managerReviewStatus} {users.finalRatingId > 0 && users.finalRating}</Typography>
											</Box>
										</TableCell>

										<TableCell className='user-col4 blue-color-column col-small'>
											<Box className='cell-wrap'>
												<Typography>{users.statusName}</Typography>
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
						</>
					))}
				</Table>
			</TableContainer>
		</>
	);
};
