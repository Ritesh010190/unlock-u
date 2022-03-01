/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef, Fragment } from 'react';
import { Box } from '@material-ui/core';
import { Header } from './Header';
import { ReportTabPanel } from './HeaderTabs';
import { useTranslation } from 'react-i18next';
import './style/main.scss';
import MyTeamsProgress from './MyTeamProgress';
import OrgReports from './OrgReports';
import TeamReports from './TeamReports';
import MyEngagementReport from './MyEngagementReport';
import { getLocalStorageItem } from '../../services/StorageService';
import NoReports from './NoReports';
const Reports = (props: any) => {
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const { t } = useTranslation();
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate');
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || null;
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
				<NoReports t={t} />
			)}
		</>
	);
};

export default Reports;
