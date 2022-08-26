import React from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { Avatar, Box, Tooltip, Typography } from '@material-ui/core';

import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import highchartsMore from 'highcharts/highcharts-more';
import solidGauge from 'highcharts/modules/solid-gauge';
import { getUserName } from '../../../config/utils';

highchartsMore(Highcharts);
solidGauge(Highcharts);

// src={
// 	'https://unlockokrblobcdnqa.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/e892a454-8a5c-4334-8ec0-e6b12aae119b.jpg'
// }
const CustomLabel = () => {
	return (
		<Avatar
			className={'avatar-type1'}
			src={
				'https://unlockokrblobcdnqa.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/e892a454-8a5c-4334-8ec0-e6b12aae119b.jpg'
			}
		>
			{getUserName({
				firstName: 'Navin',
				lastName: 'Pratap',
				fullName: `Navin Pratap`,
			})}
		</Avatar>
	);
};

export const ActivityGaugeChart = (props) => {
	const columnWithGroupedChartData = {
		chart: {
			type: 'solidgauge',
			height: '100%',
		},
		credits: {
			enabled: false,
		},
		title: {
			// align: 'center',
			// widthAdjust: -100,
			text: renderToString(<CustomLabel />),
			useHTML: true,
			x: 0,
			y: 310,
		},
		tooltip: {
			borderWidth: 0,
			shadow: false,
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
			// valueSuffix: '%',
			pointFormat: '{series.name}<br><span style="font-size:2em; font-weight: bold">{point.y} %</span>', //  color: {point.color};
			positioner: function (labelWidth, labelHeight, point) {
				// this.chart
				let pos = {
					x: (this.chart.chartWidth - labelWidth) / 2,
					y: this.chart.plotHeight / 2 + 15,
				};

				if (this.chart.hoverPoint.series.name === 'Move') {
					pos = {
						x: this.chart.hoverPoint.shapeArgs.r + 30,
						y: 30,
					};
				} else if (this.chart.hoverPoint.series.name === 'Exercise') {
					pos = {
						x: this.chart.hoverPoint.shapeArgs.r + 60,
						y: labelWidth / 2 + 30,
					};
				} else if (this.chart.hoverPoint.series.name === 'Stand') {
					pos = {
						x: this.chart.hoverPoint.shapeArgs.r + 90,
						y: this.chart.hoverPoint.shapeArgs.r - 35,
					};
				}
				// console.log('labelWidth ===> ', pos);
				return pos;
			},
		},
		pane: {
			startAngle: 0,
			endAngle: 360,
			background: [
				{
					// Track for Move
					outerRadius: '110%',
					innerRadius: '100%',
					backgroundColor: Highcharts.color(Highcharts.getOptions().colors[0]).setOpacity(0.3).get(),
					borderWidth: 0,
				},
				{
					// Track for Exercise
					outerRadius: '90%',
					innerRadius: '80%',
					backgroundColor: Highcharts.color(Highcharts.getOptions().colors[1]).setOpacity(0.3).get(),
					borderWidth: 0,
				},
				{
					// Track for Stand
					outerRadius: '70%',
					innerRadius: '60%',
					backgroundColor: Highcharts.color(Highcharts.getOptions().colors[2]).setOpacity(0.3).get(),
					borderWidth: 0,
				},
				// {
				// 	// Track for Stand
				// 	outerRadius: '50%',
				// 	innerRadius: '0%',
				// 	backgroundColor: Highcharts.color(Highcharts.getOptions().colors[2]).setOpacity(0.3).get(),
				// 	borderWidth: 0,
				// },
			],
		},
		yAxis: {
			min: 0,
			max: 100,
			lineWidth: 0,
			tickPositions: [],
		},
		plotOptions: {
			solidgauge: {
				dataLabels: {
					enabled: false,
					inside: false,
				},
				linecap: 'round',
				stickyTracking: false,
				rounded: true,
			},
		},
		legend: {
			enabled: false,
		},
		series: [
			{
				name: 'Move',
				data: [
					{
						color: Highcharts.getOptions().colors[0],
						radius: '110%',
						innerRadius: '100%',
						y: 75,
					},
				],
			},
			{
				name: 'Exercise',
				data: [
					{
						color: Highcharts.getOptions().colors[1],
						radius: '90%',
						innerRadius: '80%',
						y: 65,
					},
				],
			},
			{
				name: 'Stand',
				data: [
					{
						color: Highcharts.getOptions().colors[2],
						radius: '70%',
						innerRadius: '60%',
						y: 85,
					},
				],
			},
			// {
			// 	name: 'Navin',
			// 	dataLabels: {
			// 		format: 'point.value',
			// 		zIndex: 99999,
			// 		color: '#000',
			// 	},
			// 	data: [
			// 		{
			// 			color: '#fff',
			// 			radius: '50%',
			// 			innerRadius: '0%',
			// 			y: 100,
			// 		},
			// 	],
			// },
		],
	};
	const spLineChartData = {
		chart: {
			type: 'spline',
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
			accessibility: {
				description: '',
			},
			crosshair: true,
		},
		yAxis: {
			title: {
				text: '',
			},
			labels: {
				format: '{value} %',
				// formatter: function () {
				// 	return this.value + '%';
				// },
			},
			min: 0,
			max: 100,
			minTickInterval: 20,
			tickInterval: 20,
		},
		tooltip: {
			crosshairs: true,
			shared: true,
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
			headerShape: 'square',
			headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
			pointFormat: `<span style="color:{point.color}">\u25CF</span>
									<span> {point.x}</span> - 
									<span> Team - {point.y}</span> 
									Total: 100<br/>
									<hr/>
									<span>Average</span>
									3 Teams - 20 Members`,
		},
		legend: {
			enabled: false,
		},
		plotOptions: {
			spline: {
				marker: {
					radius: 4,
					lineColor: '#666666',
					lineWidth: 1,
				},
				stickyTracking: false,
			},
		},
		series: [
			{
				name: 'Spline-1',
				marker: {
					symbol: 'circle',
				},
				data: [
					5.2,
					5.7,
					8.7,
					13.9,
					18.2,
					21.4,
					25.0,
					{
						y: 26.4,
						// marker: {
						// 	symbol: 'url(https://www.highcharts.com/samples/graphics/sun.png)',
						// },
						// accessibility: {
						// 	description: 'Sunny symbol, this is the warmest point in the chart.',
						// },
					},
					22.8,
					17.5,
					12.1,
					7.6,
				],
			},
			{
				name: 'Spline-2',
				marker: {
					symbol: 'circle',
				},
				data: [
					{
						y: 1.5,
						// marker: {
						// 	symbol: 'url(https://www.highcharts.com/samples/graphics/snow.png)',
						// },
						// accessibility: {
						// 	description: 'Snowy symbol, this is the coldest point in the chart.',
						// },
					},
					1.6,
					3.3,
					5.9,
					10.5,
					13.5,
					14.5,
					14.4,
					11.5,
					8.7,
					4.7,
					2.6,
				],
			},
		],
	};

	return (
		<>
			<Box className='weekly-trends-chart-bottom'>
				<Typography variant='h4'>Activity Gauge Chart</Typography>
				<Box display={'flex'} justifyContent={'space-between'}>
					<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
					<HighchartsReact highcharts={Highcharts} options={spLineChartData} />
				</Box>
			</Box>
		</>
	);
};
