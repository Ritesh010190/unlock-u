import React, { Fragment, useState, useEffect } from 'react';
import { Box, Typography, Button, Menu, MenuItem, IconButton, makeStyles } from '@material-ui/core';
import Header from './Header';
import OkrProgressChart from './OkrProgressChart/index';
import WeeklyKRChart from './WeeklyKRChart/index';
import WeeklyKRGrowthChart from './WeeklyKRGrowthChart/index';
import { getLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd } from '../../config/utils';
import ExpandMoreOutlinedIcon from '@material-ui/icons/ExpandMoreOutlined';
import { FullScreenIcon, ReCenterIcon } from '../../config/svg/GlobalSvg';
import OKRChart from './OKRChart';
import '../../styles/reports.scss';

const useStyle = makeStyles((theme) => ({
	fullScreen: {
		width: '100%',
	},
	hideDisplay: {
		display: 'none',
	},
}));

const Reports = (props) => {
	const { getAvgOkrReport, getMostWeeklyKrReport, getWeeklyKrGrowthReport } = props;
	const classes = useStyle();
	const [anchorEl, setAnchorEl] = useState(null);
	const [isFullScreen, setIsFullScreen] = useState(false);
	const [chartIndex, setChartIndex] = useState(0);
	const [KRWeek, setKRWeek] = useState(6);
	const [chartData, setChartData] = useState([]);
	const [weeklyKrKey, setWeeklyKrKey] = useState(0);
	const [showAllKR, setShowAllKR] = useState(false);

	const getAllKRCount = (chartData) =>
		chartData.length > 0 &&
		chartData.filter((data) => data.value.config.url.includes('KrUpdateGrowthCycle'))[0].value.data.entity.week2.length;

	useEffect(() => {
		callApis();
	}, []);

	const callApis = () => {
		try {
			Promise.allSettled([
				getAvgOkrReport(getUserDetails()),
				getMostWeeklyKrReport(getUserDetails()),
				getWeeklyKrGrowthReport(getUserDetails()),
			]).then((response) => {
				console.log(response);
				if (response) {
					setChartData(response);
				}
			});
		} catch (e) { }
	};

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = (event, weekNumber, showAllKR) => {
		setAnchorEl(null);
		weekNumber !== '' && setKRWeek(weekNumber);
		setWeeklyKrKey(weekNumber);
		showAllKR ? setShowAllKR(true) : setShowAllKR(false);
	};

	const getUserDetails = (type) => {
		const { currentYear } = getQuarterStartEnd();
		const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
		const employeeId = userDetail ? userDetail.employeeId : 0;
		const selectedYear = getLocalStorageItem('year') || currentYear;
		const cycleId = getLocalStorageItem('cycleId') || 0;
		const orgId = userDetail.organisationId;
		if (type === 'feedback') {
			return `empId=${employeeId}`;
		} else if (type === 'bubble') {
			return `empId=${employeeId}&cycle=${cycleId}&orgId=${orgId}&year=${selectedYear} `;
		}
		return `empId=${employeeId}&cycleId=${cycleId}&year=${selectedYear} `;
	};

	const clickFullScreenHandle = (event, index, chartName) => {
		setIsFullScreen((prev) => !prev);
		setChartIndex(index);
		setWeeklyKrKey(index);
	};
	const clickExitFullScreenHandle = () => {
		setIsFullScreen(false);
		setChartIndex(0);
		setWeeklyKrKey(-1);
	};

	return (
		<Fragment>
			{!isFullScreen && chartIndex === 0 ? <Header /> : ''}
			<div className='inner-wrapper' id='custom-scroll'>
				<div className='reports-graph-container'>
					<Box>
						<Box className='graph-full-container'>
							<Box className='graph-title' display='flex' justifyContent='space-between'>
								<Typography variant='h4'>Most/Lease OKRs at Risk</Typography>
							</Box>
							<OKRChart getUserDetails={getUserDetails} {...props} />
						</Box>
					</Box>
					<Box display='flex' justifyContent='space-between'>
						<Box
							className={
								isFullScreen && chartIndex === 2
									? 'graph-full-container'
									: isFullScreen && chartIndex !== 2
										? classes.hideDisplay
										: 'graph-container'
							}
						>
							<Box className='graph-title'>
								<Typography variant='h4'>Average OKR Score</Typography>
							</Box>
							<Box className='graph-chart'>
								<Box className='graph-actions'>
									{isFullScreen && chartIndex === 2 ? (
										<IconButton
											className='fit-to-screen-icon'
											onClick={(event) => clickExitFullScreenHandle(event, 2, 'OKRScore')}
										>
											<ReCenterIcon />
										</IconButton>
									) : (
											<IconButton
												className='fit-to-screen-icon'
												onClick={(event) => clickFullScreenHandle(event, 2, 'OKRScore')}
											>
												<FullScreenIcon />
											</IconButton>
										)}
								</Box>
								<OkrProgressChart
									key={chartIndex}
									{...props}
									getAvgOkrReport={getAvgOkrReport}
									getUserDetails={getUserDetails}
									chartData={chartData && chartData.length > 0 ? chartData[0] : []}
								/>
								<Box className='min-threshold-content' display='flex' justifyContent='center'>
									<Typography variant='body2'>Minimum Organizational Threshold</Typography>
									<Typography variant='body2' className='avg-org-txt' style={{ color: '#BF3002 ' }}>
										Average Organizational Score
									</Typography>
								</Box>
							</Box>
						</Box>
						<Box
							className={
								isFullScreen && chartIndex === 3
									? 'graph-full-container'
									: isFullScreen && chartIndex !== 3
										? classes.hideDisplay
										: 'graph-container'
							}
						>
							<Box className='graph-title'>
								<Typography variant='h4'>Most Weekly KR Updates</Typography>
							</Box>
							<Box className='graph-chart'>
								<Box className='graph-actions'>
									{isFullScreen && chartIndex === 3 ? (
										<IconButton
											className='fit-to-screen-icon'
											onClick={(event) => clickExitFullScreenHandle(event, 3, 'KRUpdate')}
										>
											<ReCenterIcon />
										</IconButton>
									) : (
											<IconButton
												className='fit-to-screen-icon'
												onClick={(event) => clickFullScreenHandle(event, 3, 'KRUpdate')}
											>
												<FullScreenIcon />
											</IconButton>
										)}
								</Box>
								<WeeklyKRChart
									key={chartIndex}
									{...props}
									getMostWeeklyKrReport={getMostWeeklyKrReport}
									getUserDetails={getUserDetails}
									chartData={chartData && chartData.length > 0 ? chartData[1] : []}
								/>
								<Box display='flex' justifyContent='center'>
									<Typography variant='body2' style={{ color: '#292929' }}>
										Top 6 KR with most updates in a week
									</Typography>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box display='flex' justifyContent='space-between'>
						<Box
							className={
								isFullScreen && chartIndex === 4
									? 'graph-full-container'
									: isFullScreen && chartIndex !== 4
										? classes.hideDisplay
										: 'graph-container graph-full-container'
							}
						>
							<Box className='graph-title' display='flex' justifyContent='space-between'>
								<Typography variant='h4'>Most Weekly KR Update Growth Cycle</Typography>
								<Button
									aria-controls='simple-menu'
									aria-haspopup='true'
									onClick={handleClick}
									style={{ backgroundColor: '#fff' }}
								>
									{showAllKR ? 'All Key Results' : `Top ${KRWeek} Key Results`}
									<ExpandMoreOutlinedIcon />
								</Button>
								<Menu
									id='simple-menu'
									anchorEl={anchorEl}
									keepMounted
									open={Boolean(anchorEl)}
									onClose={(e) => handleClose(e, '')}
								>
									<MenuItem onClick={(e) => handleClose(e, 3)}>Top 3 Key Results</MenuItem>
									<MenuItem onClick={(e) => handleClose(e, 6)}>Top 6 Key Results</MenuItem>
									<MenuItem onClick={(e) => handleClose(e, 10)}>Top 10 Key Results</MenuItem>
									<MenuItem
										onClick={(e) => {
											handleClose(e, getAllKRCount(chartData), true);
										}}
									>
										All Key Results
									</MenuItem>
								</Menu>
							</Box>
							<Box className='graph-chart'>
								<Box className='graph-actions'>
									{isFullScreen && chartIndex === 4 ? (
										<IconButton
											className='fit-to-screen-icon'
											onClick={(event) => clickExitFullScreenHandle(event, 4, 'MostKRUpdate')}
										>
											<ReCenterIcon />
										</IconButton>
									) : (
											<IconButton
												className='fit-to-screen-icon'
												onClick={(event) => clickFullScreenHandle(event, 4, 'MostKRUpdate')}
											>
												<FullScreenIcon />
											</IconButton>
										)}
								</Box>
								<WeeklyKRGrowthChart
									key={weeklyKrKey}
									{...props}
									getUserDetails={getUserDetails}
									KRWeek={KRWeek}
									chartData={chartData && chartData.length > 0 ? chartData[2] : []}
								/>
							</Box>
						</Box>
						{/** <Box
							className={
								isFullScreen && chartIndex === 5
									? 'graph-full-container'
									: isFullScreen && chartIndex !== 5
										? classes.hideDisplay
										: 'graph-container'
							}
						>
							<Box className='graph-title'>
								<Typography variant='h4'>
									Most Feedback
								</Typography>
							</Box>
							<Box className='graph-chart'>
								<Box className='graph-actions'>
									{isFullScreen && chartIndex === 5 ? (
										<IconButton
											className='fit-to-screen-icon'
											onClick={(event) => clickExitFullScreenHandle(event, 5, 'Feedback')}
										>
											<ReCenterIcon />
										</IconButton>
									) : (
											<IconButton
												className='fit-to-screen-icon'
												onClick={(event) => clickFullScreenHandle(event, 5, 'Feedback')}
											>
												<FullScreenIcon />
											</IconButton>
										)}
								</Box>
								<FeedbackChart
									key={chartIndex}
									{...props}
									chartData={chartData && chartData.length > 0 ? chartData[3] : []}
								/>
							</Box>
						</Box> **/}
					</Box>
				</div>
			</div>
		</Fragment>
	);
};

export default Reports;
