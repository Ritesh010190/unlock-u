import { Box, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from '../../Common/OKRButton';
import RadialChart from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';
import { ReportsTooltipIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import ReportFilter from '../Filters';
import { getLocalStorageItem } from '../../../services/StorageService';
import { formatDate, getUserDetails } from '../../../config/utils';
import { HeaderTooltip } from '../HeaderTooltip';
import _ from 'lodash';
import moment from 'moment';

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
	const [dataLoaded, setDataLoaded] = React.useState<boolean>(false);
	const [overAllProgress, setOverAllProgress] = React.useState<any>({});
	const [reportsData, setReportsData] = React.useState<any>({});

	const cycleId = getLocalStorageItem('cycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || '';
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || '';
	const loginUser = getUserDetails();

	React.useEffect(() => {
		if (dataLoaded) {
			let sampleData = {
				"myProgressOverall": {
					"myProgress": 0,
					"myTeamMemberProgress": 0,
					"myOrgMemberProgress": 0,
					"progressDate": "2022-02-28T07:15:51.7400825+00:00"
				},
				"dateDetails": [
					"2022-02-25T00:00:00Z",
					"2022-02-18T00:00:00Z",
					"2022-02-11T00:00:00Z",
					"2022-02-04T00:00:00Z"
				],
				"myProgressDetails": [
					{
						"date": "2022-02-25T00:00:00Z",
						"progress": 0,
						"okrCount": 9,
						"krCount": 9
					},
					{
						"date": "2022-02-28T07:15:51.7502162+00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0
					},
					{
						"date": "2022-02-28T07:15:51.7503969+00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0
					},
					{
						"date": "2022-02-28T07:15:51.7505502+00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0
					}
				],
				"myTeamMemberProgressDetails": [
					{
						"date": "2022-02-25T00:00:00Z",
						"progress": 0,
						"okrCount": 9,
						"krCount": 9,
						"teamDetails": [
							{
								"teamId": 24,
								"teamName": " Infopro Learning Inc. ",
								"memberCount": 1
							},
							{
								"teamId": 451,
								"teamName": " star kid child ",
								"memberCount": 1
							}
						]
					},
					{
						"date": "0001-01-01T00:00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0,
						"teamDetails": []
					},
					{
						"date": "0001-01-01T00:00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0,
						"teamDetails": []
					},
					{
						"date": "0001-01-01T00:00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0,
						"teamDetails": []
					}
				],
				"myOrgMemberProgressDetails": [
					{
						"date": "2022-02-25T00:00:00Z",
						"progress": 0,
						"okrCount": 73,
						"krCount": 93
					},
					{
						"date": "0001-01-01T00:00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0
					},
					{
						"date": "0001-01-01T00:00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0
					},
					{
						"date": "0001-01-01T00:00:00",
						"progress": 0,
						"okrCount": 0,
						"krCount": 0
					}
				]
			}
			if(reportsData?.myOrgMemberProgressDetails?.length){
				let myOrgs = reportsData?.myOrgMemberProgressDetails.map((org: any) => {
					return {
						...org,
						x: new Date(2022, 5, 1),
						y: 10,
					}
				});
				setReportsData({
					...reportsData,
					myOrgMemberProgressDetails: myOrgs,
				});
				console.log(myOrgs);
			}
		}
	}, [dataLoaded]);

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
		let data = {};
		if (anchorEl) {
			let selectedTeams = [...teams];
			let selectedNature = [...nature];
			let getFilterList = _.filter(selectedTeams, 'isChecked');
			let getFilteredNature = _.filter(selectedNature, 'isChecked');
			data = {
				cycleId: Number(cycleId) || 0,
				cycleStartDate: new Date(cycleStartDate),
				cycleEndDate: new Date(cycleEndDate),
				teamIds: _.map(getFilterList, 'teamId'),
				okrNatureIds: _.map(getFilteredNature, 'okrNatureId'),
			};
		} else {
			data = {
				cycleId: Number(cycleId) || 0,
				cycleStartDate: new Date(cycleStartDate),
				cycleEndDate: new Date(cycleEndDate),
				teamIds: [],
				okrNatureIds: [],
			}
		}
		const apiRes = await getOkrProgressDetails(data);
		if (apiRes && apiRes.data.status === 200) {
			setOverAllProgress(apiRes.data.entity.myProgressOverall);
			setReportsData(apiRes.data.entity);
			setDataLoaded(true);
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
		getTeamProgress();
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
		getTeamProgress();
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
