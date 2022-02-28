import { Box, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from '../../Common/OKRButton';
import RadialChart from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';
import { ReportsTooltipIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import ReportFilter from '../Filters';
import { getLocalStorageItem } from '../../../services/StorageService';
import { getUserDetails } from '../../../config/utils';
import { HeaderTooltip } from '../HeaderTooltip';

const MyTeamsProgress: React.FC<any> = (props: any) => {
	const { getOkrProgressDetails, okrNatures, getLeadingTeamsDetails, leadingTeams } = props;
	const { t } = useTranslation();
	const [nature, setNature] = React.useState<any>([]);
	const [teams, setTeams] = React.useState<any>([]);
	const [isFilterChanged, setIsFilterChanged] = React.useState<boolean>(false);

	const [teamsPreviousState, setTeamsPreviousState] = React.useState<any>([]);
	const [naturePreviousState, setNaturePreviousState] = React.useState<any>([]);
	const [filterSelectionError, setFilterSelectionError] = React.useState<boolean>(false);
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const [anchorEl, setAnchorEl] = React.useState<boolean>(false);
	const [overAllProgress, setOverAllProgress] = React.useState<any>({});

	const cycleId = getLocalStorageItem('cycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || '';
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || '';
	const loginUser = getUserDetails();

	const handleFilterBtnClick = () => {
		setAnchorEl((prev) => !prev);
	};
	const handleClose = (event: any) => {
		setAnchorEl(false);
		setNature(naturePreviousState);
		setTeams(teamsPreviousState);
	};

	React.useEffect(() => {
		//Call Team data
		if (anchorEl) {
			let data = `cycleId=${currentCycleId}`;
			if (!leadingTeams.length) {
				getLeadingTeamsDetails(data);
			}
			if (!okrNatures?.okrNature) {
				props.getOkrMasterData();
			}
		}
	}, [anchorEl]);

	React.useEffect(() => {
		if (cycleStartDate && cycleEndDate) {
			getTeamProgress();
		}
	}, []);

	React.useEffect(() => {
		if (leadingTeams.length) {
			let checkItem = leadingTeams.map((item: any) => {
				return {
					...item,
					isChecked: true,
				};
			});
			setTeams(checkItem);
			setTeamsPreviousState(checkItem);
		}
	}, [leadingTeams]);

	React.useEffect(() => {
		if (okrNatures?.okrNature && okrNatures?.okrNature.length) {
			let checkItem = okrNatures.okrNature.map((item: any) => {
				return {
					...item,
					isChecked: true,
				};
			});
			setNature(checkItem);
			setNaturePreviousState(checkItem);
		}
	}, [okrNatures]);

	const getTeamProgress = async () => {
		const data = {
			cycleId: Number(cycleId) || 0,
			cycleStartDate: new Date(cycleStartDate),
			cycleEndDate: new Date(cycleEndDate),
			teamIds: [],
			okrNatureIds: [],
		};
		const apiRes = await getOkrProgressDetails(data);
		if (apiRes && apiRes.data.status === 200) {
			setOverAllProgress(apiRes.data.entity.myProgressOverall);
		}
	};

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
	};

	React.useEffect(() => {
		let allTeams;
		let allNatures;
		if (teams.length && nature.length) {
			validateFilter();
			allTeams = teams.filter((item: any) => item.isChecked).length === teams.length;
			allNatures = nature.filter((item: any) => item.isChecked).length === nature.length;
			if (!allTeams || !allNatures) {
				setIsFilterChanged(true);
			} else {
				setIsFilterChanged(false);
			}
		}
	}, [teams, nature]);

	const validateFilter = () => {
		let findFilteredTeams = teams.filter((item: any) => item.isChecked);
		let findFilteredNatures = nature.filter((item: any) => item.isChecked);
		if (!findFilteredTeams.length && !findFilteredNatures.length) {
			setFilterSelectionError(true);
		} else {
			setFilterSelectionError(false);
		}
	};

	const handleApplyFilter = () => {
		setNaturePreviousState(nature);
		setTeamsPreviousState(teams);
		handleFilterBtnClick();
	};

	const handleResetFilter = () => {
		let natures = [...nature];
		let updateNature = natures.map((item: any) => {
			return {
				...item,
				isChecked: true,
			};
		});
		let updateTeams = teams.map((item: any) => {
			return {
				...item,
				isChecked: true,
			};
		});
		setNature(updateNature);
		setTeams(updateTeams);
		handleFilterBtnClick();
	};

	const handleClearAllFilter = () => {};

	return (
		<>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('myOkrProgressReportLabel')}</Typography>

					<HeaderTooltip tooltipText={t('okrProgressReportTooltipText')} />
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
						isFilterChanged={isFilterChanged}
					/>
				</Box>
			</Box>
			<Box className='reports-card col-full'>
				<Box className='report-col col-one-third'>
					<Typography variant='h4'>
						{t('overallPerformanceLabel')}
						<span>{t('overAllCurrentDate', { currentDate: '18th Feb 2022' })}</span>
					</Typography>
					<RadialChart
						{...props}
						t={t}
						overAllProgress={overAllProgress}
						loginUser={loginUser}
						color1={'#6C5BFA'}
						color2={'#8FC3F6'}
						color3={'#FA989D'}
					/>
				</Box>
				<Box className='report-col col-two-thirds'>
					<Typography variant='h4'>{t('fourWeekReportLabel')}</Typography>
					<Line
						{...props}
						t={t}
						overAllProgress={overAllProgress}
						color1={'#6C5BFA'}
						color2={'#8FC3F6'}
						color3={'#FA989D'}
					/>
				</Box>
			</Box>
		</>
	);
};

export default MyTeamsProgress;
