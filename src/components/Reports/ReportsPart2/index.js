import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { ActivityGaugeChart } from './ActivityGaugeChart';
import { GaugeSeries } from './GaugeSeries';
// import { LineChart } from './LineChart';
import { ColumnComparison } from './ColumnComparison';
import { ColumnStackedGrouped } from './ColumnStackedGrouped';
import { HeaderTooltip } from '../HeaderTooltip';
import { useTranslation } from 'react-i18next';
import { TeamPerformanceDelta } from './TeamPerformanceDelta';

export const ReportsPart2 = (props) => {
	// console.log(props);
	const { t } = useTranslation();
	return (
		<Box>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('myOkrProgressReportLabel')}</Typography>
					<HeaderTooltip tooltipText={t('okrProgressReportTooltipText')} btnId={'my-team-prg-tooltip'} />
				</Box>
				<Box className='reports-head-right'>Filter</Box>
			</Box>
			<Box className='reports-card col-full'>
				<ActivityGaugeChart />
			</Box>
			<GaugeSeries />
			{/* <LineChart /> */}
			<ColumnComparison />
			<TeamPerformanceDelta />
			<ColumnStackedGrouped />
		</Box>
	);
};
