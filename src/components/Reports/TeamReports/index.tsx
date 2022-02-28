/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, Menu, MenuItem, IconButton, makeStyles, Tooltip, Icon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CombinationChart } from '../Charts/CombinationChart';
import { HeaderTooltip } from '../HeaderTooltip';
import ReportFilter from '../Filters';
import RadialChart from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';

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
	const [overAllProgress, setOverAllProgress] = React.useState<any>({});
	return (
		<>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('myTeamProgressReportLabel')}</Typography>
					<HeaderTooltip tooltipText={t('teamOkrProgressReportTooltipText')} />
				</Box>
				<Box className='reports-head-right'></Box>
			</Box>
			<Box className='reports-card col-full'>
				<Box className='report-col col-one-third'>
					<Typography variant='h4'>{t('overallPerformanceLabel')}</Typography>
					<RadialChart
						{...props}
						t={t}
						teamOkrProgress={true}
						color1={'#8FC3F6'}
						color2={'#45E7BA'}
						color3={'#FA989D'}
						overAllProgress={overAllProgress}
					/>
				</Box>
				<Box className='report-col col-two-thirds'>
					<Typography variant='h4'>{t('fourWeekReportLabel')}</Typography>
					<Line {...props} t={t} teamOkrProgress={true} color1={'#8FC3F6'} color2={'#45E7BA'} color3={'#FA989D'} />
				</Box>
			</Box>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('myTeamloadDistnText')}</Typography>
					<HeaderTooltip tooltipText={t('teamLoadDistributionTooltipText')} />
				</Box>
				<Box className='reports-head-right'></Box>
			</Box>
			<Box className='reports-card col-full'>
				<Box className='reports-sync'>
					<Box>
						<CombinationChart />
					</Box>
				</Box>
			</Box>
		</>
	);
};

export default TeamReports;
