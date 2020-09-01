/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect, useState } from 'react';
import { CssBaseline } from '@material-ui/core';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { getFullName } from '../../../config/utils';

const FeedbackChart = (props) => {
	const { getMostFeedbackReport, getUserDetails } = props;
	const [chartDetails, setChartDetails] = useState([]);

	useEffect(() => {
		getFeedbackReportDetails();
	}, []);

	const getFeedbackReportDetails = async () => {
		const mostFeedbackReportData = await getMostFeedbackReport(getUserDetails('feedback'));
		console.log(mostFeedbackReportData);
		if (mostFeedbackReportData && mostFeedbackReportData.data && mostFeedbackReportData.data.entityList) {
			const details = mostFeedbackReportData.data.entityList;
			const ChartData =
				details &&
				details.length &&
				details.map((item) => {
					item.name = getFullName(item);
					return item;
				});

			setChartDetails(ChartData);
		}
	};

	const columnWithGroupedChartData = {
		chart: {
			type: 'column',
		},
		title: {
			text: '',
		},
		credits: {
			enabled: false,
		},
		xAxis: {
			categories: [chartDetails ? [...chartDetails.map((item) => item.name)] : ''],
		},
		yAxis: {
			allowDecimals: false,
			min: 0,
			title: {
				text: 'Number of Feedback',
			},
			lineWidth: 1,
		},
		tooltip: {
			formatter: function () {
				return (
					'<b>' + this.x + '</b><br/>' + this.series.name + ': ' + this.y + '<br/>' + 'Total: ' + this.point.stackTotal
				);
			},
		},
		plotOptions: {
			column: {
				stacking: 'normal',
				pointPadding: 0.3,
			},
			series: {
				cursor: 'pointer',
				point: {
					events: {
						click: function () {
							console.log('Category: ' + this.category + ', value: ' + this.y);
						},
					},
				},
			},
		},
		series: [
			{
				name: '1 on 1 Requested',
				data: [chartDetails ? [...chartDetails.map((item) => item.oneOnOneRequested)] : 0],
				color: '#FF9401',
			},
			{
				name: 'Requested',
				data: [chartDetails ? [...chartDetails.map((item) => item.requested)] : 0],
				color: '#39A3FA',
			},
			{
				name: 'Shared',
				data: [chartDetails ? [...chartDetails.map((item) => item.shared)] : 0],
				color: '#CB00FF',
			},
		],
	};

	return (
		<Fragment>
			<CssBaseline />
			<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
		</Fragment>
	);
};

export default FeedbackChart;
