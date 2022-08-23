import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box, Typography } from '@material-ui/core';

export const GaugeSeries = (props) => {
	const columnWithGroupedChartData = {
		chart: {
			type: 'gauge',
			plotBackgroundColor: null,
			plotBackgroundImage: null,
			plotBorderWidth: 0,
			plotShadow: false,
		},
		credits: {
			enabled: false,
		},
		title: {
			text: '',
		},
		pane: {
			startAngle: -100,
			endAngle: 100,
			background: [
				{
					backgroundColor: '#fff',
					borderWidth: 0,
					outerRadius: 0,
				},
				{
					backgroundColor: '#fff',
					borderWidth: 0,
					outerRadius: 0,
				},
				{
					backgroundColor: '#fff',
					borderWidth: 0,
					outerRadius: 0,
				},
				{
					backgroundColor: '#fff',
					borderWidth: 0,
					outerRadius: 0,
					innerRadius: 0,
				},
			],
		},

		// the value axis
		yAxis: {
			min: 0,
			max: 100,

			minorTickInterval: 'auto',
			minorTickWidth: 1,
			minorTickLength: 10,
			minorTickPosition: 'inside',
			minorTickColor: '',

			tickPixelInterval: 30,
			tickWidth: 2,
			tickPosition: 'inside',
			tickLength: 10,
			tickColor: '',
			labels: {
				step: 2,
				rotation: 'auto',
				formatter: function () {
					return '';
				},
			},
			title: {
				text: '',
			},
			plotBands: [
				{
					from: 0,
					to: 30,
					color: '#DF5353', // red
				},
				{
					from: 30,
					to: 70,
					color: '#DDDF0D', // yellow
					className: 'my-Custom-class',
					thickness: 20,
				},
				{
					from: 70,
					to: 100,
					color: '#55BF3B', // green
				},
			],
		},
		// plotOptions: {
		// 	gauge: {
		// 		visible: true,
		// 	},
		// },
		tooltip: {
			enabled: false,
			visible: false,
		},
		series: [
			{
				name: 'Progress',
				data: [
					{
						y: 80,
						opacity: 0,
						dataLabels: {
							useHTML: true,
							borderWidth: 0,
							borderColor: '#fff',
							format: '{series.name}<br><span style="font-size:2em; font-weight: bold">{point.y} %</span>',
							style: {},
						},
					},
				],
			},
		],
	};

	return (
		<>
			<Box className='weekly-trends-chart-bottom'>
				<Typography variant='h4'>Gauge Series</Typography>
				<Box>
					<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
				</Box>
			</Box>
		</>
	);
};
