import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { getUserDetails } from '../../config/utils';
import '../../styles/pages/landing/landing-page.scss';
import { RecognizeBadges } from '../Common/RecognizeBadges';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { CheckinWidget } from './CheckinWidget';
import { DashboardMyProgress } from './DashboardMyProgress';
import { DashboardPillerBox } from './DashboardPillerBox';
import {
	DirectReportColorIcon,
	FeedbackColorIcon,
	FinalAssessmentIcon,
	RequestColorIcon,
	TaskColorIcon,
} from '../../config/svg/AssessmentSvg';
import AssessmentImg from '../../images/assessment-pending-img.svg';
import { DashboardToDoCourses } from './DashboardToDoCourses';
import { DashboardRecommendedCourses } from './DashboardRecommendedCourses';
import { useDispatch, useSelector } from 'react-redux';
import { checkDetailsDashboard } from '../../action/myGoal';
import {
	currentDashboardTab,
	currentEngageTabs,
	getDashboardWidgetsData,
	getLandingFeedbackRequest1On1Count,
	showLoader,
	updateRoute,
} from '../../action/common';
import { getMywalloffamedashboard } from '../../action/cfr';
import { ENGAGE, HOME, PERFORM, RECOGNIZE, REPORTS } from '../../config/app-url';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import Header from '../../containers/Header';
import { isDashboardRefresh } from '../../action/signalR';

