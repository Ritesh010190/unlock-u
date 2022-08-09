import React from 'react';
import * as ReactDOMServer from 'react-dom/server';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box, Typography } from '@material-ui/core';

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
	const employeeDetails = [
		{
			employeeId: 1498,
			firstName: 'Smrita',
			lastName: 'Gupta',
			fullName: 'Smrita Gupta',
			imagePath: null,
			progress: 4,
			confidenceId: 1,
			isOwner: 1,
		},
		{
			employeeId: 2541,
			firstName: 'Aashish',
			lastName: 'Juyal',
			fullName: 'Aashish Juyal',
			imagePath: null,
			progress: 0,
			confidenceId: 0,
			isOwner: 0,
		},
		{
			employeeId: 1687,
			firstName: 'Alok',
			lastName: 'Agarwal',
			fullName: 'Alok Agarwal',
			imagePath: null,
			progress: 0,
			confidenceId: 2,
			isOwner: 0,
		},
		{
			employeeId: 2768,
			firstName: 'Anirudh',
			lastName: 'Shekhawat',
			fullName: 'Anirudh Shekhawat',
			imagePath: null,
			progress: 0,
			confidenceId: 0,
			isOwner: 0,
		},
		{
			employeeId: 620,
			firstName: 'Atik',
			lastName: 'Jain',
			fullName: 'Atik Jain',
			imagePath: null,
			progress: 0,
			confidenceId: 0,
			isOwner: 0,
		},
		{
			employeeId: 2248,
			firstName: 'Dharmender',
			lastName: 'Chauhan',
			fullName: 'Dharmender Chauhan',
			imagePath: null,
			progress: 0,
			confidenceId: 3,
			isOwner: 0,
		},
		{
			employeeId: 21,
			firstName: 'Gajendra',
			lastName: 'Patwal',
			fullName: 'Gajendra Patwal',
			imagePath: null,
			progress: 0,
			confidenceId: 0,
			isOwner: 0,
		},
		{
			employeeId: 1499,
			firstName: 'Navin',
			lastName: 'Sengar',
			fullName: 'Navin Sengar',
			imagePath: null,
			progress: 70,
			confidenceId: 2,
			isOwner: 0,
		},
		{
			employeeId: 1686,
			firstName: 'Nayanaa',
			lastName: 'Raj',
			fullName: 'Nayanaa Raj',
			imagePath: null,
			progress: 0,
			confidenceId: 0,
			isOwner: 0,
		},
		{
			employeeId: 357,
			firstName: 'Pardeep',
			lastName: 'Kumar',
			fullName: 'Pardeep Kumar',
			imagePath: null,
			progress: 0,
			confidenceId: 0,
			isOwner: 0,
		},
		{
			employeeId: 389,
			firstName: 'Puja1',
			lastName: 'Kumari',
			fullName: 'Puja1 Kumari',
			imagePath: null,
			progress: 0,
			confidenceId: 2,
			isOwner: 0,
		},
		{
			employeeId: 794,
			firstName: 'Ritesh',
			lastName: 'Shrivastava',
			fullName: 'Ritesh Shrivastava',
			imagePath: null,
			progress: 0,
			confidenceId: 0,
			isOwner: 0,
		},
		{
			employeeId: 2522,
			firstName: 'Alok',
			lastName: 'Parhi',
			fullName: 'Alok Parhi',
			imagePath:
				'https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/6136d2eb-2afc-4122-96f4-9a751ae03a77.png',
			progress: 0,
			confidenceId: 3,
			isOwner: 0,
		},
	];
	const dataPrev = {
		2016: [
			['South Korea', 0],
			['Japan', 0],
			['Australia', 0],
			['Germany', 11],
			['Russia', 24],
			['China', 38],
			['Great Britain', 29],
			['United States', 46],
		],
		2012: [
			['South Korea', 13],
			['Japan', 0],
			['Australia', 0],
			['Germany', 0],
			['Russia', 22],
			['China', 51],
			['Great Britain', 19],
			['United States', 36],
		],
		2008: [
			['South Korea', 0],
			['Japan', 0],
			['Australia', 0],
			['Germany', 13],
			['Russia', 27],
			['China', 32],
			['Great Britain', 9],
			['United States', 37],
		],
		2004: [
			['South Korea', 0],
			['Japan', 5],
			['Australia', 16],
			['Germany', 0],
			['Russia', 32],
			['China', 28],
			['Great Britain', 0],
			['United States', 36],
		],
		2000: [
			['South Korea', 0],
			['Japan', 0],
			['Australia', 9],
			['Germany', 20],
			['Russia', 26],
			['China', 16],
			['Great Britain', 0],
			['United States', 44],
		],
	};

	const data = {
		2016: [
			['South Korea', 0],
			['Japan', 0],
			['Australia', 0],
			['Germany', 17],
			['Russia', 19],
			['China', 26],
			['Great Britain', 27],
			['United States', 46],
		],
		2012: [
			['South Korea', 13],
			['Japan', 0],
			['Australia', 0],
			['Germany', 0],
			['Russia', 24],
			['China', 38],
			['Great Britain', 29],
			['United States', 46],
		],
		2008: [
			['South Korea', 0],
			['Japan', 0],
			['Australia', 0],
			['Germany', 16],
			['Russia', 22],
			['China', 51],
			['Great Britain', 19],
			['United States', 36],
		],
		2004: [
			['South Korea', 0],
			['Japan', 16],
			['Australia', 17],
			['Germany', 0],
			['Russia', 27],
			['China', 32],
			['Great Britain', 0],
			['United States', 37],
		],
		2000: [
			['South Korea', 0],
			['Japan', 0],
			['Australia', 16],
			['Germany', 13],
			['Russia', 32],
			['China', 28],
			['Great Britain', 0],
			['United States', 36],
		],
	};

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

	const getData = (data) =>
		data.map((country, i) => ({
			name: country[0],
			y: country[1],
			color: countries[i].color,
		}));
	const columnWithGroupedChartData = {
		chart: {
			type: 'column',
		},
		credits: {
			enabled: false,
		},
		title: {
			text: '',
			align: 'left',
		},
		subtitle: {
			text: '',
			align: 'left',
		},
		plotOptions: {
			series: {
				grouping: false,
				borderWidth: 0,
			},
		},
		legend: {
			enabled: true,
		},
		tooltip: {
			shared: false,
			headerFormat: '<span style="font-size: 15px">{point.point.name}</span><br/>',
			pointFormat: `<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.y} medals</b><br/><hr/>`,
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
		xAxis: {
			type: 'category',
			accessibility: {
				description: '',
			},
			max: 4,
			labels: {
				useHTML: true,
				animate: true,
				formatter: (ctx) => {
					let flag;

					countries.forEach(function (country) {
						if (country.name === ctx.value) {
							flag = country.flag;
						}
					});

					// return ReactDOMServer.renderToStaticMarkup(
					// 	<CustomLabel name={ctx.value} flag={flag} ctx={ctx} employeeDetails={employeeDetails} />
					// );
					return `${flag.toUpperCase()}<br><span class="f32">
					    <span class="flag ${flag}"></span>
					</span>`;
				},
				style: {
					textAlign: 'center',
				},
			},
		},
		yAxis: [
			{
				title: {
					text: '',
				},
				showFirstLabel: false,
			},
		],
		series: [
			{
				color: 'rgb(158, 159, 163)',
				pointPlacement: -0.2,
				linkedTo: 'main',
				data: dataPrev[2016].slice(),
				name: '2012',
			},
			{
				name: '2016',
				id: 'main',
				dataSorting: {
					enabled: true,
					matchByName: true,
				},
				dataLabels: [
					{
						enabled: true,
						inside: true,
						style: {
							fontSize: '16px',
						},
					},
				],
				data: getData(data[2016]).slice(),
			},
		],
		exporting: {
			allowHTML: true,
		},
	};

	return (
		<>
			<Box className='weekly-trends-chart-bottom'>
				<Typography variant='h4'>Column Comparison Chart</Typography>
				<Box>
					<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
				</Box>
			</Box>
		</>
	);
};
