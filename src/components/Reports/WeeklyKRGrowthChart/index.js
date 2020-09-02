import React, { Fragment, useState, useEffect } from 'react';
import { CssBaseline } from '@material-ui/core';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import KRContributor from '../KRContributor';

const WeeklyKRGrowthChart = (props) => {
	const { getWeeklyKrGrowthReport, getUserDetails, KRWeek } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [chartDetails, setChartDetails] = useState([]);
	const [apiDetails, setAPIDetails] = useState(null);
	const [chartCategories, setChartCategories] = useState();
	const cycleDuration = localStorage.getItem('cycleDuration') ? localStorage.getItem('cycleDuration') : 'Quarterly';
	const colors = [
		'rgba(255, 16, 202, 0.5)',
		'rgba(105, 217, 180, 0.5)',
		'rgba(255, 164, 80, 0.5)',
		'#39A3FA',
		'rgba(255, 99, 127, 0.5)',
		'rgba(149, 147, 255, 0.5)',
	];
	useEffect(() => {
		getWeeklyKrReportDetails();
	}, []);

	const getKrsData = (details) => {
		let data = details;
		if (KRWeek !== 0) {
			data = data.slice(0, KRWeek);
		}
		return data && data.length > 0 ? data.slice().map((kr) => ({ y: kr.progress, custom: kr })) : [];
	};
	const getWeeklyKrReportDetails = async () => {
		const weeklyKrReportData = await getWeeklyKrGrowthReport(getUserDetails());
		console.log(weeklyKrReportData);
		if (weeklyKrReportData && weeklyKrReportData.data && weeklyKrReportData.data.entity) {
			const details = weeklyKrReportData.data.entity;
			const keys = details && typeof details === 'object' ? Object.keys(details) : [];
			let chartSeries = [];
			if (cycleDuration === 'Quarterly') {
				const weekKeys = keys.filter((item) => item.includes('week'));
				setChartCategories(
					weekKeys && weekKeys.length > 0 ? weekKeys.map((item) => `Week${item.split('week').join(' ')}`) : []
				);
				chartSeries =
					weekKeys && weekKeys.length > 0
						? weekKeys.map((item, index) => {
								return {
									name: `Week${item.split('week').join(' ')}`,
									// color: colors[index],
									marker: {
										enabledThreshold: 0,
										symbol: 'circle',
									},
									data: getKrsData(details[item]),
								};
						  })
						: [];
			} else if (cycleDuration === 'Half Yearly') {
				//
			} else if (cycleDuration === 'Yearly') {
				const weekKeys = keys.filter((item) => item.includes('month'));
				setChartCategories(
					weekKeys && weekKeys.length > 0 ? weekKeys.map((item) => `Month${item.split('month').join(' ')}`) : []
				);
				chartSeries =
					weekKeys && weekKeys.length > 0
						? weekKeys.map((item) => {
								return {
									name: `Month${item.split('month').join(' ')}`,
									marker: {
										enabledThreshold: 0,
										symbol: 'circle',
									},
									data: getKrsData(details[item]),
								};
						  })
						: [];
			} else if (cycleDuration === '3 Yearly') {
				const weekKeys = keys.filter((item) => item.includes('year'));
				setChartCategories(
					weekKeys && weekKeys.length > 0 ? weekKeys.map((item) => `Year${item.split('year').join(' ')}`) : []
				);
				chartSeries =
					weekKeys && weekKeys.length > 0
						? weekKeys.map((item) => {
								return {
									name: `Year${item.split('year').join(' ')}`,
									marker: {
										enabledThreshold: 0,
										symbol: 'circle',
									},
									data: getKrsData(details[item]),
								};
						  })
						: [];
			}
			setChartDetails(chartSeries);
		}
	};

	const handleClose = () => {
		setAnchorEl(null);
	};
	const openOkrProgressView = (event, category, yAxis) => {
		const { custom } = event.point;
		setAPIDetails(custom);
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
			categories: chartCategories,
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
		series: chartDetails,
	};

	return (
		<Fragment>
			<CssBaseline />
			<HighchartsReact highcharts={Highcharts} options={splineChartData} />
			{apiDetails && (
				<KRContributor
					contributorList={apiDetails.keyContributorsResponses}
					anchorEl={anchorEl}
					onContributorNameClick={onContributorNameClick}
					handleClose={handleClose}
					dueDate={apiDetails.dueDate || new Date()}
					score={apiDetails.progress || 0}
					isProgress={true}
					objectiveName={apiDetails.objectiveName || ''}
					keyDescription={apiDetails.keyDescription || ''}
					{...props}
				/>
			)}
		</Fragment>
	);
};

export default WeeklyKRGrowthChart;
