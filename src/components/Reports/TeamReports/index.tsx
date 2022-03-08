/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, Menu, MenuItem, IconButton, makeStyles, Tooltip, Icon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CombinationChart } from '../Charts/CombinationChart';
import { HeaderTooltip } from '../HeaderTooltip';
import ReportFilter from '../Filters';
import RadialChart from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';
import { getLocalStorageItem } from '../../../services/StorageService';

const TeamReports = (props: any) => {
	const {
		showLoader,
		getAvgOkrReport,
		getMostWeeklyKrReport,
		getWeeklyKrGrowthReport,
		getLeastRiskOkrReport,
		getTeamPerformance,
		getLeadingTeamsDetails,
		leadingTeams,
	} = props;

	const { t } = useTranslation();
	const [overAllProgress, setOverAllProgress] = React.useState<any>({});
	const [anchorEl, setAnchorEl] = React.useState<boolean>(false);
	const [isFilterChanged, setIsFilterChanged] = React.useState<boolean>(false);
	const [teams, setTeams] = React.useState<any>([]);
	const [filterSelectionError, setFilterSelectionError] = React.useState<boolean>(false);
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const [teamsPreviousState, setTeamsPreviousState] = React.useState<any>([]);

	const handleFilterOption = (e: any, filterType: string, filterId?: number) => {
		const { checked } = e.target;
		let allTeams = [...teams];
		if (filterType === 'teams') {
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

	const handleClearAllFilter = () => { };

	const handleApplyFilter = () => { };

	const handleResetFilter = () => {
		let updateTeams = teams.map((item: any) => {
			return {
				...item,
				isChecked: true,
			};
		});
		setTeams(updateTeams);
		handleFilterBtnClick();
	};

	const handleFilterBtnClick = () => {
		setAnchorEl((prev) => !prev);
		setTeams(teamsPreviousState);
	};

	const handleClose = (event: any) => {
		setAnchorEl(false);
		setTeams(teamsPreviousState);
	};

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
		//Call Team data
		if (anchorEl) {
			let data = `cycleId=${currentCycleId}`;
			if (!leadingTeams.length) {
				getLeadingTeamsDetails(data);
			}
		}
	}, [anchorEl]);

	React.useEffect(() => {
		if (teams.length) {
			validateFilter();
			let allTeams = teams.filter((item: any) => item.isChecked).length === teams.length;
			if (!allTeams) {
				setIsFilterChanged(true);
			} else {
				setIsFilterChanged(false);
			}
		}
	}, [teams]);

	const validateFilter = () => {
		let findFilteredTeams = teams.filter((item: any) => item.isChecked);
		if (!findFilteredTeams.length) {
			setFilterSelectionError(true);
		} else {
			setFilterSelectionError(false);
		}
	};

	return (
		<>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('myTeamProgressReportLabel')}</Typography>
					<HeaderTooltip tooltipText={t('teamOkrProgressReportTooltipText')} />
				</Box>
				<Box className='reports-head-right'>
					<ReportFilter
						{...props}
						toolTipText={t('filterTeamOkrTooltip')}
						teams={teams}
						isSencondFilters={false}
						handleFilterOption={handleFilterOption}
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

			{/* <Box className='reports-card col-full'>
				<Box className='reports-sync'>
					<Box>
						<CombinationChart {...props} t={t} color1={'#8FC3F6'} color2={'#45E7BA'} color3={'#FA989D'} />
					</Box>
				</Box>
			</Box> */}
		</>
	);
};

export default TeamReports;
