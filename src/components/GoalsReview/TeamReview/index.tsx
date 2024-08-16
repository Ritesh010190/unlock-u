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
	Popper,
	Paper,
	ClickAwayListener,
	MenuList,
	MenuItem,
	ListItemAvatar,
	ListItemText,
} from '@material-ui/core';
import { getMonthDate, getMonthDateYear, getUserDetails, getUserName } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import {
	CrossIcon,
	DownloadIcon,
	Perform360Icon,
	RecommendedIcon,
	ReportsTooltipIcon,
	SearchIcon,
	SortingIcon,
	TickIcon,
} from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { ConversationIcon } from '../../../config/svg/CommonSvg';
import { getOkrMasterData } from '../../../action/myGoal';
import { getTeamReviewUserList, getGoalAlertConversation } from '../../../action/adminSettings';
import { Enums } from '../../../config/enums';
import { TeamReviewStats } from './TeamReviewStats';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import YetToBeginImage from '../../../images/assessment-yet-to-begin.svg';
import { NoRecord } from '../../Admin/CommonComponent/NoRecord';
import NoDataImg from '../../../images/my-goal-bg.svg';
import LinearLoader from '../../Common/Loader';
import { ReviewConversationsSettings } from '../ReviewConversationsSettings';
import { HeaderTooltip } from '../../Reports/HeaderTooltip';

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
	const [openTeamMenu, setOpenTeamMenu] = useState<boolean>(false);
	const [anchorElTeam, setAnchorElTeam] = useState<HTMLElement | null>(null);
	const [openRecommendPopup, setOpenRecommendPopup] = useState<boolean>(false);
	const [anchorElRecommend, setAnchorElRecommend] = useState<HTMLElement | null>(null);
	const [categorySettingsOpen, setCategorySettingsOpen] = useState<any>({ open: false });
	const [currentTab, setCurrentTab] = useState<string>('');
	const [openReviewApproval, setOpenReviewApproval] = useState<boolean>(false);
	const [anchorElReviewApproval, setAnchorElReviewApproval] = useState<HTMLElement | null>(null);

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
	}, [currentGoalReviewCycle, searchTextArray, isMyActionable, performanceGoalReviewWorkFlowTypeId, isPublished]);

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

	const handleHeaderFilter = (workFlowTypeId: any, published: boolean) => {
		setPerformanceGoalReviewWorkFlowTypeId(workFlowTypeId === performanceGoalReviewWorkFlowTypeId ? 0 : workFlowTypeId);
		setIsPublished(published && isPublished ? false : published);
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

	const handleOpenTeam = (event: any) => {
		setAnchorElTeam(event.currentTarget);
		setOpenTeamMenu(true);
	};
	const handleCloseTeam = (event: any) => {
		setAnchorElTeam(null);
		setOpenTeamMenu(false);
	};
	const handleOpenRecommendPopup = (event: any) => {
		setAnchorElRecommend(event.currentTarget);
		setOpenRecommendPopup(true);
	};
	const handleCloseRecommendPopup = (event: any) => {
		setAnchorElRecommend(null);
		setOpenRecommendPopup(false);
	};

	const handleSettingsDrawerOpen = (event: any, usersDetails: any, tabToOpen?: string) => {
		setCategorySettingsOpen({ open: true, data: usersDetails });
		if (tabToOpen) {
			setCurrentTab(tabToOpen);
		}
	};

	const handleSettingsDrawerClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setCategorySettingsOpen({ open: false, data: '' });
		if (currentTab === 'conversation') {
			//getUserPerformanceGoalsList();
			dispatch(getGoalAlertConversation());
		}
	};

	const handleReviewApprovalOpen = (event: any) => {
		setAnchorElReviewApproval(event.currentTarget);
		setOpenReviewApproval(true);
	};
	const handleReviewApprovalClose = () => {
		setOpenReviewApproval(false);
		setAnchorElReviewApproval(null);
	};

	return (
		<>
			{loader && <LinearLoader />}

			{currentGoalReviewCycle === null ? (
				<Box className='welcome-content goals-review-welcome' id='performance-goals-welcome'>
					<Box textAlign='center' className='pad-container'>
						<Typography variant='h2'>{t('goalsReviewYetToBeginTitle')}</Typography>
						<Typography>{t('goalsReviewYetToBeginSubTitle')}</Typography>
						<AnimatedIcon
							className=''
							width='388'
							type='image/svg+xml'
							alt='WelcomeImage'
							imagePath={YetToBeginImage}
						/>
					</Box>
				</Box>
			) : teamReviewUserListResponse && !teamReviewUserListResponse.isUsersAssigned ? (
				<Box className='welcome-content goals-review-welcome' id='performance-goals-welcome'>
					<Box textAlign='center' className='pad-container'>
						<Typography variant='h2'>{t('teamReviewNoDRAssignedForThisCycleTitle')}</Typography>
						<Typography>{t('teamReviewNoDRAssignedForThisCycleSubTitle')}</Typography>
						<AnimatedIcon
							className=''
							width='388'
							type='image/svg+xml'
							alt='WelcomeImage'
							imagePath={YetToBeginImage}
						/>
					</Box>
				</Box>
			) : (
				<>
					<Box className='goals-review-stats-area' id='goals-team-review-stats-area'>
						<TeamReviewStats
							t={t}
							teamsReviewHeaderResponse={teamsReviewHeaderResponse}
							teamReviewUserListResponse={teamReviewUserListResponse}
							handleHeaderFilter={handleHeaderFilter}
							performanceGoalReviewWorkFlowTypeId={performanceGoalReviewWorkFlowTypeId}
							isPublished={isPublished}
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
										label={`${t('myActionableLevel')} (${teamReviewUserListResponse.myActionableCount})`}
									/>
								</Box>
							</Box>
							<Box className='team-review-listing-header-right'>
								<Box className='user-search'>
									<TextField
										className='search-text-field'
										id='user-src-field'
										placeholder={t('searchNameOrTeam')}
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
							{teamReviewUserList && teamReviewUserList?.length > 0 ? (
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
														onClick={(e) => sortList(e, 'teamName')}
														className={
															sortingData.column === 'teamName' ? `sort-title ${sortingData.order}` : 'sort-title asc'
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
															sortingData.column === 'selfReviewStatus'
																? `sort-title ${sortingData.order}`
																: 'sort-title asc'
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
														onClick={(e) => sortList(e, 'performanceGoalReviewWorkFlowType')}
														className={
															sortingData.column === 'performanceGoalReviewWorkFlowType'
																? `sort-title ${sortingData.order}`
																: 'sort-title asc'
														}
														id={'review-status'}
													>
														<span className='sortable-label'>
															<span className='txt-wrap'>{t('reviewStatusLabel')}</span> <SortingIcon />
														</span>
													</Typography>
													<OKRButton
														className='info-icon-btn'
														id={'my-team-prg-tooltip'}
														icon={<ReportsTooltipIcon />}
														handleClick={handleReviewApprovalOpen}
													/>
													<Popper
														className={`review-status-info-tooltip`}
														open={openReviewApproval}
														anchorEl={anchorElReviewApproval}
														transition
														placement={'bottom-start'}
													>
														<ClickAwayListener onClickAway={handleReviewApprovalClose}>
															<Box className='textarea-expand'>
																<Typography variant='body2'>{t('reviewApprovalsSequence')}</Typography>
																<Box className='review-approval-sequence-list '>
																	{reviewWorkFlowApprovalList &&
																		reviewWorkFlowApprovalList.length &&
																		reviewWorkFlowApprovalList.map((item: any, index: any) => (
																			<Box className='review-approval-sequence'>
																				<Typography className='review-approval-sequence-index'>
																					{item.workFlowName}
																				</Typography>
																			</Box>
																		))}
																</Box>
																<Box className='review-approval-sequence-content'>
																	<Typography variant='body2' className='font-weight-normal'>
																	{t('reviewApprovalsSequenceLineOne')}
																	</Typography>
																	<Typography variant='body2' className='font-weight-normal'>
																	{t('reviewApprovalsSequenceLineTwo')}
																	</Typography>
																</Box>
															</Box>
														</ClickAwayListener>
													</Popper>
													{/* <HeaderTooltip
														infoTooltipClass='review-status-info-tooltip'
														tooltipText={
															<Box className='review-approvals-seq'>
																<Typography variant='body2'>Review Approvals Sequence</Typography>
															</Box>
														}
														btnId={'my-team-prg-tooltip'}
													/> */}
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
																	<Tooltip arrow title={users.teamName}>
																		<Typography>{users.teamName}</Typography>
																	</Tooltip>
																	{users.employeeTeamDetails.length - 1 > 0 && (
																		<Box
																			className='other-teams-chip'
																			aria-owns={openTeamMenu ? 'mouse-over-popover' : undefined}
																			aria-haspopup='true'
																			onMouseOver={handleOpenTeam}
																			onMouseLeave={handleCloseTeam}
																		>
																			<Typography variant='body2'>{users.employeeTeamDetails.length - 1}</Typography>
																			<Popper
																				className='popper-menu-list team-filter-list-menu'
																				transition
																				open={openTeamMenu}
																				anchorEl={anchorElTeam}
																				placement='bottom-start'
																			>
																				<Paper>
																					<ClickAwayListener onClickAway={handleCloseTeam}>
																						<MenuList id={`team-review-team-list-${users?.teamId}`}>
																							{users.employeeTeamDetails.length > 0 &&
																								users.employeeTeamDetails.map((item: any, index: number) => (
																									<>
																										{index > 0 && (
																											<MenuItem key={item?.teamId} id={`team-name-${item?.teamId}`}>
																												<ListItemText
																													primary={
																														<>
																															{item?.teamName && item?.teamName.length > 12 ? (
																																<Tooltip
																																	arrow
																																	title={item?.teamName}
																																	aria-label='Teams'
																																>
																																	<Typography variant='h5' className='team-filter-txt'>
																																		{item?.teamName.substring(0, 25)}...
																																	</Typography>
																																</Tooltip>
																															) : (
																																<Typography>{item?.teamName}</Typography>
																															)}
																														</>
																													}
																												/>
																											</MenuItem>
																										)}
																									</>
																								))}
																						</MenuList>
																					</ClickAwayListener>
																				</Paper>
																			</Popper>
																		</Box>
																	)}
																</Box>
															</TableCell>
															<TableCell className='user-col3'>
																<Box className='cell-wrap'>
																	<Typography
																		className={`font-weight-bold ${
																			users.selfFinalRatingId > 0 ? 'cursor-pointer clickable-text' : ''
																		}`}
																	>
																		{users.selfReviewStatus}
																	</Typography>
																	<Typography variant='body2' className='font-weight-normal'>
																		{users.selfFinalRatingId > 0 && users.selfFinalRating}
																	</Typography>
																</Box>
															</TableCell>
															<TableCell className='user-col4'>
																<Box className='cell-wrap'>
																	{users.managerReviewStatus && (
																		<OKRButton
																			className='btn-link-type1'
																			disabled={users.selfFinalRatingId <= 0}
																			text={users.managerReviewStatus}
																		/>
																	)}
																	{users.finalRatingId > 0 && (
																		<Box className='manager-review-status'>
																			<Typography variant='body2' className='font-weight-normal'>
																				{users.selfFinalRatingId > 0 && users.selfFinalRating}
																			</Typography>
																			<Box
																				className=''
																				aria-owns={openRecommendPopup ? 'mouse-over-popover' : undefined}
																				aria-haspopup='true'
																			>
																				<OKRButton
																					handleClick={handleOpenRecommendPopup}
																					className='recommended-btn'
																					icon={<RecommendedIcon />}
																				/>
																				<Popper
																					className='recommend-popper'
																					transition
																					open={openRecommendPopup}
																					anchorEl={anchorElRecommend}
																					placement='bottom-start'
																				>
																					<Paper>
																						<ClickAwayListener onClickAway={handleCloseRecommendPopup}>
																							<Typography>Test</Typography>
																						</ClickAwayListener>
																					</Paper>
																				</Popper>
																			</Box>
																		</Box>
																	)}
																</Box>
															</TableCell>
															<TableCell className='user-col5'>
																<Box className='cell-wrap'>
																	<Typography variant='body2' className='font-weight-normal'>
																		{users.performanceGoalReviewWorkFlowType}
																	</Typography>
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
																					invisible={!users.isConversationRedDotAlert ? true : false}
																				>
																					<ConversationIcon />
																				</Badge>
																			}
																			title={t('reviewConversation')}
																			handleClick={(event: any) =>
																				handleSettingsDrawerOpen(event, users, 'conversation')
																			}
																		/>
																	</Typography>
																</Box>
															</TableCell>
														</TableRow>
													</Fragment>
												</>
											))}
									</TableBody>
								</Table>
							) : (
								<>
									<NoRecord
										noRecordMessage={t('teamReviewBlankUserListTitle')}
										subHead={t('teamReviewBlankUserListSubTitle')}
										noDataImgWidth={'516'}
										noImg={NoDataImg}
										{...props}
									/>
								</>
							)}
						</TableContainer>
					</Box>
				</>
			)}
			{categorySettingsOpen.open && (
				<ReviewConversationsSettings
					{...props}
					t={t}
					categorySettingsOpen={categorySettingsOpen}
					handleSettingsDrawerClose={handleSettingsDrawerClose}
					selectTab={currentTab}
					teamReviewUserListResponse={teamReviewUserListResponse}
				/>
			)}
		</>
	);
};
