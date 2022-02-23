import { Box, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from '../../Common/OKRButton';
import { RadialChart } from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';
import { ReportsFilterIcon, ReportsTooltipIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import ReportFilter from '../Filters';
import { getLocalStorageItem } from '../../../services/StorageService';

const MyTeamsProgress: React.FC<any> = (props: any) => {
	const { teamData, getTeamProgressDetails, okrNatures, getLeadingTeamsDetails, leadingTeams } = props;
	const { t } = useTranslation();
	const [nature, setNature] = React.useState<any>([]);
	const [teams, setTeams] = React.useState<any>([]);

	const [teamsPreviousState, setTeamsPreviousState] = React.useState<any>([]);
	const [naturePreviousState, setNaturePreviousState] = React.useState<any>([]);
	const [filterSelectionError, setFilterSelectionError] = React.useState<boolean>(false);
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;

	const [anchorEl, setAnchorEl] = React.useState<boolean>(false);
	const handleFilterBtnClick = (event: any) => {
		setAnchorEl((prev) => !prev);
	};
	const handleClose = (event: any) => {
		setAnchorEl(false);
	};

	React.useEffect(() => {
		//Call Team data
		let data = `cycleId=${currentCycleId}`;
		getTeamProgress();
		if (!leadingTeams.length) {
			getLeadingTeamsDetails(data);
		}
	}, []);

	React.useEffect(() => {
		if (leadingTeams.length) {
			let checkItem = leadingTeams.map((item: any) => {
				return {
					...item,
					isChecked: true
				}
			})
			setTeams(checkItem);
		}
	}, [leadingTeams]);

	React.useEffect(() => {
		if (okrNatures?.okrNature && okrNatures?.okrNature.length) {
			let checkItem = okrNatures.okrNature.map((item: any) => {
				return {
					...item,
					isChecked: true
				}
			});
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
		let allTeams = [...teams];
		let numOfFilters = 0;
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
		} else if (filterType === 'teams') {
			let updateTeams = allTeams.map((item: any) => {
				if (item.teamId === filterId) {
					return {
						...item,
						isChecked: checked,
					};
				}
				return item;
			});
			setTeams(updateTeams);
		} else if (filterType === 'selectAllTeam') {
			let updateTeams = allTeams.map((item: any) => {
				return {
					...item,
					isChecked: checked,
				};
			});
			setTeams(updateTeams);
		}
	}

	React.useEffect(() => {
		validateFilter();
	}, [teams, nature]);

	const validateFilter = () => {
		let findFilteredTeams = teams.filter((item: any) => item.isChecked);
		let findFilteredNatures = nature.filter((item: any) => item.isChecked);
		if (!findFilteredTeams.length && !findFilteredNatures.length) {
			setFilterSelectionError(true);
		} else {
			setFilterSelectionError(false);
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
		let updateTeams = teams.map((item: any) => {
			return {
				...item,
				isChecked: true,
			}
		});
		setNature(updateNature);
		setTeams(updateTeams);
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
						teams={teams}
						handleFilterOption={handleFilterOption}
						handleClearAllFilter={handleClearAllFilter}
						handleApplyFilter={handleApplyFilter}
						handleResetFilter={handleResetFilter}
						handleFilterBtnClick={handleFilterBtnClick}
						handleClose={handleClose}
						filterSelectionError={filterSelectionError}
						anchorEl={anchorEl}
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
