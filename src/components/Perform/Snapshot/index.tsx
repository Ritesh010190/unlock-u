import { Avatar, Box, Typography } from '@material-ui/core';
import HighchartsReact from 'highcharts-react-official';
import React, { useState, useEffect, Fragment } from 'react';
import { getUserName } from '../../../config/utils';
import { ReportsGaugeChart } from '../../Reports/HighchartReports/ReportsGaugeChart';
import '../../../styles/pages/perform/performanceSnapshot.scss';
import {
	AskFeedbackIcon,
	GiveFeedbackIcon,
	RequestOneOnOneIcon2,
	ViewFeedback,
} from '../../../config/svg/PersonalFeedbackSvg';
import { useTranslation } from 'react-i18next';
import { Enums } from '../../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { getSnapShotData } from '../../../action/perform';
import { OkrStatus } from '../../Common/OkrStatus';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import WelcomeImage from '../../../images/my-goal-bg.svg';
import { ReportsColumnChart } from '../../Reports/HighchartReports/ReportsColumnChart';
import { CHART_COLOR } from '../../../config/constant';

export const Snapshot = (props: any) => {
	const { user, isTeamAssessment, performanceCycleId, setLoader, loader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [snapshotData, setSnapshotData] = useState<any>({});
	const [dataLoaded, setDataLoaded] = useState<any>(false);
	useEffect(() => {
		// Call snapshot API
		getData();
	}, []);

	const getData = async () => {
		let data = {
			performanceCycleId: performanceCycleId,
			employeeId: user.employeeId,
		};
		setLoader(true);
		let response: any = await dispatch(getSnapShotData(data));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			setLoader(false);
			setDataLoaded(true);
			setSnapshotData(response.data.entity);
		}
	};
	const generateColumnChartData = (item: any) => {
		const myEngagementProgressOverall = [
			{
				color: '#6C5BFA',
				month: 'Committed OKRs Progress',
				sales: item?.committedAvgScore || 0,
			},
			{
				color: '#8FC3F6',
				month: 'Aspirational OKRs Progress',
				sales: item?.aspirationAvgScore || 0,
			},
		];
		return myEngagementProgressOverall;
	};

	return (
		<Box className='drawer-content-panel snapshot-content-panel'>
			<Box className='snapshot-drawer-content'>
				{isTeamAssessment && (
					<Box className='snapshot-user-info drawer-horizontal-space'>
						<Box className='snapshot-user-details'>
							{user?.imagePath ? (
								<Box className='user-img'>
									<Avatar src={user.imagePath} />
								</Box>
							) : (
								<Box className='user-img'>
									<Avatar>
										{getUserName({
											fullName: '',
											firstName: user?.firstName,
											lastName: user?.lastName,
										})}
									</Avatar>
								</Box>
							)}
							<Typography>{`${user.firstName} ${user.lastName}`}</Typography>
						</Box>
					</Box>
				)}

				{dataLoaded && (
					<>
						<Box className='snapshot-chart-area drawer-horizontal-space'>
							{snapshotData &&
							snapshotData.allPerformanceOkrProgressResponse &&
							snapshotData.allPerformanceOkrProgressResponse.length > 0 ? (
								<>
									{snapshotData.allPerformanceOkrProgressResponse.map((item: any, index: number) => (
										<>
											<Box className='quarter-info-txt'>
												<Typography>
													{item.cycle}, {item.year}
												</Typography>
											</Box>
											<Box className='snapshot-chart-box radial-chart-box'>
												{item?.objectiveCount ? (
													<>
														<Typography variant='h6'>{t('myProgressLabel')}</Typography>
														<Box className='radial-chart-box-inner'>
															<Box className='col-left'>
																<ReportsGaugeChart
																	isOrgReport={true}
																	progress={item?.score}
																	// memberCount={orgData?.entity?.memberCount}
																	okrCount={item?.objectiveCount}
																	krCount={item?.keyResultCount}
																	opacity={0.5}
																	radialCount={Enums.ONE}
																	colors={[`#${item.progressCode}`]}
																	labels={['Performance']}
																	chartHight={'140'}
																	paneBackgroundColor={'rgba(244, 241, 248, 0.5)'}
																/>
																<OkrStatus {...props} data={item} subHead={false} />
															</Box>
															<Box className='col-right'>
																<ReportsColumnChart
																	{...props}
																	t={t}
																	progress={100}
																	engagementDataOverall={generateColumnChartData(item)}
																	//engagementData={generateColumnChartData(item)}
																	colors={CHART_COLOR}
																	labels={[t('committedOKRs'), t('aspirationalOKRs')]}
																	yAxisText={'% Progress'}
																	isEngagement={true}
																	chartType={'Assessment'}
																/>
															</Box>
														</Box>
													</>
												) : (
													<Box className='welcome-content'>
														<Box textAlign='center'>
															<AnimatedIcon
																className=''
																width='300'
																type='image/svg+xml'
																alt='WelcomeImage'
																imagePath={WelcomeImage}
															/>
															<Typography variant='h2'>{t('NoRecord')}</Typography>
														</Box>
													</Box>
												)}
											</Box>
										</>
									))}
								</>
							) : (
								<Box className='welcome-content'>
									<Box textAlign='center'>
										<AnimatedIcon
											className=''
											width='370'
											type='image/svg+xml'
											alt='WelcomeImage'
											imagePath={WelcomeImage}
										/>
										<Typography variant='h2'>{t('NoRecord')}</Typography>
									</Box>
								</Box>
							)}
						</Box>
						<Box className='feedback-states-area drawer-horizontal-space'>
							<Box className={`feedback-state-box`}>
								<Typography variant='h2' className='feedback-state-title'>
									<ViewFeedback />
									{snapshotData?.feedbackReceived}
								</Typography>
								<Typography variant='h5'>{t('feedbacksReceived')}</Typography>
								<Typography variant='h6' className='font-weight-normal'>
									{t('feedbackReceivedNumbers')}
								</Typography>
							</Box>
							<Box className={`feedback-state-box`}>
								<Typography variant='h2' className='feedback-state-title'>
									<GiveFeedbackIcon />
									{snapshotData?.feedbackGiven}
								</Typography>
								<Typography variant='h5'>{t('feedbacksGiven')}</Typography>
								<Typography variant='h6' className='font-weight-normal'>
									{t('feedbackGivenNumbers')}
								</Typography>
							</Box>
							<Box className={`feedback-state-box`}>
								<Typography variant='h2' className='feedback-state-title'>
									<RequestOneOnOneIcon2 />
									{snapshotData?.requestOnetoOne || 0}
								</Typography>
								<Typography variant='h5'>{t('requestOnetoOne')}</Typography>
								<Typography variant='h6' className='font-weight-normal'>
									{t('feedbackRequestOneOnOneNumbers')}
								</Typography>
							</Box>
						</Box>
					</>
				)}
			</Box>
		</Box>
	);
};
