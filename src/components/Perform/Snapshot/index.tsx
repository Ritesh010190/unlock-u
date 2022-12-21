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
import { OkrStatus } from '../../Common/OkrStatus';

export const UserSnapshot = (props: any) => {
	const { user, isTeamAssessment } = props;
	const { t } = useTranslation();
	console.log(user);
	const columnWithGroupedChartData = {
		chart: {
			renderTo: 'container',
			type: 'pie',
		},
		title: {
			text: 'sdsd',
		},
		plotOptions: {
			// pie: {
			// 	shadow: false,
			// 	colors: ['#50B432', '#ED561B', '#DDDF00'],
			// },
			pie: {
				innerSize: 100,
				depth: 45,
				dataLabels: {
					enabled: true,
					format: '<b></b><br>{point.percentage:.1f} %',
					distance: -50,
					filter: {
						property: 'percentage',
						operator: '>',
						value: 4,
					},
				},
			},
		},
		series: [
			{
				name: 'OKRs',
				size: '100%',
				innerSize: '85%',
				showInLegend: false,
				dataLabels: {
					enabled: false,
				},
				data: [
					{
						name: 'Red slice',
						y: 70,
						color: 'green',
					},
					{
						name: 'Green slice',
						y: 20,
						color: '#E1E1E1',
					},
				],
			},
		],
	};

	useEffect(() => {
		// Call snapshot API
	}, []);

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

				<Box className='snapshot-chart-area drawer-horizontal-space'>
					<>
						<Box className='quarter-info-txt'>
							<Typography>Q4, 2022</Typography>
						</Box>
						<Box className='snapshot-chart-box radial-chart-box'>
							<Box className=''>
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
							</Box>
							<OkrStatus {...props} />
						</Box>
					</>
				</Box>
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
