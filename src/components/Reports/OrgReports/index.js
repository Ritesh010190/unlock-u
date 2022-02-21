/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, Menu, MenuItem, IconButton, makeStyles, Tooltip, Icon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import {HeatChart} from '../Charts/HeatChart';

const OrgReports = (props) => {
	const {
		showLoader,
		getAvgOkrReport,
		getMostWeeklyKrReport,
		getWeeklyKrGrowthReport,
		getLeastRiskOkrReport,
		getTeamPerformance,
	} = props;

	const { t } = useTranslation();
	return (
		<div>
			<Typography>Reports</Typography>
			<Box className='reports-sync'>
				
				<Box>
					<HeatChart />
				</Box>
			</Box>
		</div>
	);
};

export default OrgReports;
