import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { OkrStatus } from '../Common/OkrStatus';
import { ReportsGaugeChart } from '../Reports/HighchartReports/ReportsGaugeChart';
import { Enums } from '../../config/enums';
import { ReportsLineChart } from '../Reports/HighchartReports/ReportsLineChart';
import { CHART_COLOR } from '../../config/constant';
import { confidenceIcon } from '../../config/utils';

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
					<Box className='kr-confidence-list'>
						<Typography variant='h6'>Key Result's Confidence</Typography>
						<List>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(1)} {t('highLabel')}
								</Typography>
								<Typography variant='body2' className='count'>2</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(2)} {t('mediumLabel')}
								</Typography>
								<Typography variant='body2' className='count'>2</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(3)} {t('Low')}
								</Typography>
								<Typography variant='body2' className='count'>2</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2' className='confidence-label'>
									{confidenceIcon(4)} {t('notSetLabel')}
								</Typography>
								<Typography variant='body2' className='count'>2</Typography>
							</ListItem>
						</List>
					</Box>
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
