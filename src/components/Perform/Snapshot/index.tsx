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
import { showLoader } from '../../../action/common';
import { OkrStatus } from '../../Common/OkrStatus';

export const UserSnapshot = (props: any) => {
	const { user, isTeamAssessment, performanceCycleId } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [snapshotData, setSnapshotData] = useState<any>({});
	useEffect(() => {
		// Call snapshot API
		getData();
	}, []);

	const getData = async () => {
		let data = {
			performanceCycleId: performanceCycleId,
			employeeId: user.employeeId,
		};
		dispatch(showLoader(false));
		let response: any = await dispatch(getSnapShotData(data));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			dispatch(showLoader(false));
			setSnapshotData(response.data.entity);
		}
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
				{snapshotData &&
				snapshotData.allPerformanceOkrProgressResponse &&
				snapshotData.allPerformanceOkrProgressResponse.length > 0 ? (
					<>
						{snapshotData.allPerformanceOkrProgressResponse.map((item: any, index: number) => (
							<Box key={index} className='snapshot-chart-area drawer-horizontal-space'>
								{/* <HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} /> */}
								<Box className='quarter-info-txt'>
									<Typography>
										{item.cycle}, {item.year}
									</Typography>
								</Box>
								<Box className='snapshot-chart-box radial-chart-box'>
									<Box>
										<Typography variant='h6'>{t('myProgressLabel')}</Typography>
										<ReportsGaugeChart
											isOrgReport={true}
											// progress={orgData?.entity?.teamProgress}
											// memberCount={orgData?.entity?.memberCount}
											// okrCount={orgData?.entity?.okrCount}
											// krCount={orgData?.entity?.krCount}
											opacity={0.5}
											radialCount={Enums.ONE}
											colors={['#E3E0AF']}
											labels={['Performance']}
											chartHight={'140'}
											paneBackgroundColor={'rgba(244, 241, 248, 0.5)'}
										/>
										<OkrStatus {...props} />
									</Box>
								</Box>
							</Box>
						))}
					</>
				) : (
					<></>
				)}
				<Box className='feedback-states-area drawer-horizontal-space'>
					<Box className={`feedback-state-box`}>
						<Typography variant='h2' className='feedback-state-title'>
							<ViewFeedback />1
						</Typography>
						<Typography variant='h5'>{t('feedbacksReceived')}</Typography>
						<Typography variant='h6' className='font-weight-normal'>
							{t('feedbackReceivedNumbers')}
						</Typography>
					</Box>
					<Box className={`feedback-state-box`}>
						<Typography variant='h2' className='feedback-state-title'>
							<GiveFeedbackIcon />3
						</Typography>
						<Typography variant='h5'>{t('feedbacksGiven')}</Typography>
						<Typography variant='h6' className='font-weight-normal'>
							{t('feedbackGivenNumbers')}
						</Typography>
					</Box>
					<Box className={`feedback-state-box`}>
						<Typography variant='h2' className='feedback-state-title'>
							<RequestOneOnOneIcon2 />2
						</Typography>
						<Typography variant='h5'>{t('requestOnetoOne')}</Typography>
						<Typography variant='h6' className='font-weight-normal'>
							{t('feedbackRequestOneOnOneNumbers')}
						</Typography>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
