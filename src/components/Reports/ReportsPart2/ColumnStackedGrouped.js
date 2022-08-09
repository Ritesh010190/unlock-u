import React from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box, IconButton, Menu, MenuItem, Typography } from '@material-ui/core';
import MoreVertIcon from '@material-ui/icons/MoreVert';

const CustomLabel = ({ _name, _flag, _ctx, _employeeDetails }) => {
	// console.log(name, flag, ctx);
	const [anchorEl, setAnchorEl] = React.useState(null);
	const open = Boolean(anchorEl);
	const ITEM_HEIGHT = 48;
	const options = ['None', 'Titania', 'Triton', 'Umbriel'];
	setTimeout(() => {
		const idDoc = document.getElementById('open_custom_menu');
		console.log(idDoc);
		if (idDoc) {
			idDoc.addEventListener('click', function (event) {
				event.preventDefault();
				event.stopPropagation();
				console.log('Working...', event);
			});
		}
	}, 5000);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Box>
			<Box display='flex' justifyContent='space-between'>
				<Typography>Ind.&nbsp;&nbsp;&nbsp;&nbsp;</Typography>
				<Typography>&nbsp;&nbsp;&nbsp;&nbsp;Team</Typography>
			</Box>
			<Box className='flag' display='flex' justifyContent='center' alignItems='center'>
				<img
					alt=''
					height={30}
					width={30}
					src='https://unlockokrblobcdnqa.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/e892a454-8a5c-4334-8ec0-e6b12aae119b.jpg'
				/>
				<Box>
					<IconButton
						aria-label='more'
						aria-controls='long-menu'
						aria-haspopup='true'
						onClick={handleClick}
						id='open_custom_menu'
					>
						<MoreVertIcon />
					</IconButton>
					<Menu
						id='long-menu'
						anchorEl={anchorEl}
						keepMounted
						open={open}
						onClose={handleClose}
						PaperProps={{
							style: {
								maxHeight: ITEM_HEIGHT * 4.5,
								width: '20ch',
							},
						}}
					>
						{options.map((option) => (
							<MenuItem key={option} selected={option === 'Pyxis'} onClick={handleClose}>
								{option}
							</MenuItem>
						))}
					</Menu>
				</Box>
			</Box>
		</Box>
	);
};

export const ColumnStackedGrouped = (props) => {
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
			imagePath:
				'https://unlockokrblobcdnqa.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/e892a454-8a5c-4334-8ec0-e6b12aae119b.jpg',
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
	const columnWithGroupedChartData = {
		chart: {
			type: 'column',
		},
		credits: {
			enabled: false,
		},
		title: {
			text: '',
		},
		xAxis: {
			title: {
				text: 'Team Members',
				style: {
					color: '#738FB5',
					fontSize: '10px',
					fontWeight: '700',
					textTransform: 'uppercase',
				},
			},
			labels: {
				useHTML: true,
				animate: true,
				formatter: (ctx) => {
					return renderToString(
						<CustomLabel name={ctx.value} flag={ctx.value} ctx={ctx} employeeDetails={employeeDetails} />
					);
				},
				style: {
					textAlign: 'center',
				},
			},
		},
		yAxis: [
			{
				title: {
					text: 'OKR(s) Count',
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
				max: 10,
				minTickInterval: 2,
				tickInterval: 2,
			},
			{
				opposite: true,
				title: {
					text: 'Progress',
					style: {
						color: '#738FB5',
						fontSize: '10px',
						fontWeight: '700',
						textTransform: 'uppercase',
					},
				},
				labels: {
					useHTML: true,
					style: {
						color: '#738FB5',
						fontSize: '10px',
						fontWeight: '700',
						textTransform: 'uppercase',
					},
					formatter: (detail) => {
						console.log(detail);
						return detail.value === 0 ? `${detail.value} %` : `${detail.value}0 %`;
					},
				},
				min: 0,
				max: 10,
				minTickInterval: 2,
				tickInterval: 2,
			},
		],
		// yAxis: {
		// 	allowDecimals: false,
		// 	min: 0,
		// 	title: {
		// 		text: '',
		// 	},
		// },
		legend: {
			enabled: false,
		},
		tooltip: {
			// formatter: function () {
			// 	return '<b>' + this.x + '</b><br/>' + this.series.name + ': ' + this.y + '<br/>Total: ' + this.point.stackTotal;
			// },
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
			},
			series: {
				marker: {
					enabled: true,
				},
			},
		},
		series: [
			{
				name: 'OKR Test',
				stack: 'Individual',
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
						xLabel: 'Individual',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 1,
						xLabel: 'Individual',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 1,
						xLabel: 'Individual',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 1,
						xLabel: 'Individual',
						date: 'Aug 11, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
				],
			},
			{
				name: 'OKR React',
				stack: 'Individual',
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
						xLabel: 'Individual',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Individual',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Individual',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 5,
						xLabel: 'Individual',
						date: 'Aug 11, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
				],
			},
			{
				name: 'OKR POC',
				stack: 'Individual',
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
						xLabel: 'Individual',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 1,
						xLabel: 'Individual',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 3,
						xLabel: 'Individual',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Individual',
						date: 'Aug 11, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
				],
			},
			// ================
			{
				name: 'Team Test OKR',
				stack: 'Team',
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
						xLabel: 'Team',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 1,
						xLabel: 'Team',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Team',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 3,
						xLabel: 'Team',
						date: 'Aug 11, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
				],
			},
			{
				name: 'Team Q OKR',
				stack: 'Team',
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
						xLabel: 'Team',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Team',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Team',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Team',
						date: 'Aug 11, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
				],
			},
			{
				name: 'Team Alpha OKR',
				stack: 'Team',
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
						xLabel: 'Team',
						date: 'Aug 08, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 2,
						xLabel: 'Team',
						date: 'Aug 09, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 4,
						xLabel: 'Team',
						date: 'Aug 10, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
					{
						y: 1,
						xLabel: 'Team',
						date: 'Aug 11, 21 (Q3)',
						totalTeam: '',
						totalMember: '',
					},
				],
			},
			{
				name: 'Overall Progress',
				type: 'spline',
				data: [7, 7, 7, 7],
				tooltip: {
					useHTML: true,
					headerShape: 'square',
					headerFormat: '<span style="text-align: center"><b>{series.name}</b></span>',
					pointFormat: ` - <span>{point.y}0 %</span>`,
				},
			},
		],
	};

	return (
		<>
			<Box className='weekly-trends-chart-bottom'>
				<Typography variant='h4'>Column Stacked Grouped Chart</Typography>
				<Box>
					<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
				</Box>
			</Box>
		</>
	);
};
