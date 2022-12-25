import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { OkrStatus } from '../Common/OkrStatus';
import { ReportsGaugeChart } from '../Reports/HighchartReports/ReportsGaugeChart';
import { Enums } from '../../config/enums';
import { ReportsLineChart } from '../Reports/HighchartReports/ReportsLineChart';
import { CHART_COLOR } from '../../config/constant';
import { confidenceIcon } from '../../config/utils';
const staticChartData = {
	myOrgMemberProgressDetails: [
		{
			date: '2022-09-25T00:00:00',
			progress: 820,
			x: '2022-09-24T18:30:00.000Z',
			y: 820,
		},
		{
			date: '2022-09-18T00:00:00',
			progress: 792,
			x: '2022-09-17T18:30:00.000Z',
			y: 792,
		},
		{
			date: '2022-09-11T00:00:00',
			progress: 737,
			x: '2022-09-10T18:30:00.000Z',
			y: 737,
		},
		{
			date: '2022-09-04T00:00:00',
			progress: 675,
			x: '2022-09-03T18:30:00.000Z',
			y: 675,
		},
	],
	myProgressDetails: [
		{
			date: '2022-09-25T00:00:00',
			progress: 5921,
			x: '2022-09-24T18:30:00.000Z',
			y: 5921,
		},
		{
			date: '2022-09-18T00:00:00',
			progress: 5254,
			x: '2022-09-17T18:30:00.000Z',
			y: 5254,
		},
		{
			date: '2022-09-11T00:00:00',
			progress: 4904,
			x: '2022-09-10T18:30:00.000Z',
			y: 4904,
		},
		{
			date: '2022-09-04T00:00:00',
			progress: 4464,
			x: '2022-09-03T18:30:00.000Z',
			y: 4464,
		},
	],
	myTeamMemberProgressDetails: [
		{
			date: '2022-09-25T00:00:00',
			progress: 2622,
			teamDetails: [
				{
					teamId: 541,
					teamName: 'Alok Parhi Team12',
					memberCount: 13,
				},
				{
					teamId: 542,
					teamName: 'Unlock Warriors',
					memberCount: 1,
				},
				{
					teamId: 543,
					teamName: 'Team Z',
					memberCount: 4,
				},
				{
					teamId: 566,
					teamName: 'Ritesh Team',
					memberCount: 2,
				},
				{
					teamId: 569,
					teamName: 'Navin-Test-Team',
					memberCount: 5,
				},
				{
					teamId: 578,
					teamName: 'Joyful Team',
					memberCount: 6,
				},
				{
					teamId: 839,
					teamName: 'Check Team 3',
					memberCount: 1,
				},
				{
					teamId: 848,
					teamName: 'Smrita 2',
					memberCount: 1,
				},
				{
					teamId: 849,
					teamName: 'Smrita 3',
					memberCount: 1,
				},
			],
			x: '2022-09-24T18:30:00.000Z',
			y: 2622,
		},
		{
			date: '2022-09-18T00:00:00',
			progress: 2404,
			teamDetails: [
				{
					teamId: 541,
					teamName: 'Alok Parhi Team12',
					memberCount: 13,
				},
				{
					teamId: 542,
					teamName: 'Unlock Warriors',
					memberCount: 1,
				},
				{
					teamId: 543,
					teamName: 'Team Z',
					memberCount: 4,
				},
				{
					teamId: 566,
					teamName: 'Ritesh Team',
					memberCount: 2,
				},
				{
					teamId: 569,
					teamName: 'Navin-Test-Team',
					memberCount: 5,
				},
				{
					teamId: 578,
					teamName: 'Joyful Team',
					memberCount: 6,
				},
				{
					teamId: 839,
					teamName: 'Check Team 3',
					memberCount: 1,
				},
				{
					teamId: 848,
					teamName: 'Smrita 2',
					memberCount: 1,
				},
				{
					teamId: 849,
					teamName: 'Smrita 3',
					memberCount: 1,
				},
			],
			x: '2022-09-17T18:30:00.000Z',
			y: 2404,
		},
		{
			date: '2022-09-11T00:00:00',
			progress: 2143,
			teamDetails: [
				{
					teamId: 541,
					teamName: 'Alok Parhi Team12',
					memberCount: 13,
				},
				{
					teamId: 542,
					teamName: 'Unlock Warriors',
					memberCount: 1,
				},
				{
					teamId: 543,
					teamName: 'Team Z',
					memberCount: 4,
				},
				{
					teamId: 566,
					teamName: 'Ritesh Team',
					memberCount: 2,
				},
				{
					teamId: 569,
					teamName: 'Navin-Test-Team',
					memberCount: 5,
				},
				{
					teamId: 578,
					teamName: 'Joyful Team',
					memberCount: 6,
				},
				{
					teamId: 839,
					teamName: 'Check Team 3',
					memberCount: 1,
				},
				{
					teamId: 848,
					teamName: 'Smrita 2',
					memberCount: 1,
				},
				{
					teamId: 849,
					teamName: 'Smrita 3',
					memberCount: 1,
				},
			],
			x: '2022-09-10T18:30:00.000Z',
			y: 2143,
		},
		{
			date: '2022-09-04T00:00:00',
			progress: 1922,
			teamDetails: [
				{
					teamId: 541,
					teamName: 'Alok Parhi Team12',
					memberCount: 13,
				},
				{
					teamId: 542,
					teamName: 'Unlock Warriors',
					memberCount: 1,
				},
				{
					teamId: 543,
					teamName: 'Team Z',
					memberCount: 4,
				},
				{
					teamId: 566,
					teamName: 'Ritesh Team',
					memberCount: 2,
				},
				{
					teamId: 569,
					teamName: 'Navin-Test-Team',
					memberCount: 5,
				},
				{
					teamId: 578,
					teamName: 'Joyful Team',
					memberCount: 6,
				},
				{
					teamId: 839,
					teamName: 'Check Team 3',
					memberCount: 1,
				},
				{
					teamId: 848,
					teamName: 'Smrita 2',
					memberCount: 1,
				},
				{
					teamId: 849,
					teamName: 'Smrita 3',
					memberCount: 1,
				},
			],
			x: '2022-09-03T18:30:00.000Z',
			y: 1922,
		},
	],
};
export const DashboardMyProgress: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='my-progress-left'>
				<Box className='col'>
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
						chartHight={'200'}
						paneBackgroundColor={'rgba(244, 241, 248, 0.5)'}
					/>
				</Box>
				<Box className='col'>
					<OkrStatus {...props} />
					<Box className='kr-confidence-list'>
						<Typography variant='h6'>{t('keyResultsConfidence')}</Typography>
						<List>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(1)} {t('highLabel')}
								</Typography>
								<Typography variant='body2' className='count'>
									2
								</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(2)} {t('mediumLabel')}
								</Typography>
								<Typography variant='body2' className='count'>
									2
								</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(3)} {t('Low')}
								</Typography>
								<Typography variant='body2' className='count'>
									2
								</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(4)} {t('notSetLabel')}
								</Typography>
								<Typography variant='body2' className='count'>
									2
								</Typography>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
			<Box className='my-progress-right'>
				<Typography variant='h6'>{t('weeksObjLabel')}</Typography>
				<ReportsLineChart
					t={t}
					dataLoaded={true}
					overAllProgress={{}}
					reportsData={staticChartData}
					showLegend={true}
					maxValueRecord={{
						date: '2022-09-25T00:00:00',
						progress: 29,
					}}
					colors={CHART_COLOR}
					labels={[t('meLabel'), t('myTeamsMemberLabel'), t('orgMembersLabel')]}
					toolTipPostfix={'%'}
					//xAxisText={'Weeks'}
					//yAxisText={'Engagement'}
					chartHight={'260'}
					isEngagement={true}
				/>
			</Box>
		</>
	);
};
