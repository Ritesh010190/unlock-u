import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box } from '@material-ui/core';

export const CheckInCoverageChart = () => {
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
			text: '24',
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
				// 	enabled: true,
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
				name: 'Check-in Coverage',
				innerSize: '80%',
				enableMouseTracking: false,
				data: [
					{
						name: '',
						y: 24,
						dataLabels: {
							enabled: false,
						},
					},
					{
						name: 'Other',
						y: 0,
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
