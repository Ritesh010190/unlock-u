/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box } from '@material-ui/core';
import { AppleWatchGauge } from './circular';
import { Line } from './splineChart';
import { Header } from './Header';
import { ReportTabPanel } from './HeaderTabs';
import './style/main.scss';

const Reports = (props: any) => {
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	return (
		<>
			<Header tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
			<Box className='page-content-wrapper'>
				<ReportTabPanel value={tabSelected} index={0}>
					<Box className='reports-sync'>
						<Box
							style={{
								float: 'left',
							}}
						>
							<AppleWatchGauge />
						</Box>
						<Box>
							<Line />
						</Box>
					</Box>
				</ReportTabPanel>
				<ReportTabPanel value={tabSelected} index={1}>
					Team Report
				</ReportTabPanel>
				<ReportTabPanel value={tabSelected} index={2}>
					Org Report
				</ReportTabPanel>
			</Box>
		</>
	);
};

export default Reports;
