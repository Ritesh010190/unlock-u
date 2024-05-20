import React, { Fragment, useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	Grow,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { AddIconSvg, AlertInfoIcon } from '../../../config/svg/CommonSvg';
import { CategoryColoredIcon, GoalsCycleColoredIcon } from '../../../config/svg/MyGoalSvg';
import { getPerformanceGoalTeamDetails } from '../../../action/adminSettings';
import { useDispatch, useSelector } from 'react-redux';
import { Enums } from '../../../config/enums';
import { getRandomBackgroundColor, getRandomColor, getUserDetails, getUserName } from '../../../config/utils';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { PerformanceGoals } from '..';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import WelcomeImage from '../../../images/my-goal-bg.svg';
import { setPerformanceGoalForRedirection } from '../../../action/common';
import { CalendarColoredIcon } from '../../../config/svg/CommonSvgIcon';
import { CommonFilters } from '../../PerformanceDevelopment/Common/CommonFilters';
import { GoalDrFilters } from '../CommonGoal/GoalDrFilters';

export const PerformanceTeamGoals: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const userDetail = getUserDetails();
	const [loader, setLoader] = useState<boolean>(false);
	const [performanceGoalTeamDetails, setPerformanceGoalTeamDetails] = useState<any>({});
	const [openOtherTeams, setOpenOtherTeams] = useState<boolean>(false);
	const [drUserData, setDrUserData] = useState<any>({});
	const [anchorElTeam, setAnchorElTeam] = useState<HTMLElement | null>(null);
	const { performanceGoalCycle } = useSelector((state: any) => state?.adminSettingReducer);
	const [currentUserTeams, setCurrentUserTeams] = useState<any>(0);
	const { redirectedPerformanceGoalDetails } = useSelector((state: any) => state.commonReducer);
	const [searchValue, setSearchValue] = useState('');
	let defaultFinalSettings = {
		...{
			resolvedStatus: [],
			status: [],
			start: [],
			filterData: [],
			timeframe: [],
		},
	};
	const [finalFilterCondition, setFinalFilterCondition] = useState<any>(defaultFinalSettings);
	const [noRecords, setNoRecords] = useState<boolean>(false);
	const [selectedFilterDateRange, setSelectedFilterDateRange] = useState<any>(null);
	const [feedbackFiltersList, setFeedbackFiltersList] = useState<any>({
		NotSet : 0,
        Draft : 1,    
        ApprovalPending : 2,
        Reconsider : 3,      
        Approved : 4
	});
	const [feedbackFilters, setFeedbackFilters] = useState<any>({});
	useEffect(() => {
		if (redirectedPerformanceGoalDetails) {
			setTimeout(() => {
				dispatch(setPerformanceGoalForRedirection(null));
			}, 10000);
		}
	}, []);

	useEffect(() => {
		//notification redirection for team details
		if (redirectedPerformanceGoalDetails && performanceGoalTeamDetails) {
			const { tabId, cycleId, employeeId, categoryId, conversationId, conversationsReplyId } =
				redirectedPerformanceGoalDetails || {};
			if (employeeId) {
				const directReportsDetails = performanceGoalTeamDetails?.directReporteeDetails?.find(
					(item: any) => item.employeeId === employeeId
				);

				if (directReportsDetails) {
					navigateToUserForm(directReportsDetails);
				}
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [redirectedPerformanceGoalDetails, performanceGoalTeamDetails]);

	useEffect(() => {
		if (performanceGoalCycle && performanceGoalCycle.performanceGoalCycleId) {
			getUserPerformanceGoalTeamDetails();
		}
	}, [performanceGoalCycle]);

	const getUserPerformanceGoalTeamDetails = async () => {
		try {
			setLoader(true);
			let requestParam: any = {
				search: [],
				statusId: [],
			};
			const response: any = await dispatch(getPerformanceGoalTeamDetails(requestParam));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setPerformanceGoalTeamDetails(response?.data.entity);
				setLoader(false);
			} else {
				setLoader(false);
			}
		} catch (error) {}
	};

	const handleOpenOtherTeams = (event: any, allUsers: any) => {
		setAnchorElTeam(event.currentTarget);
		setOpenOtherTeams(true);
		setCurrentUserTeams(allUsers);
	};
	const handleCloseOtherTeams = () => {
		setAnchorElTeam(null);
		setOpenOtherTeams(false);
		setCurrentUserTeams(0);
	};

	const scrollIntoView = () => {
		setTimeout(() => {
			const selectedEl = document.getElementById(`user-goal-section-head-id`);
			if (selectedEl) {
				selectedEl.scrollIntoView({
					behavior: 'smooth',
					block: 'nearest',
					inline: 'start',
				});
			}
		}, 500);
	};
	const navigateToUserForm = (userData: any) => {
		setDrUserData(userData);
		scrollIntoView();
	};

	const backClicked = () => {
		setDrUserData({});
		scrollIntoView();
		getUserPerformanceGoalTeamDetails();
	};
	const handleSearchText = (searchText: any) => {
		//perform search
		//dispatch(reloadFeedbackList(true));
	};
	const applyFilter = (filterData: any) => {
		setFinalFilterCondition(filterData);
		//dispatch(reloadFeedbackList(true));
	};

	const applyDateFilter = (range: any) => {
		setSelectedFilterDateRange(range);
		//dispatch(reloadFeedbackList(true));
	};
	return (
		<>
			<Box className='pip-area'>
				<Box className='pip-header-area'>
					{' '}
					<Box className='pip-header-left'></Box>
						<Box className='pip-header-right'>
							<GoalDrFilters
								{...props}
								searchValue={searchValue}
								setSearchValue={setSearchValue}
								defaultFinalSettings={defaultFinalSettings}
								finalFilterCondition={finalFilterCondition}
								setFinalFilterCondition={applyFilter}
								handleSearchText={handleSearchText}
								setSelectedFilterDateRange={applyDateFilter}
								selectedFilterDateRange={selectedFilterDateRange}
								minDateValue={new Date(new Date().setFullYear(new Date().getFullYear() - 10))}
								maxDateValue={new Date(new Date().setFullYear(new Date().getFullYear() + 10))}
								defaultLocalSettings={defaultFinalSettings}
								pipFiltersList={feedbackFiltersList}
								type={'feedback'}
							/>
						
					</Box>
				</Box>
			</Box>
			{!drUserData.employeeId ? (
				<Box className='performance-team-goals'>
					<Box className='user-goal-section-head'>
						<Box className='user-goal-section-head-left'>
							{performanceGoalTeamDetails?.directReporteeDetails &&
								performanceGoalTeamDetails.directReporteeDetails.length > 0 &&
								performanceGoalTeamDetails.isAlertMessageVisible && (
									<Box className='goals-remaining-days'>
										<AlertInfoIcon />
										<Typography variant='h6'>{performanceGoalTeamDetails.alterMessage}</Typography>
									</Box>
								)}
						</Box>
						<Box className='user-goal-section-head-right'></Box>
					</Box>
					<Box className='user-goals-section-content'>
						{performanceGoalTeamDetails?.directReporteeDetails &&
						performanceGoalTeamDetails?.directReporteeDetails.length ? (
							<Box className='team-goals-card-area'>
								{performanceGoalTeamDetails?.directReporteeDetails &&
								performanceGoalTeamDetails?.directReporteeDetails.length ? (
									performanceGoalTeamDetails?.directReporteeDetails?.map((directReporteeDetail: any) => (
										<>
											<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
												<Box
													className={`team-goals-card ${
														directReporteeDetail?.status === Enums.ZERO ? 'cursor-default' : ''
													}`}
													onClick={() => {
														if (
															directReporteeDetail.status === Enums.TWO ||
															directReporteeDetail.status === Enums.THREE ||
															directReporteeDetail.status === Enums.FOUR
														) {
															navigateToUserForm(directReporteeDetail);
														}
													}}
												>
													<Box className='team-goals-card-top'>
														<Box className='user-info v-center'>
															<Box className='user-img'>
																{directReporteeDetail?.imagePath ? (
																	<Avatar
																		className='avatar-default'
																		alt={`${directReporteeDetail?.firstName} ${directReporteeDetail?.lastName}`}
																		src={directReporteeDetail?.imagePath}
																	/>
																) : (
																	<Avatar className='avatar-default'>
																		{getUserName({
																			firstName: directReporteeDetail?.firstName,
																			lastName: directReporteeDetail?.lastName,
																			fullName: directReporteeDetail?.fullname,
																		})}
																	</Avatar>
																)}
															</Box>
															<Box className='user-info-details'>
																<Box className='user-info-label'>
																	<Typography
																		variant='h4'
																		className='font-weight-normal'
																	>{`${directReporteeDetail?.fullName}`}</Typography>
																</Box>
															</Box>
														</Box>

														<Box className='team-goals-status'>
															<AlertInfoIcon />
															{directReporteeDetail?.statusName && (
																<Chip
																	className={
																		directReporteeDetail?.status === Enums.ZERO
																			? 'default-grey-chip'
																			: directReporteeDetail?.status === Enums.ONE
																			? 'draft-chip'
																			: directReporteeDetail?.status === Enums.TWO
																			? 'lagging-chip'
																			: directReporteeDetail?.status === Enums.THREE
																			? 'default-grey-chip'
																			: directReporteeDetail?.status === Enums.FOUR
																			? 'on-track-chip'
																			: ''
																	}
																	label={directReporteeDetail?.statusName}
																/>
															)}
														</Box>
													</Box>
													<Box className='team-goals-card-mid'>
														<Box className='category-duration'>
															<CalendarColoredIcon />
															<Typography variant='h6'>Jan 1, 2024 - Mar 31, 2024</Typography>
														</Box>
														{directReporteeDetail?.categorieCount && (
															<Box className='category-count'>
																<CategoryColoredIcon />
																<Typography variant='h6'>
																	{`${directReporteeDetail?.categorieCount} ${t('categoriesLabel')}`}
																</Typography>
															</Box>
														)}
														{directReporteeDetail?.goalCount && (
															<Box className='goals-count'>
																<GoalsCycleColoredIcon />
																<Typography variant='h6'>
																	{`${directReporteeDetail?.goalCount} ${t('goalsLabel')}`}
																</Typography>
															</Box>
														)}
													</Box>
													{/* <Box className='team-goals-card-bottom'>
														{directReporteeDetail?.teamDetails &&
															directReporteeDetail?.teamDetails.length &&
															directReporteeDetail?.teamDetails.slice(0, 3).map((teamDetail: any, index: any) => (
																<Chip
																	style={{
																		backgroundColor: getRandomBackgroundColor(teamDetail?.backGroundColorCode),
																		color: getRandomBackgroundColor(teamDetail?.colorcode),
																	}}
																	className='user-team-chip'
																	id={`user-team-chip-${index}`}
																	avatar={
																		teamDetail?.logoImagePath ? (
																			<Avatar
																				className='avatar-default'
																				alt={teamDetail?.teamName}
																				src={teamDetail?.logoImagePath}
																			/>
																		) : (
																			<Avatar
																				style={{
																					backgroundColor: getRandomBackgroundColor(teamDetail?.backGroundColorCode),
																					color: getRandomBackgroundColor(teamDetail?.colorcode),
																				}}
																			>
																				{getUserName({
																					firstName: '',
																					lastName: '',
																					fullName: teamDetail?.teamName,
																				})}
																			</Avatar>
																		)
																	}
																	label={
																		teamDetail?.teamName?.length > 10 ? (
																			<Tooltip title={teamDetail?.teamName} arrow>
																				<span>{teamDetail?.teamName.substring(0, 10)}...</span>
																			</Tooltip>
																		) : (
																			teamDetail?.teamName
																		)
																	}
																/>
															))}
														{directReporteeDetail?.teamDetails.length > 3 && (
															<Box
																className='other-user-team-chip'
																aria-owns={openOtherTeams ? 'mouse-over-popover' : undefined}
																aria-haspopup='true'
																onMouseOver={(e: any) => handleOpenOtherTeams(e, directReporteeDetail?.teamDetails)}
																onMouseLeave={handleCloseOtherTeams}
															>
																<Typography variant='body2'>{directReporteeDetail?.teamDetails.length - 3}</Typography>
																<Popper
																	className='popper-menu-list team-filter-list-menu'
																	transition
																	open={openOtherTeams && directReporteeDetail?.teamDetails === currentUserTeams}
																	anchorEl={anchorElTeam}
																	placement='bottom-start'
																>
																	<Paper>
																		<ClickAwayListener onClickAway={handleCloseOtherTeams}>
																			<MenuList id='direct-report-team-list'>
																				{directReporteeDetail?.teamDetails.slice(3).map((item: any) => (
																					<>
																						<MenuItem key={item?.teamId} id={`team-name-${item?.teamId}`}>
																							<ListItemAvatar>
																								<Avatar
																									className='team-avatar-small'
																									style={{
																										backgroundColor: getRandomBackgroundColor(
																											item?.backGroundColorCode
																										),
																										color: getRandomBackgroundColor(item?.colorCode),
																									}}
																									//src={team?.imagePath}
																								>
																									{getUserName({
																										firstName: '',
																										lastName: '',
																										fullName: item?.teamName,
																									})}
																								</Avatar>
																							</ListItemAvatar>
																							<ListItemText
																								primary={
																									<Typography variant='h5' className='team-filter-txt'>
																										{item?.teamName && item?.teamName.length > 12 ? (
																											<Tooltip arrow title={item?.teamName} aria-label='Teams'>
																												<Typography>{item?.teamName.substring(0, 12)}...</Typography>
																											</Tooltip>
																										) : (
																											<Typography>{item?.teamName}</Typography>
																										)}
																									</Typography>
																								}
																							/>
																						</MenuItem>
																					</>
																				))}
																			</MenuList>
																		</ClickAwayListener>
																	</Paper>
																</Popper>
															</Box>
														)}
													</Box> */}
												</Box>
											</Grow>
										</>
									))
								) : (
									<></>
								)}
							</Box>
						) : loader ? (
							<Box className='loading-center-global'>
								<Typography>Loading...</Typography>
							</Box>
						) : (
							<Box className='welcome-content performance-goals-welcome' id='performance-goals-welcome'>
								<Box textAlign='center' className='pad-container'>
									<Typography variant='h2'>{t('teamDirectReportNoData1')}</Typography>
									<Typography>{t('teamDirectReportNoData2')}</Typography>
									<AnimatedIcon
										className=''
										width='516'
										type='image/svg+xml'
										alt='WelcomeImage'
										imagePath={WelcomeImage}
									/>
								</Box>
							</Box>
						)}
					</Box>
				</Box>
			) : (
				<Box className='pad-container' id='pad-container-id'>
					<PerformanceGoals {...props} fromTeamDetails={true} drUserData={drUserData} backClicked={backClicked} />
					{drUserData.status === 4 && <></>}
				</Box>
			)}
		</>
	);
};
