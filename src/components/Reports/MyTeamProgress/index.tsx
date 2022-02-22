import { Box, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from '../../Common/OKRButton';
import { RadialChart } from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';
import { ReportsFilterIcon, ReportsTooltipIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import ReportFilter from '../Filters';

const MyTeamsProgress: React.FC<any> = (props: any) => {
	const { teamData, getTeamProgressDetails, okrNatures } = props;
	const { t } = useTranslation();
	const [nature, setNature] = React.useState<any>([]);
	React.useEffect(() => {
		//Call Team data
		getTeamProgress();
	}, []);

	React.useEffect(() => {
		if (okrNatures?.okrNature && okrNatures?.okrNature.length) {
			let checkItem = okrNatures.okrNature.map((item: any) => {
				return {
					...item,
					isChecked: true
				}
			})
			setNature(checkItem);
		}
	}, [okrNatures]);

	React.useEffect(() => {
		props.getOkrMasterData();
	}, []);

	const getTeamProgress = () => {
		const data = `id=${1}`
		getTeamProgressDetails(data);
	}

	const handleFilterOption = (e: any, filterType: string, filterId?: number) => {
		// e.preventDefault();
		const { checked } = e.target;
		let natures = [...nature];
		if (filterType === 'natureOfOkr') {
			let updateNature = natures.map((item: any) => {
				if (item.okrNatureId === filterId) {
					return {
						...item,
						isChecked: checked,
					};
				}
				return item;
			});
			setNature(updateNature);
		} else if (filterType === 'selectAllNature') {
			let updateNature = natures.map((item: any) => {
				return {
					...item,
					isChecked: checked,
				};
			});
			setNature(updateNature);
		}
	}

	const handleClearAllFilter = () => {

	}

	const handleApplyFilter = () => {

	}

	const handleResetFilter = () => {
		let natures = [...nature];
		let updateNature = natures.map((item: any) => {
			return {
				...item,
				isChecked: true,
			}
		});
		setNature(updateNature);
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
					<ReportFilter
						{...props}
						secondFiltersOption={nature}
						handleFilterOption={handleFilterOption}
						handleClearAllFilter={handleClearAllFilter}
						handleApplyFilter={handleApplyFilter}
						handleResetFilter={handleResetFilter}
					/>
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
