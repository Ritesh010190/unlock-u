import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box } from '@material-ui/core';

export const PerformanceChart = () => {
	const columnWithGroupedChartData = {
		credits: {
			enabled: false,
		},
		chart: {
			plotBackgroundColor: null,
			plotBorderWidth: 0,
			plotShadow: false,
		},
		title: {
			text: '85.5',
			align: 'center',
			verticalAlign: 'middle',
			y: 90,
		},
		tooltip: {
			pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
		},
		accessibility: {
			point: {
				valueSuffix: '%',
			},
		},
		plotOptions: {
			pie: {
				// dataLabels: {
				// 	enabled: false,
				// 	distance: -50,
				// 	style: {
				// 		fontWeight: 'bold',
				// 		color: 'white',
				// 	},
				// },
				startAngle: -90,
				endAngle: 90,
				center: ['50%', '75%'],
				size: '40%',
			},
		},
		series: [
			{
				type: 'pie',
				name: 'Performance Score',
				innerSize: '80%',
				enableMouseTracking: false,
				data: [
					{
						name: '',
						y: 85.5,
						dataLabels: {
							enabled: false,
						},
					},
					{
						name: '',
						y: 14.5,
						color: 'lightgrey',
						dataLabels: {
							enabled: false,
						},
					},
				],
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
