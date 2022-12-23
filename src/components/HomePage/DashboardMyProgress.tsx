import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { OkrStatus } from '../Common/OkrStatus';
import { ReportsGaugeChart } from '../Reports/HighchartReports/ReportsGaugeChart';
import { Enums } from '../../config/enums';
import { ReportsLineChart } from '../Reports/HighchartReports/ReportsLineChart';
import { CHART_COLOR } from '../../config/constant';

export const DashboardMyProgress: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='my-progress-left'>
				<Box className='col'>
					<Typography variant='h6'>{t('myProgressLabel')}</Typography>
					<ReportsGaugeChart
						isOrgReport={true}
						// progress={orgData?.entity?.teamProgress}
						// memberCount={orgData?.entity?.memberCount}
						// okrCount={orgData?.entity?.okrCount}
						// krCount={orgData?.entity?.krCount}
						opacity={0.5}
						radialCount={Enums.ONE}
						colors={['#E3E0AF']}
						labels={['Performance']}
						chartHight={'140'}
						paneBackgroundColor={'rgba(244, 241, 248, 0.5)'}
					/>
				</Box>
				<Box className='col'>
					<OkrStatus {...props} />
				</Box>
			</Box>
			<Box className='my-progress-right'>
				<Typography variant='h6'>4 Weeks Objectives & Key Results Progress</Typography>
				<ReportsLineChart
					t={t}
					dataLoaded={true}
					overAllProgress={{}}
					reportsData={{}}
					showLegend={true}
					maxValueRecord={100}
					colors={CHART_COLOR}
					labels={[t('meLabel'), t('myTeamsMemberLabel'), t('orgMembersLabel')]}
					toolTipPostfix={'%'}
					xAxisText={'Weeks'}
					yAxisText={'Engagement'}
					isEngagement={true}
				/>
			</Box>
		</>
	);
};
