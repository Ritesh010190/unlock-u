import React from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Avatar, Box, Typography } from '@material-ui/core';
import highchartsMore from 'highcharts/highcharts-more';
import stock from 'highcharts/modules/stock';
import { getUserName } from '../../../config/utils';

highchartsMore(Highcharts);
stock(Highcharts);

const CustomLabel = ({ name, flag, ctx, _employeeDetails }) => {
	// console.log(name, flag, ctx);
	return (
		<Box>
			<Box display='flex' justifyContent='space-between'>
				<Typography>Oct 28, 21&nbsp;&nbsp;&nbsp;&nbsp;</Typography>
				<Typography>&nbsp;&nbsp;&nbsp;&nbsp;Jan 28, 21</Typography>
			</Box>
			<Box onClick={() => alert('1')}>{`Q${name}`}</Box>
			{name === 0 && <Box>Me</Box>}
			{name === 1 && <Box>My Team Members</Box>}
			{name === 2 && <Box>Org. Members</Box>}
		</Box>
	);
};

export const TeamPerformanceDelta = (props) => {
	const staticChartColors = ['#07A363', '#FF9401', '#FF0000', '#D5DAE1'];
	const columnWithGroupedChartData = {
		chart: {
			type: 'column',
			scrollablePlotArea: {
				scrollPositionX: 1,
			},
		},
		credits: {
			enabled: false,
		},
		title: {
			text: 'Overall Performance',
		},
		xAxis: {
			title: {
				text: '',
				style: {
					color: '#416390',
					fontSize: '10px',
					fontWeight: '700',
					textTransform: 'uppercase',
				},
			},
			labels: {
				useHTML: true,
				animate: true,
				overflow: 'justify',
				formatter: (ctx) => {
					return renderToStaticMarkup(<CustomLabel name={ctx.value} flag={ctx.value} ctx={ctx} />);
				},
				style: {
					textAlign: 'center',
				},
			},
			tickLength: 0,
		},
		yAxis: [
			{
				title: {
					text: 'OKR(s) Count',
					style: {
						color: '#416390',
						fontSize: '10px',
						fontWeight: '700',
						textTransform: 'uppercase',
					},
				},
				labels: {
					useHTML: true,
					format: '{value}',
					style: {
						color: '#416390',
						fontSize: '10px',
						fontWeight: '700',
						textTransform: 'uppercase',
					},
					// formatter: (detail) => {
					// 	// console.log(detail.value);
					// 	return detail && detail.value === 0
					// 		? `${detail.value}`
					// 		: detail && detail.value
					// 		? detail.value === 100
					// 			? `${detail.value.toString().charAt(0)}${detail.value.toString().charAt(1)}`
					// 			: `${detail.value.toString().charAt(0)}`
					// 		: '';
					// },
				},
				min: 0,
				max: 10,
				minTickInterval: 2,
				tickInterval: 2,
			},
			{
				opposite: true,
				title: {
					text: 'Progress',
					style: {
						color: '#416390',
						fontSize: '10px',
						fontWeight: '700',
						textTransform: 'uppercase',
					},
				},
				labels: {
					useHTML: true,
					style: {
						color: '#416390',
						fontSize: '10px',
						fontWeight: '700',
						textTransform: 'uppercase',
					},
					formatter: (detail) => {
						return detail && detail.value === 0
							? `${detail.value} %`
							: detail && detail.value
							? `${detail.value}0 %`
							: '';
					},
				},
				min: 0,
				max: 10,
				minTickInterval: 2,
				tickInterval: 2,
			},
		],
		legend: {
			enabled: false,
		},
		tooltip: {
			shared: false,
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
			column: {
				stacking: 'normal',
				dataLabels: {
					enabled: true,
					useHTML: true,
					borderWidth: 0,
					// borderColor: '#fff',
					format: '<span>{point.y}</span>',
					// style: {},
				},
			},
			scatter: {
				borderWidth: 0,
				dataLabels: {
					enabled: true,
					useHTML: true,
					padding: 0,
					className: 'scatter-data-labels',
					style: {},
					format: '<span style="color: #fff;background-color: transparent;">{point.y}0%</span>',
				},
				stickyTracking: false,
			},
			series: {
				marker: {
					enabled: true,
				},
			},
			// spline: {
			// 	dataLabels: {
			// 		enabled: true,
			// 		useHTML: true,
			// 		padding: 0,
			// 		className: 'scatter-data-labels',
			// 		style: {},
			// 		format: '<span style="color: #fff;background-color: transparent;">{point.y}0%</span>',
			// 	},
			// },
		},
		series: [
			{
				name: 'OKR Test',
				stack: 'Q1',
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
					pointFormat: `<span style="color:{point.color}">\u25CF</span>
									<span> {point.date}</span> - 
									<span> {point.xLabel} - {point.y}</span> 
									Total: {point.stackTotal}`,
				},
				data: [
					{
						y: 1,
						xLabel: 'Q1',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[0],
					},
					{
						y: 1,
						xLabel: 'Q1',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[0],
					},
					{
						y: 1,
						xLabel: 'Q1',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[0],
					},
				],
			},
			{
				name: 'OKR React',
				stack: 'Q1',
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
					pointFormat: `<span style="color:{point.color}">\u25CF</span>
									<span> {point.date}</span> - 
									<span> {point.xLabel} - {point.y}</span> 
									Total: {point.stackTotal}`,
				},
				data: [
					{
						y: 1,
						xLabel: 'Q1',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[1],
					},
					{
						y: 2,
						xLabel: 'Q1',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[1],
					},
					{
						y: 2,
						xLabel: 'Q1',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[1],
					},
				],
			},
			{
				name: 'OKR POC',
				stack: 'Q1',
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
					pointFormat: `<span style="color:{point.color}">\u25CF</span>
									<span> {point.date}</span> - 
									<span> {point.xLabel} - {point.y}</span> 
									Total: {point.stackTotal}`,
				},
				data: [
					{
						y: 1,
						xLabel: 'Q1',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[2],
					},
					{
						y: 1,
						xLabel: 'Q1',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[2],
					},
					{
						y: 3,
						xLabel: 'Q1',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[2],
					},
				],
			},
			// ================
			{
				name: 'Team Test OKR',
				stack: 'Q4',
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
					pointFormat: `<span style="color:{point.color}">\u25CF</span>
									<span> {point.date}</span> - 
									<span> {point.xLabel} - {point.y}</span> 
									Total: {point.stackTotal}<br/>
									<hr/>
									<span>Average</span>
									3 Teams - 20 Members`,
				},
				data: [
					{
						y: 1,
						xLabel: 'Q4',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[0],
					},
					{
						y: 1,
						xLabel: 'Q4',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[0],
					},
					{
						y: 2,
						xLabel: 'Q4',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[0],
					},
				],
			},
			{
				name: 'Team Q OKR',
				stack: 'Q4',
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
					pointFormat: `<span style="color:{point.color}">\u25CF</span>
									<span> {point.date}</span> - 
									<span> {point.xLabel} - {point.y}</span> 
									Total: {point.stackTotal}<br/>
									<hr/>
									<span>Average</span>
									3 Teams - 20 Members`,
				},
				data: [
					{
						y: 1,
						xLabel: 'Q4',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[1],
					},
					{
						y: 2,
						xLabel: 'Q4',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[1],
					},
					{
						y: 2,
						xLabel: 'Q4',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[1],
					},
				],
			},
			{
				name: 'Team Alpha OKR',
				stack: 'Q4',
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
					pointFormat: `<span style="color:{point.color}">\u25CF</span>
									<span> {point.date}</span> - 
									<span> {point.xLabel} - {point.y}</span> 
									Total: {point.stackTotal}<br/>
									<hr/>
									<span>Average</span>
									3 Teams - 20 Members`,
				},
				data: [
					{
						y: 3,
						xLabel: 'Q4',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[2],
					},
					{
						y: 2,
						xLabel: 'Q4',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[2],
					},
					{
						y: 4,
						xLabel: 'Q4',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
						color: staticChartColors[2],
					},
				],
			},
			{
				type: 'scatter',
				name: 'Compression',
				data: [4.5, 4.5, 6.5],
				marker: {
					radius: 15,
					symbol: 'square',
					fillColor: staticChartColors[3],
					// symbol: 'url(https://www.highcharts.com/samples/graphics/sun.png)',
					// width: 40,
					// height: 20,
				},
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span><br/>',
					pointFormat: `<span>{point.y}%</span>`,
				},
			},
			// {
			// 	name: 'Lower Overall Progress',
			// 	type: 'spline',
			// 	data: [4, 4, 4],
			// 	marker: {
			// 		enabled: false,
			// 		symbol: 'circle',
			// 	},
			// 	states: {
			// 		hover: {
			// 			lineWidth: 0,
			// 		},
			// 	},
			// 	enableMouseTracking: false,
			// 	tooltip: {
			// 		useHTML: true,
			// 		headerShape: 'square',
			// 		headerFormat: '<span style="text-align: center"><b>{series.name}</b></span>',
			// 		pointFormat: ` - <span>{point.y}0 %</span>`,
			// 	},
			// },
			// {
			// 	name: 'Higher Overall Progress',
			// 	type: 'spline',
			// 	data: [6, 6, 6],
			// 	marker: {
			// 		enabled: false,
			// 		symbol: 'circle',
			// 	},
			// 	states: {
			// 		hover: {
			// 			lineWidth: 0,
			// 		},
			// 	},
			// 	enableMouseTracking: false,
			// 	tooltip: {
			// 		useHTML: true,
			// 		headerShape: 'square',
			// 		headerFormat: '<span style="text-align: center"><b>{series.name}</b></span>',
			// 		pointFormat: ` - <span>{point.y}0 %</span>`,
			// 	},
			// },
		],
	};

	return (
		<>
			<Box className='weekly-trends-chart-bottom'>
				<Typography variant='h4'>My Team Performance Delta​</Typography>
				<Box>
					<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
				</Box>
			</Box>
		</>
	);
};
