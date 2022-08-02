import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
// import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { HappyEmoji, NotSetEmoji, NuetralEmoji, SadEmoji } from '../../config/svg/CommonSvg';
// import '../../styles/components/_weeklyTrends.scss';

const WeeklyTrend = (props) => {
	const { categories, chartData } = props; // chartColors
	// const { t } = useTranslation();

	const columnWithGroupedChartData = {
		chart: {
			// type: 'spline',
			zoomType: 'x',
			panning: true,
			panKey: 'shift',
			scrollablePlotArea: {
				minWidth: 400,
			},
		},
		title: {
			text: '',
		},
		subtitle: {
			text: '',
		},
		credits: {
			enabled: false,
		},
		xAxis: {
			title: {
				text: null,
			},
			tickWidth: 0,
			gridLineWidth: 0,
			labels: {
				useHTML: true,
				align: 'center',
				formatter: (detail) => {
					// console.log(detail);
					// console.log(categories[detail?.value]);
					return categories[detail?.value];
				},
				// x: -5,
				// y: 3,
			},
		},
		yAxis: [
			{
				title: {
					text: 'Progress',
				},
				labels: {
					format: '{value} %',
				},
				min: 0,
				max: 100,
				// margin: 0,
				minTickInterval: 20,
				tickInterval: 20,
				// showFirstLabel: true,
			},
			{
				// linkedTo: 0,
				// gridLineWidth: 0,
				opposite: true,
				title: {
					text: null,
				},
				labels: {
					useHTML: true,
					formatter: (detail) => {
						// console.log('yAxis ==> ', detail?.value);
						return;
					},
				},
				min: 0,
				max: 100,
				// margin: 0,
				minTickInterval: 20,
				tickInterval: 20,
				// showFirstLabel: true,
			},
		],
		tooltip: {
			useHTML: true,
			// 	headerFormat: '<b>{series.name}</b><br>',
			// pointFormat: '{point.y:.2f} %',
		},
		colors: [], //chartColors,
		series: chartData,
		plotOptions: {
			series: {
				marker: {
					enabled: true,
				},
			},
		},
		responsive: {
			rules: [
				{
					condition: {
						maxWidth: 400,
					},
					chartOptions: {
						plotOptions: {
							series: {
								marker: {
									radius: 2.5,
								},
							},
							pointStart: 0,
						},
						legend: {
							layout: 'vertical',
							align: 'center',
							verticalAlign: 'bottom',
						},
					},
				},
			],
		},
	};

	return (
		<Box className='weekly-trends-chart-bottom'>
			<Box>
				<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
			</Box>
			<Box className='confidence-chart-emoticons'>
				<HappyEmoji />
				<NuetralEmoji />
				<SadEmoji />
				<NotSetEmoji />
			</Box>
		</Box>
	);
};

export default WeeklyTrend;
