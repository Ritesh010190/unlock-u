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
	Switch,
	TextField,
	InputAdornment,
} from '@material-ui/core';
import { getMonthDate, getMonthDateYear, getUserDetails, getUserName } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import {
	CrossIcon,
	DownloadIcon,
	Perform360Icon,
	SearchIcon,
	SortingIcon,
	TickIcon,
} from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { ConversationIcon } from '../../../config/svg/CommonSvg';
import { getOkrMasterData } from '../../../action/myGoal';
import { getTeamReviewUserList } from '../../../action/adminSettings';
import { Enums } from '../../../config/enums';
import { TeamReviewStats } from './TeamReviewStats';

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
	const [reviewWorkFlowApprovalList, setReviewWorkFlowApprovalList] = useState<any>([]);
	const [teamsReviewHeaderResponse, setTeamsReviewHeaderResponse] = useState<any>(null);
	const [loader, setLoader] = useState<boolean>(false);
	const [searchValue, setSearchValue] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<string>('');
	const [isMyActionable, setIsMyActionable] = useState<boolean>(false);
	const [isPublished, setIsPublished] = useState<boolean>(false);
	const [performanceGoalReviewWorkFlowTypeId, setPerformanceGoalReviewWorkFlowTypeId] = useState<any>(0);
	const [sortingData, setSortingData] = useState<any>({ column: 'firstName', order: 'asc' });
	const [performanceGoalReviewCycleId, setPerformanceGoalReviewCycleId] = useState<number>(0);

	useEffect(() => {
		window.scroll({ top: 0, left: 0, behavior: 'smooth' });
	}, []);

	useEffect(() => {
		if (currentGoalReviewCycle && currentGoalReviewCycle?.performanceGoalReviewCycleId) {
			let performanceGoalReviewCycleId =
				currentGoalReviewCycle && currentGoalReviewCycle.performanceGoalReviewCycleId
					? currentGoalReviewCycle.performanceGoalReviewCycleId
					: 0;

			setPerformanceGoalReviewCycleId(performanceGoalReviewCycleId);
			let requestParam: any = {
				performanceGoalReviewCycleId: performanceGoalReviewCycleId,
				sortingText: sortingData.column,
				order: sortingData.order,
				finder: searchTextArray,
				isMyActionable: isMyActionable,
				performanceGoalReviewWorkFlowTypeId: performanceGoalReviewWorkFlowTypeId,
				isPublished: isPublished,
			};
			getTeamReviewUserListDetails(requestParam);
		}
	}, [currentGoalReviewCycle, searchTextArray, isMyActionable]);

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
					setReviewWorkFlowApprovalList(reviewWorkFlowApprovalResponse);
					setTeamsReviewHeaderResponse(teamsReviewHeaderResponse);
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

	const sortList = (e: any, column: any) => {
		let newSortOrder = 'desc';
		if (column === sortingData.column) {
			newSortOrder = sortingData.order === 'asc' ? 'desc' : 'asc';
		}
		setSortingData({ column: column, order: newSortOrder });
		getTeamReviewUserListDetails({
			performanceGoalReviewCycleId: performanceGoalReviewCycleId,
			sortingText: column,
			order: newSortOrder,
			finder: searchTextArray,
			isMyActionable: isMyActionable,
			performanceGoalReviewWorkFlowTypeId: performanceGoalReviewWorkFlowTypeId,
			isPublished: isPublished,
		});
	};

	const handleIsMyActionableOnly = (e: any) => {
		const { checked } = e?.target;
		setLoader(true);
		setIsMyActionable(checked);
	};

	const handleSearchChange = (e: any) => {
		setSearchValue(e.target.value);
	};

	const searchClicked = (e: any) => {
		if (e.key === 'Enter') {
			if (e.target.value && e.target.value.trim() !== '') {
				handleSearch(e.target.value);
			}
			setSearchValue('');
		}
	};
	const handleSearch = (value: any) => {
		setSearchTextArray(value);
		setLoader(true);
	};

	const clearSearch = () => {
		setSearchTextArray('');
	};

	return (
		<>
			<Box className='goals-review-stats-area' id='goals-team-review-stats-area'>
				{/* <Box className='goals-review-stats-box-area'>
					{teamsReviewHeaderResponse &&
						teamsReviewHeaderResponse?.reviewWorkFlowResponse &&
						teamsReviewHeaderResponse?.reviewWorkFlowResponse.map((review: any, index: any) => (
							<Box className='team-review-box'>
								<Box className='team-review-box-head'>
									<Box className='team-review-status'>
										<Typography variant='h2'>{review?.pendingCount}</Typography>
										<Chip className='lagging-chip' label={'Pending'} />
									</Box>
									<Box className='team-review-status'>
										<Typography variant='h2'>{review?.reconsiderCount}</Typography>
										<Chip className='at-risk-chip' label={'Reconsider'} />
									</Box>
								</Box>
								<Box className={'box-content'}>
									<Typography variant='h5'>
										<span>{review?.workFlowName} </span>
									</Typography>
									<Typography variant='h6' className='font-weight-normal'>
										{review?.workFlowDescription}
									</Typography>
								</Box>
							</Box>
						))}
					<Box className='team-review-box'>
						<Box className='team-review-box-head'>
							<Box className='team-review-status'>
								<Typography variant='h2'>
									{teamsReviewHeaderResponse && teamsReviewHeaderResponse?.publishedCount}
								</Typography>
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
				</Box> */}
				<TeamReviewStats
					t={t}
					teamsReviewHeaderResponse={teamsReviewHeaderResponse}
					teamReviewUserListResponse={teamReviewUserListResponse}
				/>
			</Box>
			<Box className='goal-team-review-area'>
				<Box className='team-review-listing-header'>
					<Box className='team-review-listing-header-left'>
						<Box className='my-actionable-switch'>
							<FormControlLabel
								control={
									<Switch
										id='my-actionable'
										name='myActionable'
										checked={Boolean(isMyActionable)}
										onChange={handleIsMyActionableOnly}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								}
								label={t('myActionableLevel')}
							/>
						</Box>
					</Box>
					<Box className='team-review-listing-header-right'>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={'Search by user'}
								fullWidth
								value={searchValue}
								onChange={(e) => handleSearchChange(e)}
								onKeyDown={(e) => searchClicked(e)}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
							/>
							{searchTextArray && (
								<Box className='user-search-chip'>
									<List>
										<ListItem>
											{searchTextArray.length > 20 ? (
												<Tooltip title={searchTextArray} arrow>
													<Chip
														label={searchTextArray.substring(0, 20) + '...'}
														onDelete={clearSearch}
														deleteIcon={
															<span>
																<CrossIcon />
															</span>
														}
													/>
												</Tooltip>
											) : (
												<Chip
													label={searchTextArray}
													onDelete={clearSearch}
													deleteIcon={
														<span>
															<CrossIcon />
														</span>
													}
												/>
											)}
										</ListItem>
									</List>
								</Box>
							)}
						</Box>
					</Box>
				</Box>
				<TableContainer className='team-review-table-listing'>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell align='center' id={`team-review-col-1`} className='user-col1'>
									<Box className='cell-wrap'>
										<Typography
											onClick={(e) => sortList(e, 'firstName')}
											variant='body2'
											className={
												sortingData.column === 'firstName' ? `sort-title ${sortingData.order}` : 'sort-title asc'
											}
											id={'name'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('nameLabel')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-review-col-2`} className='user-col2'>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											onClick={(e) => sortList(e, 'employeeTeamDetails.teamName')}
											className={
												sortingData.column === 'employeeTeamDetails.teamName'
													? `sort-title ${sortingData.order}`
													: 'sort-title asc'
											}
											id={'team'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('teamLabel')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-review-col-3`} className='user-col3'>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											onClick={(e) => sortList(e, 'selfReviewStatus')}
											className={
												sortingData.column === 'selfReviewStatus' ? `sort-title ${sortingData.order}` : 'sort-title asc'
											}
											id={'self-review'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('selfReviewLevel')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-review-col-4`} className='user-col4'>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											onClick={(e) => sortList(e, 'statusName')}
											className={
												sortingData.column === 'statusName' ? `sort-title ${sortingData.order}` : 'sort-title asc'
											}
											id={'manager-review'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('managerReviewLevel')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-review-col-5`} className='user-col5'>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											onClick={(e) => sortList(e, 'managerReviewStatus')}
											className={
												sortingData.column === 'managerReviewStatus'
													? `sort-title ${sortingData.order}`
													: 'sort-title asc'
											}
											id={'review-status'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('reviewStatusLabel')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-review-col-6`} className='user-col6'></TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{teamReviewUserList &&
								teamReviewUserList.map((users: any, index: any) => (
									<>
										<Fragment key={`permission${1}`}>
											<TableRow className={'team-review-table-row'}>
												<TableCell className='user-col1'>
													<Box className='cell-wrap'>
														<Box className='user-info v-center'>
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
															<Box className='user-info-details'>
																<Tooltip arrow title={users.firstName + ' ' + users.lastName}>
																	<Typography>{users.firstName + ' ' + users.lastName || ''}</Typography>
																</Tooltip>
															</Box>
														</Box>
													</Box>
												</TableCell>
												<TableCell className='user-col2'>
													<Box className='cell-wrap'>
														<Tooltip
															arrow
															title={users.employeeTeamDetails.length > 0 && users.employeeTeamDetails[0].teamName}
														>
															<Typography>
																{users.employeeTeamDetails.length > 0 && users.employeeTeamDetails[0].teamName}
															</Typography>
														</Tooltip>
														{/* <Typography>{users.employeeTeamDetails.length - 1}</Typography> */}
													</Box>
												</TableCell>
												<TableCell className='user-col3'>
													<Box className='cell-wrap'>
														{/* Add cursor pointer clickable-text class when text is clickable */}
														<Typography className='cursor-pointer clickable-text font-weight-bold'>
															{users.selfReviewStatus}
														</Typography>
														<Typography variant='body2' className='font-weight-normal'>
															{users.selfFinalRatingId > 0 && users.selfFinalRating}
														</Typography>
													</Box>
												</TableCell>
												<TableCell className='user-col4'>
													<Box className='cell-wrap'>
														<Typography>
															{users.managerReviewStatus} {users.finalRatingId > 0 && users.finalRating}
														</Typography>
													</Box>
												</TableCell>
												<TableCell className='user-col5'>
													<Box className='cell-wrap'>
														<Typography>{users.PerformanceGoalReviewWorkFlowType}</Typography>
														<Box className='team-review-status'>
															<Chip className='lagging-chip' label={users.statusName} />
														</Box>
													</Box>
												</TableCell>

												<TableCell className='user-col6'>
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
									</>
								))}
							<TableRow className={'team-review-table-row'}>
								<TableCell className='user-col1'>
									<Box className='cell-wrap'>
										<Box className='user-info v-center'>
											<Box className='user-img'>
												<Avatar className='avatar-default'>RS</Avatar>
											</Box>
											<Box className='user-info-details'>
												<Tooltip arrow title={'Ritesh Shrivastava'}>
													<Typography>Ritesh Shrivastava</Typography>
												</Tooltip>
											</Box>
										</Box>
									</Box>
								</TableCell>
								<TableCell className='user-col2'>
									<Box className='cell-wrap'>
										<Tooltip arrow title={'Infopro Learning'}>
											<Typography>Infopro Learning</Typography>
										</Tooltip>
										<Box className='other-teams-chip'>
											<Typography variant='body2'>{100}</Typography>
										</Box>
									</Box>
								</TableCell>
								<TableCell className='user-col3'>
									<Box className='cell-wrap'>
										{/* Add cursor pointer clickable-text class when text is clickable */}
										<Typography className='cursor-pointer clickable-text font-weight-bold'>Done</Typography>
										<Typography variant='body2' className='font-weight-normal'>
											Outstanding
										</Typography>
									</Box>
								</TableCell>
								<TableCell className='user-col4'>
									<Box className='cell-wrap'>
										<OKRButton className='btn-link' text={'Give Review'} />
									</Box>
								</TableCell>
								<TableCell className='user-col5'>
									<Box className='cell-wrap'>
										<Typography variant='body2' className='font-weight-normal'>
											Manager
										</Typography>
										<Box className='team-review-status'>
											<Chip className='lagging-chip' label={'Pending'} />
										</Box>
									</Box>
								</TableCell>
								<TableCell className='user-col6'>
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
						</TableBody>
					</Table>
				</TableContainer>
			</Box>
		</>
	);
};
