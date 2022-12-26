import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { OkrStatus } from '../Common/OkrStatus';
import { ReportsGaugeChart } from '../Reports/HighchartReports/ReportsGaugeChart';
import { Enums } from '../../config/enums';
import { ReportsLineChart } from '../Reports/HighchartReports/ReportsLineChart';
import { CHART_COLOR } from '../../config/constant';
import { confidenceIcon, getUserDetails } from '../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import { getAllOkrProgressDetails, getOkrProgressDetails } from '../../action/report';
import { getLocalStorageItem } from '../../services/StorageService';
import _ from 'lodash';

const staticChartData = {
	myOrgMemberProgressDetails: [
		{
			date: '2022-09-25T00:00:00',
			progress: 90,
			x: '2022-09-24T18:30:00.000Z',
			y: 20,
		},
		{
			date: '2022-09-18T00:00:00',
			progress: 72,
			x: '2022-09-17T18:30:00.000Z',
			y: 2,
		},
		{
			date: '2022-09-11T00:00:00',
			progress: 77,
			x: '2022-09-10T18:30:00.000Z',
			y: 7,
		},
		{
			date: '2022-09-04T00:00:00',
			progress: 65,
			x: '2022-09-03T18:30:00.000Z',
			y: 5,
		},
	],
	myProgressDetails: [
		{
			date: '2022-09-25T00:00:00',
			progress: 51,
			x: '2022-09-24T18:30:00.000Z',
			y: 51,
		},
		{
			date: '2022-09-18T00:00:00',
			progress: 54,
			x: '2022-09-17T18:30:00.000Z',
			y: 54,
		},
		{
			date: '2022-09-11T00:00:00',
			progress: 44,
			x: '2022-09-10T18:30:00.000Z',
			y: 99,
		},
		{
			date: '2022-09-04T00:00:00',
			progress: 64,
			x: '2022-09-03T18:30:00.000Z',
			y: 44,
		},
	],
	myTeamMemberProgressDetails: [
		{
			date: '2022-09-25T00:00:00',
			progress: 22,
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
			y: 22,
		},
		{
			date: '2022-09-18T00:00:00',
			progress: 24,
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
			y: 24,
		},
		{
			date: '2022-09-11T00:00:00',
			progress: 23,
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
			y: 23,
		},
		{
			date: '2022-09-04T00:00:00',
			progress: 19,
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
			y: 19,
		},
	],
};
export const DashboardMyProgress: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || '';
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || '';
	const year = getLocalStorageItem('year') || '';
	const loginUser = getUserDetails();
	const [overAllProgress, setOverAllProgress] = React.useState<any>({});
	const [okrData, setOkrData] = React.useState<any>({});
	const [myProgress, setMyProgress] = React.useState<any>({});
	const [fourWeeksDetails, setFourWeeksDetails] = React.useState<any>({});

	useEffect(() => {
		getMyProgress();
	}, []);

	const getMyProgress = async () => {
		let data = {
			cycleId: Number(cycleId) || 0,
			cycleStartDate: cycleStartDate.split('T')[0],
			cycleEndDate: cycleEndDate.split('T')[0],
			teamIds: [],
			okrNatureIds: [],
		};
		let okrData = `empId=${loginUser.employeeId}&cycle=${cycleId}&year=${year}`;
		const okrDetails: any = await dispatch(getAllOkrProgressDetails(okrData));
		const apiRes: any = await dispatch(getOkrProgressDetails(data));
		if (okrDetails && okrDetails.data.status === 200 && apiRes && apiRes.data.status === 200) {
			setOverAllProgress(apiRes.data.entity.myProgressOverall);
			let allRecords = [
				...apiRes.data?.entity.myOrgMemberProgressDetails,
				...apiRes.data?.entity?.myProgressDetails,
				...apiRes.data?.entity?.myTeamMemberProgressDetails,
			];
			// let maxVal = _.maxBy(allRecords, 'progress');
			setMyProgress(apiRes.data?.entity?.myProgressOverall);
			setFourWeeksDetails(apiRes.data?.entity);
			setOkrData(okrDetails.data.entity);
		}
	};

	return (
		<>
			<Box className='my-progress-left'>
				<Box className='col'>
					<Typography variant='h6'>{t('myProgressLabel')}</Typography>
					<ReportsGaugeChart
						isOrgReport={true}
						progress={myProgress?.myProgress}
						// memberCount={orgData?.entity?.memberCount}
						okrCount={okrData?.okrCount}
						krCount={okrData?.keyCount}
						opacity={0.5}
						radialCount={Enums.ONE}
						colors={['#E3E0AF']}
						labels={['Performance']}
						chartHight={'200'}
						paneBackgroundColor={'rgba(244, 241, 248, 0.5)'}
					/>
				</Box>
				<Box className='col'>
					<OkrStatus {...props} data={okrData} />
					<Box className='kr-confidence-list'>
						<Typography variant='h6'>{t('keyResultsConfidence')}</Typography>
						<List>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(1)} {t('highLabel')}
								</Typography>
								<Typography variant='body2' className='count'>
									{okrData.high}
								</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(2)} {t('mediumLabel')}
								</Typography>
								<Typography variant='body2' className='count'>
									{okrData.medium}
								</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(3)} {t('Low')}
								</Typography>
								<Typography variant='body2' className='count'>
									{okrData.low}
								</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(4)} {t('notSetLabel')}
								</Typography>
								<Typography variant='body2' className='count'>
									{okrData.notSet}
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
					reportsData={fourWeeksDetails}
					showLegend={true}
					maxValueRecord={{
						date: '2022-09-25T00:00:00',
						progress: 100,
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
