import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box } from '@material-ui/core';

export const OkrSnapshotProgressChart = (props) => {
	const { chartData } = props;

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
			categories: chartData?.categories || [], //['Q1, 2023', 'Q2, 2023', 'Q3, 2023', 'Q4, 2023'],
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
		series: chartData?.series || [],
	};

	return (
		<Box className='weekly-trends-chart-bottom'>
			<Box>
				<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
			</Box>
		</Box>
	);
};
