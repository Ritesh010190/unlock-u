/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, Menu, MenuItem, IconButton, makeStyles, Tooltip, Icon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AppleWatchGauge } from './circular';

const Reports = (props) => {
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
			<AppleWatchGauge/>
			
		</div>
	);
};

export default Reports;
