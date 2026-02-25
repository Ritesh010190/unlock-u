import React, { Fragment, useEffect, useState } from 'react';
import { CssBaseline } from '@material-ui/core';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { getFullName } from '../../../config/utils';
import { useTranslation } from 'react-i18next';

const FeedbackChart = (props) => {
	const { chartData } = props;
	const [chartDetails, setChartDetails] = useState([]);

	useEffect(() => {
		getFeedbackReportDetails();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [chartData]);

	const getFeedbackReportDetails = async () => {
		if (chartData.status === 'fulfilled') {
			const mostFeedbackReportData = chartData.value;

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
		}
	};

	const categories = chartDetails ? chartDetails.map((item) => item.name) : [];
	const oneOnOneRequested = chartDetails ? chartDetails.map((item) => item.oneOnOneRequested) : [];
	const requested = chartDetails ? chartDetails.map((item) => item.requested) : [];
	const shared = chartDetails ? chartDetails.map((item) => item.shared) : [];
	const { t } = useTranslation();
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
				text: `${t('numberofFeedback')}`,
			},
			lineWidth: 1,
		},
		tooltip: {
			formatter: function () {
				return (
					'<b>' +
					this.x +
					'</b><br/>' +
					this.series.name +
					': ' +
					this.y +
					'<br/>' +
					`${t('total')}  ` +
					this.point.stackTotal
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
						click: function () {},
					},
				},
			},
		},
		series: [
			{
				name: t('InsightsOneOnOne'),
				data: [...oneOnOneRequested],
				color: '#FF9401',
			},
			{
				name: t('InsightsRequested'),
				data: [...requested],
				color: '#0664B1',
			},
			{
				name: t('InsightsShared'),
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
