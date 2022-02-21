import { Box, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from '../../Common/OKRButton';
import { RadialChart } from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';
import { ReportsFilterIcon, ReportsTooltipIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import ReportFilter from '../Filters';

const MyTeamsProgress: React.FC<any> = (props: any) => {
	const { teamData, getTeamProgressDetails } = props;
	const { t } = useTranslation();
	React.useEffect(() => {
		//Call Team data
		getTeamProgress();
	}, []);

	const getTeamProgress = () => {
		const data = `id=${1}`
		getTeamProgressDetails(data);
	}

	const handleFilterOption = (e: any, filterType: string) => {

	}

	const handleClearAllFilter = () => {

	}

	return (
		<>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('myOkrProgressReportLabel')}</Typography>
					<Tooltip title={'Test'} arrow>
						<OKRButton icon={<ReportsTooltipIcon />} />
					</Tooltip>
				</Box>
				<Box className='reports-head-right'>
					<ReportFilter {...props}
						handleFilterOption={handleFilterOption}
						handleClearAllFilter={handleClearAllFilter} />
				</Box>
			</Box>
			<Box className='reports-card col-full'>
				<Box className='report-col col-one-third'>
					<Typography variant='h4'>{t('overallPerformanceLabel')}</Typography>
					<RadialChart {...props} t={t} />
				</Box>
				<Box className='report-col col-two-thirds'>
					<Typography variant='h4'>{t('fourWeekReportLabel')}</Typography>
					<Line />
				</Box>
			</Box>
		</>
	);
};

export default MyTeamsProgress;
