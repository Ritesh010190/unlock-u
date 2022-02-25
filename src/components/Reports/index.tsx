/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef, Fragment } from 'react';
import { Box, Tooltip, Typography } from '@material-ui/core';
import { Line } from './Charts/splineChart';
import { Header } from './Header';
import { ReportTabPanel } from './HeaderTabs';
import { useTranslation } from 'react-i18next';
import './style/main.scss';
import MyTeamsProgress from './MyTeamProgress';
import OrgReports from './OrgReports';
import TeamReports from './TeamReports';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import noRecordFound from '../../images/no-reports-img.svg';
import MyEngagementReport from './MyEngagementReport';
import { getLocalStorageItem } from '../../services/StorageService';
const Reports = (props: any) => {
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const { t } = useTranslation();
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate');
	const [isCurrentCycle, setIsCurrentCycle] = useState<boolean>(false);

	useEffect(() => {
		if (cycleId !== currentCycleId) {
			setIsCurrentCycle(false);
		} else {
			setIsCurrentCycle(true);
		}
	}, []);

	return (
		<>
			{isCurrentCycle ? (
				<Fragment>
					<Header tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					<Box className='page-content-wrapper'>
						<Box className='okr-reports-area'>
							<ReportTabPanel value={tabSelected} index={0}>
								<MyTeamsProgress {...props} />
								<MyEngagementReport {...props} />
							</ReportTabPanel>
							<ReportTabPanel value={tabSelected} index={1}>
								<TeamReports {...props} />
							</ReportTabPanel>
							<ReportTabPanel value={tabSelected} index={2}>
								<OrgReports {...props} />
							</ReportTabPanel>
						</Box>
					</Box>
				</Fragment>
			) : (
				<Box className='no-records-area'>
					<Box className='no-record-message'>
						<Typography variant='h2' component='h2'>
							Oops! No Report Available
						</Typography>
						<Typography variant='h4'>
							There are no reports available for Q3 2019 in the system. Please select a different timeframe.
						</Typography>
						<AnimatedIcon
							className='no-record-img'
							width='530'
							type='image/svg+xml'
							alt={'No Reports Available'}
							imagePath={noRecordFound}
						/>
					</Box>
				</Box>
			)}
		</>
	);
};

export default Reports;
