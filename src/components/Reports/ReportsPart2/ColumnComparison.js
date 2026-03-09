import React from 'react';
import * as ReactDOMServer from 'react-dom/server';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import borderRadius from 'highcharts-border-radius';
import { Box, Typography } from '@material-ui/core';
import { LineChart } from './LineChart';

// borderRadius(Highcharts);

const CustomLabel = ({ name, flag, ctx, employeeDetails }) => {
	// console.log(name, flag, ctx, employeeDetails);
	const handleClick = (e) => {
		console.log(e);
	};
	return (
		<Box>
			<Typography>{flag}</Typography>
			<br />
			<Box onClick={handleClick} className={`flag ${flag}`}>
				<img
					alt=''
					src='https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/6136d2eb-2afc-4122-96f4-9a751ae03a77.png'
				/>
			</Box>
		</Box>
	);
};

export const ColumnComparison = (props) => {
	const countries = [
		{
			name: 'South Korea',
			flag: 'kr',
			color: 'rgb(201, 36, 39)',
		},
		{
			name: 'Japan',
			flag: 'jp',
			color: 'rgb(201, 36, 39)',
		},
		{
			name: 'Australia',
			flag: 'au',
			color: 'rgb(0, 82, 180)',
		},
		{
			name: 'Germany',
			flag: 'de',
			color: 'rgb(0, 0, 0)',
		},
		{
			name: 'Russia',
			flag: 'ru',
			color: 'rgb(240, 240, 240)',
		},
		{
			name: 'China',
			flag: 'cz',
			color: 'rgb(255, 217, 68)',
		},
		{
			name: 'Great Britain',
			flag: 'gb',
			color: 'rgb(0, 82, 180)',
		},
		{
			name: 'United States',
			flag: 'us',
			color: 'rgb(215, 0, 38)',
		},
	];
	const staticChartColors = ['#EA9246', '#FF9BE9', '#9F9CF5', '#2BEDE1'];

	const columnWithGroupedChartData = {
		chart: {
			type: 'column',
		},
		title: {
			align: 'left',
			text: 'Overall Performance',
		},
		subtitle: {
			align: 'left',
			text: '',
		},
		credits: {
			enabled: false,
		},
		accessibility: {
			announceNewData: {
				enabled: true,
			},
		},
		xAxis: {
			type: '',
			labels: {
				useHTML: true,
				align: 'center',
				formatter: (detail) => {
					return '';
				},
			},
		},
		yAxis: {
			title: {
				text: 'Engagement Count',
				style: {
					color: '#416390',
					fontSize: '10px',
					fontWeight: '700',
					textTransform: 'uppercase',
				},
			},
			labels: {
				useHTML: true,
				// format: '{value}',
				style: {
					color: '#416390',
					fontSize: '10px',
					fontWeight: '700',
					textTransform: 'uppercase',
				},
			},
			min: 0,
			max: 100,
			minTickInterval: 20,
			tickInterval: 20,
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
		plotOptions: {
			series: {
				borderWidth: 0,
				dataLabels: {
					enabled: true,
					format: '{point.y}',
				},
			},
			column: {
				borderRadiusTopLeft: 5,
				borderRadiusTopRight: 5,
			},
		},

		tooltip: {
			headerFormat: '<span style="font-size:11px">Details</span><br>',
			pointFormat: '<span style="color:{point.color}">{point.name}</span>: <b>{point.y}</b><br/>',
		},

		series: [
			{
				name: 'Me',
				// colorByPoint: true,
				color: staticChartColors[0],
				className: 'round-on-top',
				data: [
					{
						name: 'Me',
						y: 50,
						drilldown: null,
					},
				],
			},
			{
				name: 'My Team Members',
				// colorByPoint: true,
				color: staticChartColors[1],
				className: 'round-on-top',
				data: [
					{
						name: 'My Team Members',
						y: 65,
					},
				],
			},
			{
				name: 'Org. Members',
				// colorByPoint: true,
				color: staticChartColors[2],
				className: 'round-on-top',
				data: [
					{
						name: 'Org. Members',
						y: 90,
					},
				],
			},
		],
	};

	return (
		<>
			<Box className='weekly-trends-chart-bottom'>
				<Typography variant='h4'>Column Comparison Chart</Typography>
				<Box display={'flex'} justifyContent={'space-between'}>
					<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
					<LineChart />
				</Box>
			</Box>
		</>
	);
};
