import { Box, Typography } from '@material-ui/core';
import * as React from 'react';
import { Line } from '../Charts/splineChart';
import { useTranslation } from 'react-i18next';
import ReportFilter from '../Filters';
import { getLocalStorageItem } from '../../../services/StorageService';
import { CombinationChart } from '../Charts/CombinationChart';
import { HeaderTooltip } from '../HeaderTooltip';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import _ from 'lodash';

const MyEngagementReport: React.FC<any> = (props: any) => {
	const {
		getTeamProgressDetails,
		okrNatures,
		getLeadingTeamsDetails,
		leadingTeams,
		headTitle,
		headTitleTooltip,
		color1,
		color2,
		color3,
		getEngagementOverallProgress,
	} = props;
	const { t } = useTranslation();
	const [nature, setNature] = React.useState<any>([]);
	const [teams, setTeams] = React.useState<any>([]);
	const [isFilterChanged, setIsFilterChanged] = React.useState<boolean>(false);

	const [teamsPreviousState, setTeamsPreviousState] = React.useState<any>([]);
	const [maxOverAllProgress, setMaxOverAllProgress] = React.useState<number>(0);
	const [naturePreviousState, setNaturePreviousState] = React.useState<any>([]);
	const [filterSelectionError, setFilterSelectionError] = React.useState<boolean>(false);
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const [reportsData, setReportsData] = React.useState<any>({});
	const [engagementData, setEngagementData] = React.useState<any>({});
	const [maxValueRecord, setMaxValueRecord] = React.useState<any>({});
	const [dataLoaded, setDataLoaded] = React.useState<boolean>(false);
	const [anchorEl, setAnchorEl] = React.useState<boolean>(false);
	const { enqueueSnackbar } = useSnackbar();
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || '';
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || '';
	const cycleId = getLocalStorageItem('cycleId') || 0;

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
			getOverAllProgress();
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

	const preparePerformanceData = (data: any) => {
		let responseData = { ...data };
		let overAllData = [];
		for (let key in responseData.myEngagementProgressOverall) {
			if (responseData.myEngagementProgressOverall.hasOwnProperty(key)) {
				overAllData.push({
					color:
						key === 'myEngagementProgress'
							? '#6C5BFA'
							: key === 'myOrgMemberEngagementProgress'
							? '#FA989D'
							: key === 'myTeamMemberEngagementProgress'
							? '#8FC3F6'
							: '',
					month:
						key === 'myEngagementProgress'
							? 'My Engagement Progress'
							: key === 'myOrgMemberEngagementProgress'
							? 'My OrgMember Engagement Progress'
							: key === 'myTeamMemberEngagementProgress'
							? 'My Team Member Engagement Progress'
							: '',
					sales: responseData.myEngagementProgressOverall[key],
				});
			}
		}
		let getMax = _(responseData.myEngagementProgressOverall).values().max();
		setMaxOverAllProgress(getMax);
		responseData.myEngagementProgressOverall = overAllData;
		return responseData;
	};

	const prepareChartData = (chartData: any) => {
		let data = chartData.map((org: any) => {
			return {
				...org,
				x: new Date(org.date),
				y: org.progress,
			};
		});
		return data;
	};

	const getOverAllProgress = async () => {
		let data = {};
		data = {
			cycleStartDate: new Date(cycleStartDate),
			cycleEndDate: new Date(cycleEndDate),
			teamIds: [],
		};
		const apiRes = await getEngagementOverallProgress(data);
		if (apiRes && apiRes.data.status === 200) {
			let res = apiRes.data?.entity;
			setEngagementData(preparePerformanceData(apiRes.data.entity));
			let allRecords = [
				...res.myOrgMemberEngagementDetails,
				...res.myEngagementProgressDetails,
				...res.myTeamMemberEngagementDetails,
			];
			let maxVal = _.maxBy(allRecords, 'progress');
			setMaxValueRecord(maxVal);
			setDataLoaded(true);
			setReportsData({
				myOrgMemberProgressDetails: prepareChartData(res.myOrgMemberEngagementDetails),
				myProgressDetails: prepareChartData(res.myEngagementProgressDetails),
				myTeamMemberProgressDetails: prepareChartData(res.myTeamMemberEngagementDetails),
			});
		} else {
			enqueueSnackbar(t('internalServerError'), {
				variant: 'error',
				autoHideDuration: 2000,
			});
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
					<Typography variant='h2'>{headTitle}</Typography>
					<HeaderTooltip tooltipText={headTitleTooltip} />
				</Box>
				<Box className='reports-head-right'>
					<ReportFilter
						{...props}
						isSencondFilters={false}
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
						<span>{t('overAllCurrentDate', { currentDate: moment(new Date()).format('DD-MM-YYYY') })}</span>
					</Typography>
					<CombinationChart
						progress={maxOverAllProgress}
						engagementData={engagementData}
						{...props}
						t={t}
						color1={color1}
						color2={color2}
						color3={color3}
					/>
				</Box>
				<Box className='report-col col-two-thirds'>
					<Typography variant='h4'>{t('fourWeekReportLabel')}</Typography>
					<Line
						{...props}
						t={t}
						color1={color1}
						color2={color2}
						color3={color3}
						dataLoaded={dataLoaded}
						maxValueRecord={maxValueRecord}
						reportsData={reportsData}
					/>
				</Box>
			</Box>
		</>
	);
};

export default MyEngagementReport;
