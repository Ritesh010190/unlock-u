import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { OkrStatus } from '../Common/OkrStatus';
import { ReportsGaugeChart } from '../Reports/HighchartReports/ReportsGaugeChart';
import { Enums } from '../../config/enums';
import { ReportsLineChart } from '../Reports/HighchartReports/ReportsLineChart';
import { CHART_COLOR } from '../../config/constant';

export const DashboardMyProgress: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const data = {
		myOrgMemberProgressDetails: [
			{
				date: '2022-12-26T00:00:00+00:00',
				progress: 26,
				okrCount: 414,
				krCount: 497,
				x: '2022-12-26T00:00:00.000Z',
				y: 26,
			},
			{
				date: '2022-12-24T00:00:00',
				progress: 26,
				okrCount: 414,
				krCount: 497,
				x: '2022-12-23T18:30:00.000Z',
				y: 26,
			},
			{
				date: '2022-12-17T00:00:00',
				progress: 17,
				okrCount: 415,
				krCount: 498,
				x: '2022-12-16T18:30:00.000Z',
				y: 17,
			},
			{
				date: '2022-12-10T00:00:00',
				progress: 17,
				okrCount: 416,
				krCount: 499,
				x: '2022-12-09T18:30:00.000Z',
				y: 17,
			},
			{
				date: '2022-12-03T00:00:00',
				progress: 10,
				okrCount: 463,
				krCount: 566,
				x: '2022-12-02T18:30:00.000Z',
				y: 10,
			},
		],
		myProgressDetails: [
			{
				date: '2022-12-26T00:00:00+00:00',
				progress: 38,
				okrCount: 2,
				krCount: 2,
				x: '2022-12-26T00:00:00.000Z',
				y: 38,
			},
			{
				date: '2022-12-24T00:00:00',
				progress: 38,
				okrCount: 2,
				krCount: 2,
				x: '2022-12-23T18:30:00.000Z',
				y: 38,
			},
			{
				date: '2022-12-17T00:00:00',
				progress: 38,
				okrCount: 2,
				krCount: 2,
				x: '2022-12-16T18:30:00.000Z',
				y: 38,
			},
			{
				date: '2022-12-10T00:00:00',
				progress: 38,
				okrCount: 2,
				krCount: 2,
				x: '2022-12-09T18:30:00.000Z',
				y: 38,
			},
			{
				date: '2022-12-03T00:00:00',
				progress: 38,
				okrCount: 2,
				krCount: 2,
				x: '2022-12-02T18:30:00.000Z',
				y: 38,
			},
		],
		myTeamMemberProgressDetails: [
			{
				date: '2022-12-26T00:00:00+00:00',
				progress: 30,
				okrCount: 107,
				krCount: 116,
				teamDetails: [
					{
						teamId: 24,
						teamName: 'Infopro Learning Inc.',
						memberCount: 11,
					},
					{
						teamId: 410,
						teamName: 'OKR QA Team-Compunnel Group',
						memberCount: 1,
					},
					{
						teamId: 541,
						teamName: 'Alok Parhi Team12',
						memberCount: 7,
					},
					{
						teamId: 547,
						teamName: 'Perfromance',
						memberCount: 2,
					},
					{
						teamId: 556,
						teamName: 'TEST',
						memberCount: 2,
					},
					{
						teamId: 578,
						teamName: 'Joyful Team',
						memberCount: 4,
					},
					{
						teamId: 579,
						teamName: 'teama',
						memberCount: 2,
					},
					{
						teamId: 820,
						teamName: '2323-4',
						memberCount: 1,
					},
					{
						teamId: 822,
						teamName: '2323-5',
						memberCount: 1,
					},
					{
						teamId: 825,
						teamName: '23231',
						memberCount: 1,
					},
					{
						teamId: 826,
						teamName: '111',
						memberCount: 1,
					},
					{
						teamId: 831,
						teamName: '11-11',
						memberCount: 2,
					},
					{
						teamId: 834,
						teamName: '0111',
						memberCount: 1,
					},
				],
				x: '2022-12-26T00:00:00.000Z',
				y: 30,
			},
			{
				date: '2022-12-24T00:00:00',
				progress: 30,
				okrCount: 107,
				krCount: 116,
				teamDetails: [
					{
						teamId: 24,
						teamName: 'Infopro Learning Inc.',
						memberCount: 11,
					},
					{
						teamId: 410,
						teamName: 'OKR QA Team-Compunnel Group',
						memberCount: 1,
					},
					{
						teamId: 541,
						teamName: 'Alok Parhi Team12',
						memberCount: 7,
					},
					{
						teamId: 547,
						teamName: 'Perfromance',
						memberCount: 2,
					},
					{
						teamId: 556,
						teamName: 'TEST',
						memberCount: 2,
					},
					{
						teamId: 578,
						teamName: 'Joyful Team',
						memberCount: 4,
					},
					{
						teamId: 579,
						teamName: 'teama',
						memberCount: 2,
					},
					{
						teamId: 820,
						teamName: '2323-4',
						memberCount: 1,
					},
					{
						teamId: 822,
						teamName: '2323-5',
						memberCount: 1,
					},
					{
						teamId: 825,
						teamName: '23231',
						memberCount: 1,
					},
					{
						teamId: 826,
						teamName: '111',
						memberCount: 1,
					},
					{
						teamId: 831,
						teamName: '11-11',
						memberCount: 2,
					},
					{
						teamId: 834,
						teamName: '0111',
						memberCount: 1,
					},
				],
				x: '2022-12-23T18:30:00.000Z',
				y: 30,
			},
			{
				date: '2022-12-17T00:00:00',
				progress: 22,
				okrCount: 107,
				krCount: 116,
				teamDetails: [
					{
						teamId: 24,
						teamName: 'Infopro Learning Inc.',
						memberCount: 12,
					},
					{
						teamId: 410,
						teamName: 'OKR QA Team-Compunnel Group',
						memberCount: 1,
					},
					{
						teamId: 541,
						teamName: 'Alok Parhi Team12',
						memberCount: 7,
					},
					{
						teamId: 547,
						teamName: 'Perfromance',
						memberCount: 2,
					},
					{
						teamId: 556,
						teamName: 'TEST',
						memberCount: 1,
					},
					{
						teamId: 578,
						teamName: 'Joyful Team',
						memberCount: 4,
					},
					{
						teamId: 579,
						teamName: 'teama',
						memberCount: 2,
					},
					{
						teamId: 820,
						teamName: '2323-4',
						memberCount: 1,
					},
					{
						teamId: 822,
						teamName: '2323-5',
						memberCount: 1,
					},
					{
						teamId: 825,
						teamName: '23231',
						memberCount: 1,
					},
					{
						teamId: 826,
						teamName: '111',
						memberCount: 1,
					},
					{
						teamId: 831,
						teamName: '11-11',
						memberCount: 2,
					},
					{
						teamId: 834,
						teamName: '0111',
						memberCount: 1,
					},
				],
				x: '2022-12-16T18:30:00.000Z',
				y: 22,
			},
			{
				date: '2022-12-10T00:00:00',
				progress: 22,
				okrCount: 107,
				krCount: 116,
				teamDetails: [
					{
						teamId: 24,
						teamName: 'Infopro Learning Inc.',
						memberCount: 12,
					},
					{
						teamId: 410,
						teamName: 'OKR QA Team-Compunnel Group',
						memberCount: 1,
					},
					{
						teamId: 541,
						teamName: 'Alok Parhi Team12',
						memberCount: 7,
					},
					{
						teamId: 547,
						teamName: 'Perfromance',
						memberCount: 2,
					},
					{
						teamId: 556,
						teamName: 'TEST',
						memberCount: 1,
					},
					{
						teamId: 578,
						teamName: 'Joyful Team',
						memberCount: 4,
					},
					{
						teamId: 579,
						teamName: 'teama',
						memberCount: 2,
					},
					{
						teamId: 820,
						teamName: '2323-4',
						memberCount: 1,
					},
					{
						teamId: 822,
						teamName: '2323-5',
						memberCount: 1,
					},
					{
						teamId: 825,
						teamName: '23231',
						memberCount: 1,
					},
					{
						teamId: 826,
						teamName: '111',
						memberCount: 1,
					},
					{
						teamId: 831,
						teamName: '11-11',
						memberCount: 2,
					},
					{
						teamId: 834,
						teamName: '0111',
						memberCount: 1,
					},
				],
				x: '2022-12-09T18:30:00.000Z',
				y: 22,
			},
			{
				date: '2022-12-03T00:00:00',
				progress: 17,
				okrCount: 116,
				krCount: 135,
				teamDetails: [
					{
						teamId: 24,
						teamName: 'Infopro Learning Inc.',
						memberCount: 11,
					},
					{
						teamId: 410,
						teamName: 'OKR QA Team-Compunnel Group',
						memberCount: 1,
					},
					{
						teamId: 541,
						teamName: 'Alok Parhi Team12',
						memberCount: 7,
					},
					{
						teamId: 547,
						teamName: 'Perfromance',
						memberCount: 2,
					},
					{
						teamId: 556,
						teamName: 'TEST',
						memberCount: 1,
					},
					{
						teamId: 578,
						teamName: 'Joyful Team',
						memberCount: 3,
					},
					{
						teamId: 579,
						teamName: 'teama',
						memberCount: 2,
					},
					{
						teamId: 820,
						teamName: '2323-4',
						memberCount: 1,
					},
					{
						teamId: 822,
						teamName: '2323-5',
						memberCount: 1,
					},
					{
						teamId: 825,
						teamName: '23231',
						memberCount: 1,
					},
					{
						teamId: 826,
						teamName: '111',
						memberCount: 1,
					},
					{
						teamId: 831,
						teamName: '11-11',
						memberCount: 2,
					},
					{
						teamId: 834,
						teamName: '0111',
						memberCount: 1,
					},
				],
				x: '2022-12-02T18:30:00.000Z',
				y: 17,
			},
		],
	};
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
						chartHight={'140'}
						paneBackgroundColor={'rgba(244, 241, 248, 0.5)'}
					/>
				</Box>
				<Box className='col'>
					<OkrStatus {...props} />
				</Box>
			</Box>
			<Box className='my-progress-right'>
				<Typography variant='h6'>4 Weeks Objectives & Key Results Progress</Typography>
				<ReportsLineChart
					t={t}
					dataLoaded={true}
					overAllProgress={{}}
					reportsData={data}
					showLegend={true}
					maxValueRecord={100}
					colors={CHART_COLOR}
					labels={[t('meLabel'), t('myTeamsMemberLabel'), t('orgMembersLabel')]}
					toolTipPostfix={'%'}
					xAxisText={'Weeks'}
					yAxisText={'Engagement'}
					isEngagement={true}
				/>
			</Box>
		</>
	);
};
