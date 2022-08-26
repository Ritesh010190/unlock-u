import React from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box, Typography } from '@material-ui/core';

export const LineChart = (props) => {
	const staticChartColors = ['#EA9246', '#FF9BE9', '#9F9CF5', '#2BEDE1'];
	const columnWithGroupedChartData = {
		chart: {
			type: 'areaspline',
		},
		credits: {
			enabled: false,
		},
		title: {
			align: 'left',
			text: '4 Weeks Report',
		},
		subtitle: {
			text: '',
		},
		xAxis: {
			title: {
				text: 'Weeks',
				style: {
					color: '#738FB5',
					fontSize: '10px',
					fontWeight: '700',
					textTransform: 'uppercase',
				},
			},
			tickWidth: 0,
			gridLineWidth: 0,
			categories: ['Mar 14', 'Mar 21', 'Mar 28', 'Apr 4'],
			crosshairs: true,
		},
		yAxis: {
			title: {
				text: 'Engagement Count',
				style: {
					color: '#738FB5',
					fontSize: '10px',
					fontWeight: '700',
					textTransform: 'uppercase',
				},
			},
			labels: {
				useHTML: true,
				format: '{value}',
				style: {
					color: '#738FB5',
					fontSize: '10px',
					fontWeight: '700',
					textTransform: 'uppercase',
				},
			},
			min: 0,
			max: 5,
			minTickInterval: 1,
			tickInterval: 1,
		},
		tooltip: {
			crosshairs: true,
			shared: true,
			useHTML: true,
			backgroundColor: '#292929',
			borderColor: 'none',
			headerFormat: '<span style="font-size:11px">Details</span><br>',
			pointFormat: '<span style="color:{point.color}">{series.name}</span>: <b>{point.y}</b><br/>',
			style: {
				color: '#fff',
				fontWeight: 'bold',
				fontFamily: 'Lato',
				fontSize: '12px',
				zIndex: '1',
			},
		},
		plotOptions: {
			series: {
				marker: {
					enabled: true,
				},
				stickyTracking: false,
			},
			areaspline: {
				stickyTracking: false,
			},
		},
		legend: {
			enabled: true,
			itemStyle: {
				color: '#292929',
				fontWeight: 'normal',
				textOverflow: 'undefined',
				width: '120px',
				fontFamily: 'Lato',
				fontSize: '14px',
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
		series: [
			{
				name: 'Me',
				marker: {
					enabled: true,
					symbol: 'circle',
				},
				color: staticChartColors[0],
				data: [2, 3, 1, 4],
				fillColor: {
					linearGradient: [0, 0, 0, 300],
					stops: [
						[0, Highcharts.color(staticChartColors[0]).setOpacity(0.3).get('rgba')],
						[1, Highcharts.color(staticChartColors[0]).setOpacity(0).get('rgba')],
					],
				},
			},
			{
				name: 'My Team Members',
				marker: {
					enabled: true,
					symbol: 'circle',
				},
				color: staticChartColors[1],
				data: [1, 2, 4, 5],
				fillColor: {
					linearGradient: [0, 0, 0, 300],
					stops: [
						[0, Highcharts.color(staticChartColors[1]).setOpacity(0.3).get('rgba')],
						[1, Highcharts.color(staticChartColors[1]).setOpacity(0).get('rgba')],
					],
				},
			},
			{
				name: 'Org. Members',
				marker: {
					enabled: true,
					symbol: 'circle',
				},
				color: staticChartColors[2],
				data: [3, 2, 1, 0],
				fillColor: {
					linearGradient: [0, 0, 0, 300],
					stops: [
						[0, Highcharts.color(staticChartColors[2]).setOpacity(0.3).get('rgba')],
						[1, Highcharts.color(staticChartColors[2]).setOpacity(0).get('rgba')],
					],
				},
			},
		],
	};

	return (
		<>
			{/* <Box className='weekly-trends-chart-bottom'> */}
			{/* <Typography variant='h4'>Line Chart</Typography> */}
			{/* <Box> */}
			<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
			{/* </Box>
			</Box> */}
		</>
	);
};
