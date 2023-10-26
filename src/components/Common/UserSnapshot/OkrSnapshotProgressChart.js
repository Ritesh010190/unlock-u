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
			text: 'OKRs Progress',
			align: 'left',
		},
		xAxis: {
			categories: ['Q1, 2023', 'Q2, 2023', 'Q3, 2023', 'Q4, 2023'],
		},
		yAxis: {
			title: {
				text: '',
			},
		},
		tooltip: {
			valueSuffix: ' %',
		},
		plotOptions: {
			series: {
				borderRadius: '1%',
			},
		},
		series: [
			{
				type: 'spline',
				name: 'Progress',
				data: [47, 83.33, 70.66, 99],
				marker: {
					lineWidth: 2,
					lineColor: '#07a363', //Highcharts.getOptions().colors[3],
					fillColor: '#07a363',
				},
			},
			{
				type: 'column',
				name: 'Committed',
				data: [59, 83, 65, 95],
			},
			{
				type: 'column',
				name: 'Aspirational',
				data: [24, 79, 72, 100],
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
