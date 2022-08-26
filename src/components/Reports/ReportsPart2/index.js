import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { ActivityGaugeChart } from './ActivityGaugeChart';
import { GaugeSeries } from './GaugeSeries';
// import { LineChart } from './LineChart';
import { ColumnComparison } from './ColumnComparison';
import { ColumnStackedGrouped } from './ColumnStackedGrouped';
import { TeamPerformanceDelta } from './TeamPerformanceDelta';

export const ReportsPart2 = (props) => {
	// console.log(props);

	return (
		<Box>
			<Typography variant='h2'>Welcome to Reports Part 2</Typography>
			<ActivityGaugeChart />
			<GaugeSeries />
			{/* <LineChart /> */}
			<ColumnComparison />
			<TeamPerformanceDelta />
			<ColumnStackedGrouped />
		</Box>
	);
};
