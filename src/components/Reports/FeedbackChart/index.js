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

		if (mostFeedbackReportData && mostFeedbackReportData.data && mostFeedbackReportData.data.entityList) {
			const details = mostFeedbackReportData.data.entityList;
			const ChartData =
				details &&
				details.length &&
				details.map((item) => {
					item.name = getFullName(item);
					return item;
				});
			console.log(ChartData);
			setChartDetails(ChartData);
		}
	};

	const categories = chartDetails ? chartDetails.map((item) => item.name) : [];
	const oneOnOneRequested = chartDetails ? chartDetails.map((item) => item.oneOnOneRequested) : [];
	const requested = chartDetails ? chartDetails.map((item) => item.requested) : [];
	const shared = chartDetails ? chartDetails.map((item) => item.shared) : [];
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
			categories: [...categories],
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
				pointPadding: 0.4,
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
				data: [...oneOnOneRequested],
				color: '#FF9401',
			},
			{
				name: 'Requested',
				data: [...requested],
				color: '#39A3FA',
			},
			{
				name: 'Shared',
				data: [...shared],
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
