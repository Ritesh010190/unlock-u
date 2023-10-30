import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box } from '@material-ui/core';

export const OkrSnapshotProgressChart = () => {
	const columnWithGroupedChartData = {
		credits: {
			enabled: false,
		},
		colors: ['#07a363', '#ff9401', '#ff0000'],
		title: {
			text: '',
			align: 'left',
		},
		xAxis: {
			categories: ['Q1, 2023', 'Q2, 2023', 'Q3, 2023', 'Q4, 2023'],
			labels: {
				style: {
					color: 'rgba(255, 255, 255, 0.5)',
					fontSize: '12px',
					fontWeight: '700',
					fontFamily: 'Lato',
				},
			},
			gridLineColor: 'rgba(161, 171, 185, 0.3)',
		},
		yAxis: {
			title: {
				text: '',
			},
			labels: {
				style: {
					color: 'rgba(255, 255, 255, 0.5)',
					fontSize: '12px',
					fontWeight: '700',
					fontFamily: 'Lato',
				},
			},
			gridLineColor: 'rgba(161, 171, 185, 0.3)',
		},
		tooltip: {
			valueSuffix: ' %',
		},
		plotOptions: {
			series: {
				borderRadius: '0',
				borderWidth: 0,
			},
			column: {
				borderRadiusTopLeft: 6,
				borderRadiusTopRight: 6,
				borderWidth: 0,
			},
		},
		chart: {
			backgroundColor: 'transparent',
			height: '270',
		},
		legend: {
			itemDistance: 13,
			align: 'left',
			padding: 2,
			margin: 0,
			itemMarginTop: 25,
			itemMarginBottom: 0,
			symbolHeight: 8,
			symbolWidth: 8,
			symbolRadius: 6,
			itemStyle: {
				color: '#ffffff',
				fontWeight: 'bold',
				fontFamily: 'Lato',
				fontSize: '12px',
			},
			itemHoverStyle: {
				color: '#ffffff',
			},
		},
		series: [
			{
				type: 'spline',
				name: 'Progress',
				color: '#FA989D',
				data: [47, 83.33, 70.66, 99],
				borderWidth: 0,
				marker: {
					lineWidth: 2,
					lineColor: 'rgba(255,255,255,0.6)', //Highcharts.getOptions().colors[3],
					fillColor: '#FA989D',
				},
			},
			{
				type: 'column',
				name: 'Committed',
				data: [59, 83, 65, 95],
				color: '#45E7BA',
			},
			{
				type: 'column',
				name: 'Aspirational',
				data: [24, 79, 72, 100],
				color: '#39A3FA',
			},
		],
	};

	return (
		<Box className='weekly-trends-chart-bottom'>
			<Box>
				<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
			</Box>
		</Box>
	);
};
