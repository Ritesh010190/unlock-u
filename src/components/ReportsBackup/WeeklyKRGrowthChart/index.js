import React, { Fragment, useState, useEffect } from 'react';
import { CssBaseline, Typography } from '@material-ui/core';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import KRContributors from '../KRContributors';
import './styles.scss';
import { useTranslation } from 'react-i18next';

const WeeklyKRGrowthChart = (props) => {
	const { KRWeek: KRTop, chartData } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [chartDetails, setChartDetails] = useState([
		{
			marker: {
				enabledThreshold: 0,
				symbol: 'circle',
			},
			data: [],
		},
	]);
	const [selectedObjective, setSelectedObjective] = useState(0);
	const [apiDetails, setAPIDetails] = useState([]);
	const [chartCategories, setChartCategories] = useState();
	const cycleDuration = localStorage.getItem('cycleDuration') ? localStorage.getItem('cycleDuration') : 'Quarterly';

	const getRadius = (data, score) => {
		var lappedCount = {};
		let radius = 4;
		data.forEach(function (i) {
			lappedCount[i.score] = (lappedCount[i.score] || 0) + 1;
		});
		lappedCount[score] > 1 ? (radius = 7) : (radius = 4);

		return radius;
	};

	useEffect(() => {
		getWeeklyKrReportDetails();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [chartData]);

	const getKRDetails = (id, details, weekKeys) => {
		const data =
			weekKeys && weekKeys.length > 0
				? weekKeys.map((item) => {
						const ids = details[item] && details[item].length > 0 && details[item].find((key) => key.goalKeyId === id);
						return {
							y: ids ? (ids.cycleStatus !== 2 ? (ids.score ? parseInt(ids.score) : 0) : null) : 0,
							custom: ids ? ids : '',
						};
				  })
				: [];
		return data;
	};
	const getWeeklyKrReportDetails = async () => {
		if (chartData.status === 'fulfilled') {
			const weeklyKrReportData = chartData.value;
			if (weeklyKrReportData && weeklyKrReportData.data && weeklyKrReportData.data.entity) {
				const details = weeklyKrReportData.data.entity;
				const keys = details && typeof details === 'object' ? Object.keys(details) : [];
				let chartSeries = [];
				let maxLen = 0;
				let maxLenKey = '';
				let finalSeries = [];
				if (cycleDuration === 'Quarterly') {
					const weekKeys = keys.filter((item) => item.includes('week'));
					setChartCategories(
						weekKeys && weekKeys.length > 0 ? weekKeys.map((item) => `Week${item.split('week').join(' ')}`) : []
					);
					chartSeries =
						weekKeys && weekKeys.length > 0
							? weekKeys.map((item) => {
									if (maxLen < details[item].length) {
										maxLen = details[item].length;
										maxLenKey = item;
									}
									return item;
							  })
							: [];
					let iterations = KRTop;
					if (KRTop === 0) {
						iterations = maxLen;
					} else {
						iterations = KRTop > maxLen ? maxLen : KRTop;
					}
					const targetKey = details[maxLenKey];
					finalSeries = [...Array(iterations).keys()].map((item) => {
						return {
							name: targetKey[item].goalKeyId,
						};
					});
					finalSeries =
						finalSeries &&
						finalSeries.length > 0 &&
						finalSeries.map((item) => ({
							...item,
							data: getKRDetails(item.name, details, weekKeys).map((detail, i) => {
								return {
									...detail,
									weekKey: chartSeries[i],
									marker: {
										enabledThreshold: 0,
										symbol: 'circle',
										radius: getRadius(details[chartSeries[i]].slice(0, iterations - 1), detail.custom.score),
									},
								};
							}),
						}));
				} else if (cycleDuration === 'Half Yearly') {
					const weekKeys = keys.filter((item) => item.includes('month'));
					setChartCategories(
						weekKeys && weekKeys.length > 0 ? weekKeys.map((item) => `Month${item.split('month').join(' ')}`) : []
					);
					chartSeries =
						weekKeys && weekKeys.length > 0
							? weekKeys.map((item) => {
									if (maxLen < details[item].length) {
										maxLen = details[item].length;
										maxLenKey = item;
									}
									return item;
							  })
							: [];
					let iterations = KRTop;
					if (KRTop === 0) {
						iterations = maxLen;
					} else {
						iterations = KRTop > maxLen ? maxLen : KRTop;
					}
					const targetKey = details[maxLenKey];
					finalSeries = [...Array(iterations).keys()].map((item) => ({
						name: targetKey[item].goalKeyId,
						marker: {
							enabledThreshold: 0,
							symbol: 'circle',
						},
						data: [],
					}));

					finalSeries =
						finalSeries &&
						finalSeries.length > 0 &&
						finalSeries.map((item) => ({ ...item, data: [...getKRDetails(item.name, details, weekKeys)] }));
				} else if (cycleDuration === 'Yearly') {
					const weekKeys = keys.filter((item) => item.includes('months'));
					setChartCategories(
						weekKeys && weekKeys.length > 0 ? weekKeys.map((item) => `Month${item.split('months').join(' ')}`) : []
					);
					chartSeries =
						weekKeys && weekKeys.length > 0
							? weekKeys.map((item) => {
									if (maxLen < details[item].length) {
										maxLen = details[item].length;
										maxLenKey = item;
									}
									return item;
							  })
							: [];
					let iterations = KRTop;
					if (KRTop === 0) {
						iterations = maxLen;
					} else {
						iterations = KRTop > maxLen ? maxLen : KRTop;
					}
					const targetKey = details[maxLenKey];
					finalSeries = [...Array(iterations).keys()].map((item) => ({
						name: targetKey[item].goalKeyId,
						marker: {
							enabledThreshold: 0,
							symbol: 'circle',
						},
						data: [],
					}));

					finalSeries =
						finalSeries &&
						finalSeries.length > 0 &&
						finalSeries.map((item) => ({ ...item, data: [...getKRDetails(item.name, details, weekKeys)] }));
				} else if (cycleDuration === '3 Yearly') {
					const weekKeys = keys.filter((item) => item.includes('year'));
					setChartCategories(
						weekKeys && weekKeys.length > 0 ? weekKeys.map((item) => `Year${item.split('year').join(' ')}`) : []
					);
					chartSeries =
						weekKeys && weekKeys.length > 0
							? weekKeys.map((item) => {
									if (maxLen < details[item].length) {
										maxLen = details[item].length;
										maxLenKey = item;
									}
									return item;
							  })
							: [];
					let iterations = KRTop;
					if (KRTop === 0) {
						iterations = maxLen;
					} else {
						iterations = KRTop > maxLen ? maxLen : KRTop;
					}
					const targetKey = details[maxLenKey];
					finalSeries = [...Array(iterations).keys()].map((item) => ({
						name: targetKey[item].goalKeyId,
						marker: {
							enabledThreshold: 0,
							symbol: 'circle',
						},
						data: [],
					}));

					finalSeries =
						finalSeries &&
						finalSeries.length > 0 &&
						finalSeries.map((item) => ({ ...item, data: [...getKRDetails(item.name, details, weekKeys)] }));
				}
				setChartDetails(finalSeries);
			}
		}
	};

	const handleClose = () => {
		setAnchorEl(null);
		setSelectedObjective(0);
	};
	const openOkrProgressView = (event, details) => {
		setAnchorEl(event);
		setAPIDetails(details.map((detail) => detail.custom));
	};
	const onContributorNameClick = (event, contributorDetails) => {
		event.preventDefault();
		setSelectedObjective(0);
		setAnchorEl(null);
	};
	const { t } = useTranslation();
	const splineChartData = {
		chart: {
			type: 'spline',
			height: 340,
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
			title: {
				text: `${t('krScore')}`,
			},
			categories: ['', '20', '40', '60', '80', '100', '120'],
			minTickInterval: 20,
			max: 120,
			labels: {
				formatter: function () {
					return this.value + `${this.value ? `${t('percentage')}` : ''}`;
				},
			},
			lineWidth: 1,
			min: 0,
			showFirstLabel: false,
			showLastLabel: false,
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
							const currentPointWeek = event.point.weekKey;
							const overlappedKR = chartDetails
								.map((detail) => detail.data.filter((item) => item.weekKey === currentPointWeek))
								.flat()
								.filter((detail) => detail.y === this.y);
							openOkrProgressView(event, overlappedKR);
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
			<div className='chart-description-wrapper'>
				<div className='chart-description'>
					<span className='chart-description-dot big'></span>
					<Typography className='chart-description-subtitle' variant='body2'>
						{t('multipleKRs')}
					</Typography>
				</div>
				<div className='chart-description'>
					<span className='chart-description-dot small'></span>
					<Typography className='chart-description-subtitle' variant='body2'>
						{t('singleKR')}
					</Typography>
				</div>
			</div>
			{apiDetails && apiDetails.length > 0 && (
				<KRContributors
					contributorList={apiDetails[selectedObjective].keyContributorsResponses}
					anchorEl={anchorEl}
					onContributorNameClick={onContributorNameClick}
					handleClose={handleClose}
					dueDate={apiDetails[selectedObjective].dueDate || new Date()}
					score={apiDetails[selectedObjective].score ? parseInt(apiDetails[selectedObjective].score) : 0}
					isProgress={true}
					objectiveName={apiDetails[selectedObjective].objectiveName || ''}
					keyDescription={apiDetails[selectedObjective].keyDescription || ''}
					isWeekly={true}
					objectivesCount={apiDetails.length}
					selectedObjective={selectedObjective}
					setSelectedObjective={setSelectedObjective}
					{...props}
				/>
			)}
		</Fragment>
	);
};

export default WeeklyKRGrowthChart;
