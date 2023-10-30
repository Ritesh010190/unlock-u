import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box } from '@material-ui/core';

export const StatusChart = (props) => {
	const { chartData } = props;

	const columnWithGroupedChartData = {
		credits: {
			enabled: false,
		},
		colors: ['#07a363', '#ff9401', '#ff0000', '#d5dae1'],
		chart: {
			type: 'column',
			inverted: true,
			polar: true,
			margin: [0, 0, 50, 0], // top, right, bottom, left
			backgroundColor: 'transparent',
			spacingTop: '0',
			spacingBottom: '0',
			height: '250',
		},
		title: {
			text: '',
			align: 'left',
		},
		// subtitle: {
		// 	text:
		// 		'Source: ' +
		// 		'<a href="https://en.wikipedia.org/wiki/All-time_Olympic_Games_medal_table"' +
		// 		'target="_blank">Wikipedia</a>',
		// 	align: 'left',
		// },
		tooltip: {
			outside: true,
		},
		pane: {
			size: '71%',
			innerSize: '20%',
			endAngle: 270,
		},
		xAxis: {
			tickInterval: 1,
			labels: {
				align: 'right',
				useHTML: true,
				allowOverlap: true,
				step: 1,
				y: 4,
				style: {
					color: '#416390',
					fontSize: '12px',
					fontWeight: '700',
					fontFamily: 'Lato',
				},
			},
			lineWidth: 0,
			categories: chartData?.categories, //['Q4, 2023', 'Q3, 2023'],
		},
		yAxis: {
			crosshair: {
				enabled: true,
				color: '#e5f0ff',
			},
			lineWidth: 0,
			reversedStacks: false,
			endOnTick: true,
			showLastLabel: true,
			min: 0,
			max: 10,
			minTickInterval: 1,
			tickInterval: 1,
			labels: {
				style: {
					color: '#416390',
					fontSize: '12px',
					fontWeight: '700',
					fontFamily: 'Lato',
				},
			},
		},
		plotOptions: {
			column: {
				stacking: 'normal',
				borderWidth: 0,
				pointPadding: 0,
				groupPadding: 0.2,
			},
		},
		legend: {
			align: 'left',
			itemWidth: 100,
			padding: 0,
			margin: 0,
			itemMarginTop: 0,
			itemMarginBottom: 8,
			symbolHeight: 8,
			symbolWidth: 8,
			symbolRadius: 6,
			//layout: 'horizontal',
			floating: true,
			width: 200,
			itemDistance: 0,
			verticalAlign: 'bottom',
			x: -10,
			itemStyle: {
				color: '#292929',
				fontWeight: 'bold',
				fontFamily: 'Lato',
				fontSize: '12px',
			},
		},
		series: chartData?.series || [],
	};

	return (
		<Box className='status-react-chart-wrap'>
			<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
		</Box>
	);
};
