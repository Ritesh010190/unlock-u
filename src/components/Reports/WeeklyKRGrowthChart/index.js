import React, { Fragment, useState, useEffect } from 'react';
import { CssBaseline } from '@material-ui/core';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import KRContributor from '../KRContributor';

const WeeklyKRGrowthChart = (props) => {
	const { getWeeklyKrGrowthReport, getUserDetails } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [chartDetails, setChartDetails] = useState([]);
	const [apiDetails, setAPIDetails] = useState([]);

	useEffect(() => {
		getWeeklyKrReportDetails();
	}, []);

	const getWeeklyKrReportDetails = async () => {
		const weeklyKrReportData = await getWeeklyKrGrowthReport(getUserDetails());
		if (weeklyKrReportData && weeklyKrReportData.data && weeklyKrReportData.data.entityList) {
			const details = weeklyKrReportData.data.entityList;
			console.log(details);
			// const ChartData =
			// 	details &&
			// 	details.length &&
			// 	details.map((item, index) => ({
			// 		x: index,
			// 		y: item.krUpdate,
			// 		name: item.goalKeyId,
			// 		id: item.goalKeyId,
			// 	}));
			// setAPIDetails(details);
			// setChartDetails(ChartData);
		}
	};

	const contributorList = [
		{
			id: '293672',
			imagePath: '',
			firstName: 'Rashmi',
			lastName: 'Tiwari',
			fullName: 'Rashmi Tiwari',
			designation: 'Sr. Software Engineer',
			department: 'IT',
			objectiveCount: 100,
			keyResultCount: 100,
		},
	];

	const handleClose = () => {
		setAnchorEl(null);
	};
	const openOkrProgressView = (event, category, yAxis) => {
		console.log(category, yAxis);
		setAnchorEl(event);
	};
	const onContributorNameClick = (event, contributorDetails) => {
		event.preventDefault();
		setAnchorEl(null);
	};

	const splineChartData = {
		chart: {
			type: 'spline',
		},
		title: {
			text: '',
		},
		credits: {
			enabled: false,
		},
		subtitle: {
			text: '',
		},
		xAxis: {
			categories: ['Week 2', 'Week 4', 'Week 6', 'Week 8', 'Week 10', 'Week 12'],
			min: 0,
		},
		yAxis: {
			categories: ['', '20', '40', '60', '80', '100', '120'],
			minTickInterval: 20,
			max: 120,
			labels: {
				formatter: function () {
					return this.value + `${this.value ? '%' : ''}`;
				},
			},
			lineWidth: 1,
			min: 0,
			showFirstLabel: false,
			showLastLabel: false,
			showEmpty: false,
		},
		tooltip: {
			enabled: false,
			crosshairs: false,
			shared: true,
		},
		plotOptions: {
			series: {
				cursor: 'pointer',
				point: {
					events: {
						click: function (event) {
							openOkrProgressView(event, this.category, this.y);
						},
					},
				},
			},
		},
		legend: {
			enabled: false,
		},
		series: [
			{
				name: 'Week 2',
				color: 'rgba(255, 16, 202, 0.5)',
				lineWidth: 5,
				marker: {
					enabledThreshold: 0,
					symbol: 'circle',
				},
				data: [20, 85, 40, 90, 28, 90],
			},
			{
				name: 'Week 4',
				color: 'rgba(105, 217, 180, 0.5)',
				marker: {
					enabledThreshold: 0,
					symbol: 'circle',
				},
				data: [30, 72, 25, 98, 35, 97],
			},
			{
				name: 'Week 6',
				color: 'rgba(255, 164, 80, 0.5)',
				marker: {
					enabledThreshold: 0,
					symbol: 'circle',
				},
				data: [34, 76, 29, 89, 39, 92],
			},
			{
				name: 'Week 8',
				color: '#39A3FA',
				marker: {
					enabledThreshold: 0,
					symbol: 'circle',
				},
				data: [0, 10, 27, 40, 60, 80],
			},
			{
				name: 'Week 10',
				color: 'rgba(255, 99, 127, 0.5)',
				marker: {
					enabledThreshold: 0,
					symbol: 'circle',
				},
				data: [0, 15, 30, 45, 60, 81],
			},
			{
				name: 'Week 12',
				color: 'rgba(149, 147, 255, 0.5)',
				marker: {
					enabledThreshold: 0,
					symbol: 'circle',
				},
				data: [0, 22, 32, 52, 72, 92],
			},
		],
	};

	return (
		<Fragment>
			<CssBaseline />
			<HighchartsReact highcharts={Highcharts} options={splineChartData} />
			<KRContributor
				contributorList={contributorList}
				anchorEl={anchorEl}
				onContributorNameClick={onContributorNameClick}
				handleClose={handleClose}
				dueDate={new Date('30/9/2020')}
				score={60}
				isProgress={true}
				{...props}
			/>
		</Fragment>
	);
};

export default WeeklyKRGrowthChart;
