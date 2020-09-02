import React, { Fragment, useState } from 'react';
import { Box, Typography, Icon, Button, Menu, MenuItem, IconButton, makeStyles } from '@material-ui/core';
import Header from './Header';
import OkrProgressChart from './OkrProgressChart/index';
import WeeklyKRChart from './WeeklyKRChart/index';
import WeeklyKRGrowthChart from './WeeklyKRGrowthChart/index';
import FeedbackChart from './FeedbackChart/index';
import { getLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd } from '../../config/utils';
import ExpandMoreOutlinedIcon from '@material-ui/icons/ExpandMoreOutlined';
import { FullScreenIcon, ReCenterIcon, TipsIcon } from '../../config/svg/GlobalSvg';
import '../../styles/reports.scss';

const useStyle = makeStyles((theme) => ({
	headerDisplay: {
		display: 'flex',
	},
	fullScreen: {
		width: '100%',
	},
	chartSize: {
		width: '48%',
	},
	hideDisplay: {
		display: 'none',
	},
}));

const Reports = (props) => {
	const { getAvgOkrReport, getMostWeeklyKrReport } = props;
	const classes = useStyle();
	const [anchorEl, setAnchorEl] = useState(null);
	const [isFullScreen, setIsFullScreen] = useState(false);
	const [chartIndex, setChartIndex] = useState(0);
	const [KRWeek, setKRWeek] = useState(6);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = (event, weekNumber) => {
		setAnchorEl(null);
		weekNumber !== '' && setKRWeek(weekNumber);
	};

	const getUserDetails = (type) => {
		const { currentYear } = getQuarterStartEnd();
		const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
		const employeeId = userDetail ? userDetail.employeeId : 0;
		const selectedYear = getLocalStorageItem('year') || currentYear;
		const cycleId = getLocalStorageItem('cycleId') || 0;
		if (type === 'feedback') {
			return `empId=${employeeId}`;
		}
		return `empId=${employeeId}&cycleId=${cycleId}&year=${selectedYear} `;
	};
	const clickFullScreenHandle = (event, index, chartName) => {
		console.log(event, index, chartName);
		setIsFullScreen((prev) => !prev);
		setChartIndex(index);
	};
	const clickExitFullScreenHandle = () => {
		setIsFullScreen(false);
		setChartIndex(0);
	};

	return (
		<Fragment>
			{!isFullScreen && chartIndex === 0 ? <Header /> : ''}
			<div className='inner-wrapper' id='custom-scroll'>
				<div className='reports-graph-container'>
					<Box display='flex' justifyContent='space-between'>
						<Box
							className={
								isFullScreen && chartIndex === 2
									? classes.fullScreen
									: isFullScreen && chartIndex !== 2
									? classes.hideDisplay
									: 'graph-container'
							}
						>
							<Box className='graph-title'>
								<Typography variant='h4'>
									Average OKR Score <TipsIcon />
								</Typography>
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
								<OkrProgressChart {...props} getAvgOkrReport={getAvgOkrReport} getUserDetails={getUserDetails} />
								<Box className='min-thrashold-content' display='flex' justifyContent='center'>
									<Typography variant='body2'>Minimum Organizational Thrashold</Typography>
									<Typography variant='body2' className='avg-org-txt' style={{ color: '#BF3002 ' }}>
										Average Organizational Score
									</Typography>
								</Box>
							</Box>
						</Box>
						<Box
							className={
								isFullScreen && chartIndex === 3
									? classes.fullScreen
									: isFullScreen && chartIndex !== 3
									? classes.hideDisplay
									: 'graph-container'
							}
						>
							<Box className='graph-title'>
								<Typography variant='h4'>
									Most Weekly KR updates <TipsIcon />
								</Typography>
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
									{...props}
									getMostWeeklyKrReport={getMostWeeklyKrReport}
									getUserDetails={getUserDetails}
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
									? classes.fullScreen
									: isFullScreen && chartIndex !== 4
									? classes.hideDisplay
									: 'graph-container'
							}
						>
							<Box className='graph-title' display='flex' justifyContent='space-between'>
								<Typography variant='h4'>
									Most weekly KR update Growth cycle/cycle <TipsIcon />
								</Typography>
								<Button
									aria-controls='simple-menu'
									aria-haspopup='true'
									onClick={handleClick}
									style={{ backgroundColor: '#fff' }}
								>
									Top 6 Key Results <ExpandMoreOutlinedIcon />
								</Button>
								<Menu id='simple-menu' anchorEl={anchorEl} keepMounted open={Boolean(anchorEl)} onClose={handleClose}>
									<MenuItem onClick={handleClose}>Top 8 Key Results</MenuItem>
									<MenuItem onClick={handleClose}>Top 10 Key Results</MenuItem>
									<MenuItem onClick={handleClose}>Top 12 Key Results</MenuItem>
								</Menu>
							</Box>
						</Box>
					</Box>
				</div>
				<Box height={20} className={isFullScreen ? classes.hideDisplay : ''}></Box>
				<Box display='flex' justifyContent='space-between'>
					<Box
						className={
							isFullScreen && chartIndex === 4
								? classes.fullScreen
								: isFullScreen && chartIndex !== 4
								? classes.hideDisplay
								: classes.chartSize
						}
						mr={2}
					>
						<Box display='flex' justifyContent='space-between' alignItems='center' mb={2}>
							<Typography variant='h3' gutterBottom>
								Most weekly KR update Growth cycle/cycle{' '}
							</Typography>
							<Button
								aria-controls='simple-menu'
								aria-haspopup='true'
								onClick={handleClick}
								style={{ backgroundColor: '#fff' }}
							>
								{KRWeek === 0 ? 'All Key Results' : `Top ${KRWeek} Key Results`} <ExpandMoreOutlinedIcon />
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
								<MenuItem onClick={(e) => handleClose(e, 0)}>All Key Results</MenuItem>
							</Menu>
						</Box>
						<Box p={4} pt={1} style={{ background: 'white' }}>
							<Box display='flex' justifyContent='flex-end'>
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
							<WeeklyKRGrowthChart key={KRWeek} {...props} getUserDetails={getUserDetails} KRWeek={KRWeek} />
						</Box>
					</Box>
					<Box
						className={
							isFullScreen && chartIndex === 5
								? classes.fullScreen
								: isFullScreen && chartIndex !== 5
								? classes.hideDisplay
								: classes.chartSize
						}
						ml={2}
					>
						<Box display='flex' justifyContent='space-between' alignItems='center' mb={2}>
							<Typography variant='h3' gutterBottom style={{ paddingBottom: 8 }}>
								Most Feedback
							</Typography>
						</Box>
						<Box p={4} pt={1} style={{ background: 'white' }}>
							<Box display='flex' justifyContent='flex-end'>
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
							<FeedbackChart {...props} getUserDetails={getUserDetails} />
						</Box>
					</Box>
				</Box>
				<Box height={200} className={isFullScreen ? classes.hideDisplay : ''}></Box>
			</div>
		</Fragment>
	);
};

export default Reports;
