import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box, Typography } from '@material-ui/core';

export const LineChart = (props) => {
	const columnWithGroupedChartData = {
		chart: {
			type: 'line',
		},
		credits: {
			enabled: false,
		},
		title: {
			text: '',
		},
		subtitle: {
			text: '',
		},
		xAxis: {
			categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
		},
		yAxis: {
			title: {
				text: '',
			},
		},
		tooltip: {
			useHTML: true,
			backgroundColor: '#292929',
			borderColor: 'none',
			style: {
				color: '#fff',
				fontWeight: 'bold',
				fontFamily: 'Lato',
				fontSize: '12px',
				zIndex: '1',
			},
		},
		plotOptions: {
			line: {
				dataLabels: {
					enabled: true,
				},
				enableMouseTracking: true,
			},
		},
		series: [
			{
				name: 'Reggane',
				data: [16.0, 18.2, 23.1, 27.9, 32.2, 36.4, 39.8, 38.4, 35.5, 29.2, 22.0, 17.8],
			},
			{
				name: 'Tallinn',
				data: [-2.9, -3.6, -0.6, 4.8, 10.2, 14.5, 17.6, 16.5, 12.0, 6.5, 2.0, -0.9],
			},
		],
	};

	return (
		<>
			<Box className='weekly-trends-chart-bottom'>
				<Typography variant='h4'>Line Chart</Typography>
				<Box>
					<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
				</Box>
			</Box>
		</>
	);
};
