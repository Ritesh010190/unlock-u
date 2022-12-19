import { Avatar, Box } from '@material-ui/core';
import HighchartsReact from 'highcharts-react-official';
import React, { useState, useEffect, Fragment } from 'react';
import { getUserName } from '../../../config/utils';
import * as Highcharts from 'highcharts';
import { ReportsGaugeChart } from '../../Reports/HighchartReports/ReportsGaugeChart';

export const UserSnapshot = (props: any) => {
	const { user, isTeamAssessment } = props;
	console.log(user);
	const columnWithGroupedChartData = {
		chart: {
			renderTo: 'container',
			type: 'pie',
		},
		title: {
			text: 'sdsd',
		},
		plotOptions: {
			// pie: {
			// 	shadow: false,
			// 	colors: ['#50B432', '#ED561B', '#DDDF00'],
			// },
			pie: {
				innerSize: 100,
				depth: 45,
				dataLabels: {
					enabled: true,
					format: '<b></b><br>{point.percentage:.1f} %',
					distance: -50,
					filter: {
						property: 'percentage',
						operator: '>',
						value: 4,
					},
				},
			},
		},
		series: [
			{
				name: 'OKRs',
				size: '100%',
				innerSize: '85%',
				showInLegend: false,
				dataLabels: {
					enabled: false,
				},
				data: [
					{
						name: 'Red slice',
						y: 70,
						color: 'green',
					},
					{
						name: 'Green slice',
						y: 20,
						color: '#E1E1E1',
					},
				],
			},
		],
	};

	const barChartData = {
		chart: {
			renderTo: 'container',
			type: 'column',
		},
		xAxis: {
			categories: ['Arsenal', 'Chelsea', 'Liverpool', 'Manchester United'],
		},
		series: [
			{
				name: 'BPL',
				data: [3, 5, 1, 13],
			},
			{
				name: 'FA Cup',
				data: [14, 8, 8, 12],
			},
			{
				name: 'CL',
				data: [0, 2, 6, 3],
			},
		],
		title: {
			text: 'sdsd',
		},
		plotOptions: {
			column: {
				stacking: 'normal',
				dataLabels: {
					enabled: true,
				},
			},
		},
	};

	return (
		<>
			{isTeamAssessment && (
				<Box>
					{user?.imagePath ? (
						<Box>
							<Avatar src={user.imagePath} />
							{`${user.firstName} ${user.lastName}`}
						</Box>
					) : (
						<Box>
							<Avatar>
								{getUserName({
									fullName: '',
									firstName: user?.firstName,
									lastName: user?.lastName,
								})}
							</Avatar>
							{`${user.firstName} ${user.lastName}`}
						</Box>
					)}
				</Box>
			)}

			<Box>
				{/* <HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} /> */}
				{/* <ReportsGaugeChart /> */}
				<Box>Q4, 2022</Box>
				<Box display={'flex'} className='chartContainer'>
					<Box>
						<HighchartsReact highcharts={Highcharts} options={barChartData} />
					</Box>
					<Box>
						<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
					</Box>
				</Box>
			</Box>
		</>
	);
};
