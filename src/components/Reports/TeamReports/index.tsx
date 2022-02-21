/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, Menu, MenuItem, IconButton, makeStyles, Tooltip, Icon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CombinationChart } from '../Charts/CombinationChart';


const TeamReports = (props: any) => {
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
					<CombinationChart />
				</Box>
			</Box>
		</div>
	);
};

export default TeamReports;
