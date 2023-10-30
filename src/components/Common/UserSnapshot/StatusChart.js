import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box } from '@material-ui/core';

export const StatusChart = () => {
	const columnWithGroupedChartData = {
		credits: {
			enabled: false,
		},
		colors: ['#07a363', '#ff9401', '#ff0000', '#d5dae1'],
		chart: {
			type: 'column',
			inverted: true,
			polar: true,
			margin: [0, 0, 0, 0], // top, right, bottom, left
			backgroundColor: 'transparent',
			spacingTop: '0',
			spacingBottom: '0',
			height: '100%',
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
			size: '85%',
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
				y: 3,
				style: {
					fontSize: '13px',
				},
			},
			lineWidth: 0,
			categories: ['Q4, 2023', 'Q3, 2023'],
		},
		yAxis: {
			crosshair: {
				enabled: true,
				color: '#333',
			},
			lineWidth: 0,
			tickInterval: 1,
			reversedStacks: false,
			endOnTick: true,
			showLastLabel: true,
		},
		plotOptions: {
			column: {
				stacking: 'normal',
				borderWidth: 0,
				pointPadding: 0,
				groupPadding: 0.15,
			},
		},
		series: [
			{
				name: 'On Track',
				data: [6, 3],
			},
			{
				name: 'Lagging',
				data: [2, 4],
			},
			{
				name: 'At Risk',
				data: [1, 1],
			},
			{
				name: 'Not Started',
				data: [1, 2],
			},
		],
	};

	return (
		<Box className='status-react-chart-wrap'>
			<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
		</Box>
	);
};
