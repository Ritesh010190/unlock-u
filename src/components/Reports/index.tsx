/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box } from '@material-ui/core';
import { Header } from './Header';
import { ReportTabPanel } from './HeaderTabs';
import { useTranslation } from 'react-i18next';
import './style/main.scss';
import MyTeamsProgress from './MyTeamProgress';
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
						<MyTeamsProgress />
					</ReportTabPanel>
					<ReportTabPanel value={tabSelected} index={1}>
						Team Report
					</ReportTabPanel>
					<ReportTabPanel value={tabSelected} index={2}>
						Org Report
					</ReportTabPanel>
				</Box>
			</Box>
		</>
	);
};

export default Reports;
