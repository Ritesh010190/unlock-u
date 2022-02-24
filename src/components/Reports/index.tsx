/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Tooltip, Typography } from '@material-ui/core';
import { Line } from './Charts/splineChart';
import { Header } from './Header';
import { ReportTabPanel } from './HeaderTabs';
import { useTranslation } from 'react-i18next';
import './style/main.scss';
import MyTeamsProgress from './MyTeamProgress';
import OrgReports from './OrgReports';
import TeamReports from './TeamReports';
const Reports = (props: any) => {
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const { t } = useTranslation();
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	return (
		<>
			<Header tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
			<Box className='page-content-wrapper'>
				<Box className='okr-reports-area'>
					<ReportTabPanel value={tabSelected} index={0}>
						<MyTeamsProgress {...props} />
					</ReportTabPanel>
					<ReportTabPanel value={tabSelected} index={1}>
						<TeamReports {...props} />
					</ReportTabPanel>
					<ReportTabPanel value={tabSelected} index={2}>
						<OrgReports {...props} />
					</ReportTabPanel>
				</Box>
			</Box>
		</>
	);
};

export default Reports;