const Home: React.FC<any> = (props: any) => {
	const userDetail: any = getUserDetails();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const loginUser = getUserDetails();
	const [checkInData, setCheckInData] = useState<any>({});
	const [badges, setBadges] = useState([]);
	const [widgetData, setWidgetData] = useState<any>({});
	const [feebackData, setFeebackData] = useState({});
	const [isDataLoaded, setIsDataLoaded] = useState(false);
	const [coursesDataLoaded, setCoursesDataLoaded] = useState(false);
	const [trendingCoursesLoaded, setTrendingCoursesLoaded] = useState(false);
	const { userImpersonated } = useSelector((state: any) => state.commonReducer);
	const { isDashboardRefreshValue } = useSelector((state: any) => state.signalRReducer);

	useEffect(() => {
		getCheckinDetails();
		getDashboardTilesData();
	}, [userImpersonated]);

	useEffect(() => {
		if (isDashboardRefreshValue) {
			getCheckinDetails();
			getDashboardTilesData();
			dispatch(isDashboardRefresh(false));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isDashboardRefreshValue]);

	const getCheckinDetails = async () => {
		dispatch(showLoader(true));
		let data = `empId=${loginUser.employeeId}`;

		const wallOfFameResponse: any = await dispatch(getMywalloffamedashboard());
		const apiRes: any = await dispatch(checkDetailsDashboard(data));
		const widgetData: any = await dispatch(getDashboardWidgetsData());
		if (wallOfFameResponse && wallOfFameResponse.data.status === 200 && apiRes && apiRes.data.status === 200) {
			setCheckInData(apiRes.data.entity);
			setBadges(wallOfFameResponse.data.entity.recognitionImageMappings);
			setWidgetData(widgetData.data.entity);
			dispatch(showLoader(false));
			setIsDataLoaded(true);
		}
	};

	const handleCardClick = (e: any, route: any) => {
		if (route === 'reports') {
			dispatch(currentDashboardTab(0));
			dispatch(updateRoute('/reports'));
			props.switchUser(e, 'user', REPORTS);
		} else if (route === 'myOkrs') {
			removeLocalStorageItem('backUrl');
			dispatch(currentDashboardTab(0));
			dispatch(updateRoute(HOME));
			props.switchUser(e, 'user', HOME);
		} else if (route === 'checkins') {
			removeLocalStorageItem('backUrl');
			dispatch(currentEngageTabs(2));
			dispatch(updateRoute(ENGAGE));
			props.switchUser(e, 'user', ENGAGE);
		} else if (route === 'feedBackRequest') {
			removeLocalStorageItem('backUrl');
			setLocalStorageItem('activeFeedbackStateBox', 4);
			dispatch(currentEngageTabs(1));
			dispatch(updateRoute(ENGAGE));
			props.switchUser(e, 'user', ENGAGE);
		} else if (route === 'assessment') {
			removeLocalStorageItem('backUrl');
			dispatch(currentDashboardTab(0));
			dispatch(updateRoute(PERFORM));
			props.switchUser(e, 'user', PERFORM);
		} else if (route === 'teamAssessment') {
			removeLocalStorageItem('backUrl');
			dispatch(currentDashboardTab(1));
			dispatch(updateRoute(PERFORM));
			props.switchUser(e, 'user', PERFORM);
		} else if (route === 'requestOneOnOne') {
			removeLocalStorageItem('backUrl');
			const { reportingTo } = loginUser || {};
			const redirectInfo = { employeeId: reportingTo || 0, employeeInfo: null, redirectFrom: 'Dashboard' };
			setLocalStorageItem('requestOneOnOneRedirect', JSON.stringify(redirectInfo));
			dispatch(currentEngageTabs(3));
			dispatch(updateRoute(ENGAGE));
			props.switchUser(e, 'user', ENGAGE);
		}
	};

	const getDashboardTilesData = async () => {
		let data = loginUser.employeeId;
		const requestOneOnOneResponse: any = await dispatch(getLandingFeedbackRequest1On1Count(data));
		dispatch(showLoader(true));
		if (requestOneOnOneResponse && requestOneOnOneResponse.data.status === 200) {
			dispatch(showLoader(false));
			setFeebackData(requestOneOnOneResponse.data.entity);
		}
	};

	const assessmentType = (widgetData: any) => {
		if (!widgetData.isSelfAssessmentDone && widgetData?.isSelfRatingPercentage) {
			return 'Self';
		} else if (!widgetData.isManagerAssessmentDone) {
			return 'Manager';
		} else if (!widgetData.finalRating) {
			return 'Final';
		} else if (widgetData.finalRating) {
			return widgetData.finalScore;
		} else {
			return '';
		}
	};

	const handleBadgesViewAllClick = (e: any) => {
		dispatch(currentDashboardTab(0));
		dispatch(updateRoute(RECOGNIZE));
		props.switchUser(e, 'user', RECOGNIZE);
	};

	return (
		<Box key={userDetail?.employeeId}>
			<Box className='page-subheader page-subheader-dashboard'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'></Box>
					<Box className='page-subheader-right'>
						<Header {...props} fromTab={true} isDashboard={true} />
					</Box>
				</Box>
			</Box>
			<Box className='landing-container pad-container'>
				<Box className='landing-subheader'>
					<Box className='landing-subheader-left'>
						<Typography variant='h2'>{`Welcome, ${userDetail?.firstName} ${userDetail?.lastName}`}</Typography>
						{/* <Typography>We are happy to see you again.</Typography> */}
					</Box>
					<Box className='landing-subheader-right'>
						{badges && badges.length > 0 && (
							<Box className='badge-list'>
								{badges.map((item: any, index: number) => (
									<RecognizeBadges data={item} key={index} {...props} icon={item.imageFilePath} text={item.name} />
								))}
								<Box className='recognize-badge-box recognize-badge-view-all'>
									<OKRButton handleClick={handleBadgesViewAllClick} className={'btn-link'} text={t('viewAll')} />
								</Box>
							</Box>
						)}
					</Box>
				</Box>
				<Box className='landing-page-box landing-page-row-1 landing-page-row'>
					<Box className='landing-progress-section white-box'>
						<DashboardMyProgress {...props} handleCardClick={handleCardClick} />
					</Box>
					<Box className='landing-checkin-section'>
						{checkInData && <CheckinWidget {...props} checkInData={checkInData} handleCardClick={handleCardClick} />}
					</Box>
				</Box>
				{isDataLoaded && (
					<Box
						className={`${
							widgetData?.isActiveCycle
								? 'landing-page-row landing-page-row-2 activeCycle'
								: 'landing-page-row landing-page-row-2'
						}`}
					>
						<DashboardPillerBox
							icon={<FeedbackColorIcon />}
							mainHead={'Feedback Request'}
							subHead={'Pending'}
							description={t('feedbackRequestBoxDes')}
							feebackData={feebackData}
							isAssessment={false}
							type={'feedBackRequest'}
							bgColor={'white-color'}
							handleCardClick={handleCardClick}
						/>
						<DashboardPillerBox
							icon={<RequestColorIcon />}
							mainHead={'1-on-1'}
							subHead={'Pending'}
							description={t('requestBoxDes')}
							feebackData={feebackData}
							isAssessment={false}
							type={'requestOneOnOne'}
							bgColor={'white-color'}
							handleCardClick={handleCardClick}
						/>
						<DashboardPillerBox
							icon={<TaskColorIcon />}
							mainHead={t('taskWeekHead')}
							subHead={checkInData?.displayDate}
							description={t('taskWeekDes')}
							feebackData={feebackData}
							isAssessment={false}
							type={'taskLeft'}
							checkInData={checkInData}
							bgColor={'white-color'}
							handleCardClick={handleCardClick}
						/>

						{widgetData?.isActiveCycle && !widgetData?.isExcludedUser ? (
							<>
								{/* {widgetData?.isSelfRatingPercentage ? ( */}
								<DashboardPillerBox
									icon={<FinalAssessmentIcon />}
									mainHead={
										!widgetData.isSelfAssessmentDone || !widgetData.isManagerAssessmentDone
											? t('performanceAssessment')
											: widgetData.isSelfAssessmentDone && widgetData.isManagerAssessmentDone && !widgetData.finalScore
											? t('performHead')
											: widgetData.isSelfAssessmentDone &&
											  widgetData.isManagerAssessmentDone &&
											  widgetData.finalScore > 0
											? t('finalPerformanceRating')
											: ''
									}
									subHead={widgetData?.performanceCycleName}
									description={t('performDes')}
									bgColor={'white-color'}
									feebackData={feebackData}
									isAssessment={true}
									type={'assessment'}
									widgetData={widgetData}
									assessmentText={assessmentType(widgetData)}
									handleCardClick={handleCardClick}
								/>
								{/* ) : (
									<></>
								)} */}
								{widgetData?.isDirectReportees && widgetData?.isActiveCycle && (
									<DashboardPillerBox
										icon={<DirectReportColorIcon />}
										mainHead={t('directReportPending')}
										subHead={t('performanceAssessment')}
										description={t('directReportDes')}
										bgColor={'white-color'}
										feebackData={feebackData}
										isAssessment={true}
										type={'assessment'}
										widgetData={widgetData}
										isDirectReports={true}
										handleCardClick={handleCardClick}
									/>
								)}
							</>
						) : !widgetData?.isActiveCycle && !widgetData?.isExcludedUser && widgetData?.performanceCycleName ? (
							<DashboardPillerBox
								icon={<FinalAssessmentIcon />}
								mainHead={t('finalPerformanceRating') || ''}
								subHead={widgetData?.performanceCycleName}
								description={t('performDes')}
								bgColor={'white-color'}
								feebackData={feebackData}
								isAssessment={true}
								type={'assessment'}
								widgetData={widgetData}
								assessmentText={widgetData?.finalScore || 0}
								handleCardClick={handleCardClick}
								isDirectReports={true}
								assessmentFinalRatingText={widgetData?.finalRating || '--'}
							/>
						) : (
							<>
								<DashboardPillerBox
									mainHead={t('finalAssessmentHead')}
									description={t('finalAssessmentDes')}
									bgColor={'white-color box-two-col'}
									tileImg={AssessmentImg}
									type={'assessment'}
									handleCardClick={handleCardClick}
								/>
								{widgetData?.isDirectReportees && widgetData?.isActiveCycle && (
									<DashboardPillerBox
										icon={<DirectReportColorIcon />}
										mainHead={t('directReportPending')}
										subHead={t('performanceAssessment')}
										description={t('directReportDes')}
										bgColor={'white-color'}
										feebackData={feebackData}
										isAssessment={true}
										type={'assessment'}
										widgetData={widgetData}
										isDirectReports={true}
										handleCardClick={handleCardClick}
									/>
								)}
							</>
						)}
					</Box>
				)}

				<Box
					className='landing-page-row landing-page-row-3'
					style={{ visibility: coursesDataLoaded && trendingCoursesLoaded ? 'visible' : 'hidden' }}
				>
					<Box className='recommended-courses white-box'>
						<Box className='recommended-head'>
							<Typography variant='h5' className='font-weight-normal'>
								{t('recommendedCourses')}
							</Typography>
						</Box>
						<DashboardRecommendedCourses {...props} setCoursesDataLoaded={setCoursesDataLoaded} />
					</Box>
					<Box className='to-do-courses white-box'>
						<Typography variant='h5' className='font-weight-normal'>
							{t('toDoCourses')}
						</Typography>
						<DashboardToDoCourses {...props} setTrendingCoursesLoaded={setTrendingCoursesLoaded} />
					</Box>
				</Box>
				<Box display={'flex'} justifyContent={'center'}>
					{(!coursesDataLoaded || !trendingCoursesLoaded) && <>{t('loading')}</>}
				</Box>
			</Box>
		</Box>
	);
};

const mapStateToProps = (state: any) => {
	return {
		ingredients: state.ingredients,
	};
};

export default withRouter(connect(mapStateToProps, {})(Home));
