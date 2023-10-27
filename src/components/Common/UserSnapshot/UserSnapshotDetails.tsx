// UserSnapshotDetails.tsx
import { Avatar, Box, Chip, ClickAwayListener, Collapse, Popper, Tab, Tabs, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import { OkrSnapshotProgressChart } from './OkrSnapshotProgressChart';
import { StatusChart } from './StatusChart';
import { PerformanceChart } from './PerformanceChart';
import { TaskProgressChart } from './TaskProgressChart';
import { CheckInCoverageChart } from './CheckInCoverageChart';
import '../../../styles/pages/userPerformanceSnapshot.scss';
import { getUserName } from '../../../config/utils';
import { OKRButton } from '../OKRButton';
import { HighPriorityIcon, LowPriorityIcon, MediumPriorityIcon } from '../../../config/svg/CommonSvg';
import { CalanderColorIcon, CrossIcon, ReportsTooltipIcon } from '../../../config/svg/CommonSvgIcon';
import NotesImg from '../../../images/no-found-notes.svg';
import { ProgressTabPanel, ReflectionsTabs } from './ReflectionsTabs';
import { AnimatedIcon } from '../AnimatedIcon';
import { HeaderTooltip } from '../../Reports/HeaderTooltip';
import { FeedbackTile } from './FeedbackTile';
import {
	DirectReportsIcon,
	GiveFeedbackIcon,
	RequestOneOnOneIcon2,
	ViewFeedback,
} from '../../../config/svg/PersonalFeedbackSvg';
import { useDispatch } from 'react-redux';
import { getEngagement, getFeedbackDetails, getOkrProgressStatusAndPerformance } from '../../../action/common';
import { Enums } from '../../../config/enums';

export const UserSnapshotDetails = (props: any) => {
	const { selectedUser, performanceCycle, isTeamAssessment, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const Local_Feedback_Entity = {
		userDirectReportees: [
			{
				firstName: 'Dasharath',
				lastName: 'Yadav',
				emailId: 'dasharath.yadav@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Dasharath Yadav',
			},
			{
				firstName: 'Farhan',
				lastName: 'Patel',
				emailId: 'farhan.patel@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Farhan Patel',
			},
			{
				firstName: 'Hadi',
				lastName: 'Curtay',
				emailId: 'hadi.curtay@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Hadi Curtay',
			},
			{
				firstName: 'Juilee',
				lastName: 'Kadam',
				emailId: 'juilee.kadam@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Juilee Kadam',
			},
			{
				firstName: 'Nikita',
				lastName: 'Pawar',
				emailId: 'nikita.pawar@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Nikita Pawar',
			},
			{
				firstName: 'Priya',
				lastName: 'Dsilva',
				emailId: 'priya.dsilva@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Priya Dsilva',
			},
			{
				firstName: 'Ramesh',
				lastName: 'Dabhi',
				emailId: 'ramesh.dabhi@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Ramesh Dabhi',
			},
			{
				firstName: 'shiv.kumar',
				lastName: '.',
				emailId: 'shiv.kumar@unlockokr.com',
				imagePath: null,
				fullName: 'shiv.kumar .',
			},
			{
				firstName: 'Sunil',
				lastName: 'Raulo',
				emailId: 'sunil.raulo@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Sunil Raulo',
			},
			{
				firstName: 'Sunny',
				lastName: 'Sharma',
				emailId: 'sunny.sharma@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Sunny Sharma',
			},
			{
				firstName: 'Vikas',
				lastName: 'Srivastava',
				emailId: 'vikas.srivastava@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Vikas Srivastava',
			},
			{
				firstName: 'Wilma',
				lastName: 'Lasrado',
				emailId: 'wilma.lasrado@msdnincsysinc.onmicrosoft.com',
				imagePath: null,
				fullName: 'Wilma Lasrado',
			},
		],
		feedbackReceived: {
			totalFeedbackReceivedCount: 1,
			feedbackReceivedFromDirectReportees: 1,
		},
		feedbackGiven: {
			totalFeedbackGivenCount: 2,
			feedbackGivenFromDirectReportees: 1,
		},
		feedbackAddressed: {
			totalFeedbackAddressedPendingCount: 0,
			totalFeedbackAddressedCount: 1,
			feedbackAddressedFromDirectReportees: 1,
		},
		oneToOneConducted: {
			totalOneToOneConductedCount: 2,
			oneToOneConductedFromDirectReportees: 2,
		},
		praiseReceived: {
			totalPraisedReceivedCount: 1,
			totalPraisedReceivedWithBadgesCount: 0,
			praisedReceivedFromDirectReportees: 0,
			praisedReceivedWithBadgesFromDirectReportees: 0,
		},
	};
	const Local_Engage_Entity = {
		performanceSnapshotCheckInResponse: {
			totalWeekCount: 24,
			checkInCompletionCount: 12,
			checkInCompletionPercentage: 50,
			checkInWeeklyDatesResponse: [
				{
					startDate: '2023-10-27T07:26:05.87',
					endDate: '2023-10-27T07:26:05.87',
					displayDate: '',
					checkInStatus: 1,
					checkInStatusDetails: '',
					reflections: '',
				},
			],
		},
		performanceSnapshotTaskResponse: {
			totalTaskCount: 218,
			taskCompletionCount: 39,
			taskCompletionPercentage: 17.89,
			lowPriorityTaskCompletionCount: 27,
			mediumPriorityTaskCompletionCount: 5,
			highPriorityTaskCompletionCount: 7,
		},
	};
	const [startComponentDetails, setStartComponentDetails] = useState<any>(null);
	const [middleComponentDetails, setMiddleComponentDetails] = useState<any>(null);
	const [lastComponentDetails, setLastComponentDetails] = useState<any>(null);
	const [tabSelected, setTabSelected] = useState<number>(0);
	const [showReflections, setShowReflections] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);

	useEffect(() => {
		setLoader(true);
		setStartComponentDetails(null);
		setMiddleComponentDetails(null);
		setLastComponentDetails(null);
		getSnapshotOkrProgressStatusAndPerformanceData();

		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	console.log(selectedUser, performanceCycle, isTeamAssessment);
	console.log('startComponentDetails ===>', startComponentDetails);
	console.log('middleComponentDetails ===>', middleComponentDetails);
	console.log('lastComponentDetails ===>', lastComponentDetails);

	// Get First Section Data
	const getSnapshotOkrProgressStatusAndPerformanceData = async () => {
		try {
			if (selectedUser && selectedUser?.employeeId) {
				const requestParam = `employeeId=${selectedUser.employeeId}`;
				const response: any = await dispatch(getOkrProgressStatusAndPerformance(requestParam));
				if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
					const { entity } = response.data;
					console.log('getSnapshotOkrProgressStatusAndPerformanceData ===> ', entity);
					setStartComponentDetails(entity);
				} else {
					console.error('Something went wrong!');
					setStartComponentDetails(null);
				}
				getSnapshotEngagementData();
			}
		} catch (error) {
			setStartComponentDetails(null);
			getSnapshotEngagementData();
			console.error(error);
		}
	};
	// Get Middle Section Data
	const getSnapshotEngagementData = async () => {
		try {
			if (selectedUser && selectedUser?.employeeId) {
				const requestParam = `employeeId=${selectedUser.employeeId}`;
				const response: any = await dispatch(getEngagement(requestParam));
				if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
					const { entity } = response.data;
					console.log('getSnapshotEngagementData ===> ', entity);
					setMiddleComponentDetails(entity);
				} else {
					console.error('Something went wrong!');
					setMiddleComponentDetails(Local_Engage_Entity);
				}
			}
			getSnapshotFeedbackData();
		} catch (error) {
			setMiddleComponentDetails(Local_Engage_Entity);
			getSnapshotFeedbackData();
			console.error(error);
		}
	};
	// Get Last Section Data
	const getSnapshotFeedbackData = async () => {
		try {
			if (selectedUser && selectedUser?.employeeId) {
				const requestParam = `employeeId=${selectedUser.employeeId}`;
				const response: any = await dispatch(getFeedbackDetails(requestParam));
				if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
					const { entity } = response.data;
					console.log('getSnapshotFeedbackData ===> ', entity);
					setLastComponentDetails(entity);
				} else {
					console.error('Something went wrong!');
					setLastComponentDetails(Local_Feedback_Entity);
				}
			}
			setLoader(false);
		} catch (error) {
			setLastComponentDetails(Local_Feedback_Entity);
			setLoader(false);
			console.error(error);
		}
	};

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleShowReflectionsClick = (e: any) => {
		setShowReflections(true);
	};
	const handleHideReflectionsClick = (e: any) => {
		setShowReflections(false);
	};

	return (
		<>
			<Tabs className='okr-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={t('performanceTextLabel')} value={0} />
			</Tabs>
			<Box className='drawer-tabs-panel user-snapshot-content-panel'>
				<Box className='user-snapshot-drawer-content drawer-form-fields'>
					<Box className='snapshot-user-info drawer-horizontal-space'>
						<Box className='snapshot-user-details'>
							<Box className='user-img'>
								{Boolean(selectedUser?.imagePath) ? (
									<Avatar alt={`${selectedUser?.firstName} ${selectedUser?.lastName}`} src={selectedUser?.imagePath} />
								) : (
									<Avatar>{getUserName(selectedUser)}</Avatar>
								)}
							</Box>
							<Typography variant='h4'>
								{selectedUser?.firstName || ''} {selectedUser?.lastName || ''}
							</Typography>
						</Box>
					</Box>
					<Box className='drawer-blue-bg-full'>
						<Box>
							<OkrSnapshotProgressChart />
							<StatusChart />
						</Box>
						<Box className='progress-chart-section '>
							{/* Progress Chart Box */}
							<Box className='progress-chart-tile'>
								<Typography variant='h5'>{t('performanceScoreText')}</Typography>
								<Box className='progress-chart-content'>
									<PerformanceChart />
									<Typography variant='h6'>
										<Chip className='default-gray-chip' label={'Excellent'} />
									</Typography>
								</Box>
								<Box className='progress-bottom'>
									<Typography variant='h6'>{t('assessmentPeriodText')}</Typography>
									<Box className='duration-text'>
										<Typography variant='body2'>
											<CalanderColorIcon /> July 1, 2023 - Sept 30, 2023
										</Typography>
									</Box>
								</Box>
							</Box>
							{/* Check-in Chart Box */}
							<Box className='progress-chart-tile'>
								<Typography variant='h5'>{t('checkinCoverage')}</Typography>
								<Box className='progress-chart-content'>
									<CheckInCoverageChart
										chartData={middleComponentDetails?.performanceSnapshotCheckInResponse || null}
									/>
									<Typography variant='h6'>{`${
										middleComponentDetails?.performanceSnapshotCheckInResponse?.checkInCompletionPercentage ||
										Enums.ZERO
									}% of last ${
										middleComponentDetails?.performanceSnapshotCheckInResponse?.totalWeekCount || Enums.ZERO
									} weeks done`}</Typography>
								</Box>
								<Box className='progress-bottom'>
									<Typography variant='h6'>{t('reflectionsText')}</Typography>
									<Box className='duration-text'>
										<Typography variant='body2'>
											<CalanderColorIcon /> Last 3 weeks
										</Typography>
										<OKRButton
											text={t('viewCourse')}
											className='btn-small-text'
											handleClick={handleShowReflectionsClick}
										/>
									</Box>
								</Box>
							</Box>
							{/* Task Progress Box */}
							<Box className='progress-chart-tile'>
								<Typography variant='h5'>{t('tasksProgress')}</Typography>
								<Box className='progress-chart-content'>
									<TaskProgressChart chartData={middleComponentDetails?.performanceSnapshotTaskResponse || null} />
									<Typography variant='h6'>
										{`${
											middleComponentDetails?.performanceSnapshotTaskResponse?.taskCompletionPercentage || Enums.ZERO
										}% of ${
											middleComponentDetails?.performanceSnapshotTaskResponse?.totalTaskCount || Enums.ZERO
										}	 tasks completed`}
										<Box className='info-link'>
											<OKRButton icon={<ReportsTooltipIcon />} handleClick={handleOpen} />
											<Popper
												className={'role-description-popup white-tooltip'}
												open={open}
												anchorEl={anchorEl}
												transition
												placement={'bottom-start'}
												modifiers={{
													flip: {
														enabled: false, // true by default
													},
												}}
											>
												<ClickAwayListener onClickAway={handleClose}>
													<Box className='textarea-expand'>
														<Typography>
															Task without due date
															<br /> are not considered
														</Typography>
													</Box>
												</ClickAwayListener>
											</Popper>
										</Box>
									</Typography>
								</Box>
								<Box className='progress-bottom'>
									<Typography variant='h6'>{t('completedBeforeText')}</Typography>
									<Box className='priority-text'>
										<Typography className='low-priority'>
											<LowPriorityIcon />
											{middleComponentDetails?.performanceSnapshotTaskResponse?.lowPriorityTaskCompletionCount ||
												Enums.ZERO}
										</Typography>
										<Typography className='medium-priority'>
											<MediumPriorityIcon />
											{middleComponentDetails?.performanceSnapshotTaskResponse?.mediumPriorityTaskCompletionCount ||
												Enums.ZERO}
										</Typography>
										<Typography className='high-priority'>
											<HighPriorityIcon />
											{middleComponentDetails?.performanceSnapshotTaskResponse?.highPriorityTaskCompletionCount ||
												Enums.ZERO}
										</Typography>
									</Box>
								</Box>
							</Box>
						</Box>
						<Collapse in={showReflections}>
							<Box className='progress-reflection-popup'>
								{middleComponentDetails?.performanceSnapshotCheckInResponse?.checkInWeeklyDatesResponse &&
								middleComponentDetails?.performanceSnapshotCheckInResponse?.checkInWeeklyDatesResponse?.length ? (
									<>
										<Box className='popup-head'>
											<Box className='popup-title'>
												<Typography variant='body2'>Reflections</Typography>
												<OKRButton
													icon={<CrossIcon />}
													className='cross-btn'
													handleClick={handleHideReflectionsClick}
												/>
											</Box>
											<ReflectionsTabs
												{...props}
												tabSelected={tabSelected}
												setTabSelected={setTabSelected}
												tabDetails={
													middleComponentDetails.performanceSnapshotCheckInResponse.checkInWeeklyDatesResponse
												}
											/>
										</Box>
										<Box className='popup-content'>
											{middleComponentDetails.performanceSnapshotCheckInResponse.checkInWeeklyDatesResponse?.map(
												(tabData: any, indexVal: number) => {
													return (
														<ProgressTabPanel value={tabSelected} index={indexVal}>
															{tabData?.reflections ? (
																<Typography>
																	This week, I focused on aligning the OKR with user-centered design principles,
																	ensuring a seamless user experience. I also delved into interactive learning modules
																	for product designs, emphasizing intuitive interfaces. Going forward, I plan to
																	integrate user feedback more effectively for enhanced product development.
																</Typography>
															) : (
																<Box className='not-found'>
																	<AnimatedIcon
																		className='no-task-image'
																		width='100x'
																		type='image/svg+xml'
																		alt={t('noContent')}
																		imagePath={NotesImg}
																	/>
																	<Box className='right-not-found'>
																		<Typography variant='body2'>No Reflection this week</Typography>
																		<Typography variant='body2' className='font-weight-normal'>
																			No achievements or roadblocks added by user for this week.
																		</Typography>
																	</Box>
																</Box>
															)}
														</ProgressTabPanel>
													);
												}
											)}
											{/* <ProgressTabPanel value={tabSelected} index={0}>
												<Typography>
													This week, I focused on aligning the OKR with user-centered design principles, ensuring a
													seamless user experience. I also delved into interactive learning modules for product designs,
													emphasizing intuitive interfaces. Going forward, I plan to integrate user feedback more
													effectively for enhanced product development.
												</Typography>
												<Box className='not-found'>
													<AnimatedIcon
														className='no-task-image'
														width='100x'
														type='image/svg+xml'
														alt={t('noContent')}
														imagePath={NotesImg}
													/>
													<Box className='right-not-found'>
														<Typography variant='body2'>No Reflection this week</Typography>
														<Typography variant='body2' className='font-weight-normal'>
															No achievements or roadblocks added by user for this week.
														</Typography>
													</Box>
												</Box>
											</ProgressTabPanel>
											<ProgressTabPanel value={tabSelected} index={1}>
												<Typography>
													This week, I focused on aligning the OKR with user-centered design principles, ensuring a
													seamless user experience. I also delved into interactive learning modules for product designs,
													emphasizing intuitive interfaces. Going forward, I plan to integrate user feedback more
													effectively for enhanced product development.
												</Typography>
											</ProgressTabPanel>
											<ProgressTabPanel value={tabSelected} index={2}>
												<Typography>
													This week, I focused on aligning the OKR with user-centered design principles, ensuring a
													seamless user experience. I also delved into interactive learning modules for product designs,
													emphasizing intuitive interfaces. Going forward, I plan to integrate user feedback more
													effectively for enhanced product development.
												</Typography>
											</ProgressTabPanel> */}
										</Box>
									</>
								) : (
									<></>
								)}
							</Box>
						</Collapse>
					</Box>
					<Box className='drawer-input-field'>
						<Box className='feedback-snapshot-area'>
							<FeedbackTile
								{...props}
								tileIcon={<DirectReportsIcon />}
								tileScore={'33'}
								tileTitle={t('DirectReportsLable')}
								tileSubHead={t('feedbackReceivedNumbers')}
							/>
							<FeedbackTile
								{...props}
								tileIcon={<ViewFeedback />}
								tileScore={'33'}
								tileTitle={t('Feedback Received')}
								tileSubHead={t('1/2 feedbacks received from me')}
							/>
							<FeedbackTile
								{...props}
								tileIcon={<GiveFeedbackIcon />}
								tileScore={'33'}
								tileTitle={t('Feedback  Given')}
								tileSubHead={t('1/20 feedbacks given to me')}
							/>
							<FeedbackTile
								{...props}
								tileIcon={<GiveFeedbackIcon />}
								tileScore={'33'}
								tileTitle={t('Feedback Addressed')}
								tileSubHead={t('1/20 addressed was requested by me')}
							/>
							<FeedbackTile
								{...props}
								tileIcon={<RequestOneOnOneIcon2 />}
								tileScore={'33'}
								tileTitle={t('1-on-1 Conducted')}
								tileSubHead={t('5/10 meetings conducted with me')}
							/>
							<FeedbackTile
								{...props}
								tileIcon={<RequestOneOnOneIcon2 />}
								tileScore={'33'}
								tileTitle={t('Praise Received')}
								tileSubHead={t('3 feedback/s and 1 badge/s received from me')}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
