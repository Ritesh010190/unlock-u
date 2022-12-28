import React, { useEffect, useState } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { getUserDetails } from '../../config/utils';
import '../../styles/pages/landing/landing-page.scss';
import { RecognizeBadges } from '../Common/RecognizeBadges';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { CheckinWidget } from './CheckinWidget';
import Rockstar from '../../images/rockstar.svg';
import TeamPlayer from '../../images/team-player.svg';
import ThankYou from '../../images/thank-you.svg';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import { DashboardMyProgress } from './DashboardMyProgress';
import { DashboardPillerBox } from './DashboardPillerBox';
import {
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
import { getDashboardWidgetsData, showLoader } from '../../action/common';
import { getMywalloffamedashboard } from '../../action/cfr';

const Home: React.FC<any> = (props: any) => {
	const userDetail: any = getUserDetails();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const loginUser = getUserDetails();
	const [checkInData, setCheckInData] = useState({});
	const [badges, setBadges] = useState([]);
	const [widgetData, setWidgetData] = useState({});

	useEffect(() => {
		getCheckinDetails();
	}, []);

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
		}
	};

	return (
		<>
			<Box className='page-subheader page-subheader-dashboard'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						{/* <Box className='page-subheader-title'>
							<Typography variant='h2'>{`Welcome, ${userDetail?.firstName} ${userDetail?.lastName}`}</Typography>
						</Box> */}
					</Box>
					<Box className='page-subheader-right'></Box>
				</Box>
			</Box>
			<Box className='landing-container pad-container'>
				<Box className='landing-subheader'>
					<Box className='landing-subheader-left'>
						<Typography variant='h2'>{`Welcome, ${userDetail?.firstName} ${userDetail?.lastName}`}</Typography>
						<Typography>We are happy to see you again.</Typography>
					</Box>
					<Box className='landing-subheader-right'>
						{badges && badges.length > 0 && (
							<Box className='badge-list'>
								{badges.map((item: any, index: number) => (
									<RecognizeBadges data={item} key={index} {...props} icon={item.imageFilePath} text={item.name} />
								))}
								{/* <RecognizeBadges {...props} icon={TeamPlayer} text={'Thank you'} />
								<RecognizeBadges {...props} icon={ThankYou} text={'Team Player'} /> */}
								<Box className='recognize-badge-box recognize-badge-view-all'>
									<OKRButton className={'btn-link'} text={t('viewAll')} />
								</Box>
							</Box>
						)}
					</Box>
				</Box>
				<Box className='landing-page-box landing-page-row-1 landing-page-row'>
					<Box className='landing-progress-section white-box'>
						<DashboardMyProgress {...props} />
					</Box>
					<Box className='landing-checkin-section'>
						{checkInData && <CheckinWidget {...props} checkInData={checkInData} />}
					</Box>
				</Box>
				<Box className='landing-page-row landing-page-row-2'>
					<DashboardPillerBox
						icon={<FeedbackColorIcon />}
						mainHead={'Feedback Request Pending'}
						//subHead={'Pending'}
						description={t('feedbackRequestBoxDes')}
					/>
					<DashboardPillerBox
						icon={<RequestColorIcon />}
						mainHead={'1on1 Pending'}
						//subHead={'Pending'}
						description={t('requestBoxDes')}
					/>
					<DashboardPillerBox
						icon={<TaskColorIcon />}
						mainHead={t('taskWeekHead')}
						subHead={'<Date>'}
						description={t('taskWeekDes')}
					/>
					<DashboardPillerBox
						icon={<FinalAssessmentIcon />}
						mainHead={t('performHead')}
						subHead={'<Date>'}
						description={t('performDes')}
						bgColor={'white-color'}
					/>
					{/* // <DashboardPillerBox
					// 	mainHead={t('finalAssessmentHead')}
					// 	description={t('finalAssessmentDes')}
					// 	bgColor={'white-color box-two-col'}
					// 	tileImg={AssessmentImg}
					// /> */}
				</Box>
				<Box className='landing-page-row landing-page-row-3'>
					<Box className='recommended-courses white-box'>
						<Box className='recommended-head'>
							<Typography variant='h4' className='font-weight-normal'>
								{t('recommendedCourses')}
							</Typography>
						</Box>

						<DashboardRecommendedCourses {...props} />
					</Box>
					<Box className='to-do-courses white-box'>
						<Typography variant='h4' className='font-weight-normal'>
							{t('toDoCourses')}
						</Typography>
						<DashboardToDoCourses {...props} />
					</Box>
				</Box>
			</Box>
		</>
	);
};

const mapStateToProps = (state: any) => {
	return {
		ingredients: state.ingredients,
	};
};

export default withRouter(connect(mapStateToProps, {})(Home));
