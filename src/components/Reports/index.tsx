/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Tooltip, Typography } from '@material-ui/core';
import { CircularChart } from './CircularChart';
import { Line } from './splineChart';
import { Header } from './Header';
import { ReportTabPanel } from './HeaderTabs';
import { useTranslation } from 'react-i18next';
import './style/main.scss';
import { OKRButton } from '../Common/OKRButton';
import { ReportsFilterIcon, ReportsTooltipIcon } from './svg/CommonSvgIcon';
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
						<Box className='reports-head'>
							<Box className='reports-head-left'>
								<Typography variant='h2'>{t('myOkrProgressReportLabel')}</Typography>
								<Tooltip title={'Test'} arrow>
									<OKRButton icon={<ReportsTooltipIcon />} />
								</Tooltip>
							</Box>
							<Box className='reports-head-right'>
								<OKRButton icon={<ReportsFilterIcon />} text='Filters' />
							</Box>
						</Box>
						<Box className='reports-card'>
							<Box>
								<CircularChart {...props} t={t} />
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
			</Box>
		</>
	);
};

export default Reports;
