import React, { Fragment } from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useTranslation } from 'react-i18next';

const WeeklyTrend = (props) => {
	const { t } = useTranslation();
	const columnWithGroupedChartData = {
		// chart: {
		// 	type: 'spline',
		// },
		title: {
			text: '',
		},
		subtitle: {
			text: '',
		},
		credits: {
			enabled: false,
		},
		xAxis: {
			title: {
				text: null,
			},
			categories: [
				'Week 1<br/>May 2 2022',
				'Week 2<br/>May 9 2022',
				'Week 3<br/>May 16 2022',
				'Week 4<br/>May 22 2022',
				'Week 5<br/>May 30 2022',
			],
			labels: {
				useHTML: true,
			},
		},
		yAxis: [
			{
				title: {
					text: null,
				},
				labels: {
					// align: 'left',
					// x: 3,
					// y: 16,
					format: '{value} %',
				},
				min: 0,
				max: 100,
				margin: 20,
				minTickInterval: 20,
				// showFirstLabel: true,
			},
			{
				// linkedTo: 0,
				// gridLineWidth: 0,
				opposite: true,
				title: {
					text: null,
				},
				labels: {
					// align: 'right',
					// x: -3,
					// y: 16,
					// format: '{value}',
					useHTML: true,
					formatter: (detail) => {
						// console.log(detail?.value);
						if (detail?.value === 0) {
							return `<span>
									<svg width='30' height='30' viewBox='0 0 30 30' fill='none' xmlns='http://www.w3.org/2000/svg'>
										<path
											fill-rule='evenodd'
											clip-rule='evenodd'
											d='M3.75 5.25C3.54289 5.25 3.375 5.41789 3.375 5.625V24.375C3.375 24.5821 3.54289 24.75 3.75 24.75H26.25C26.4571 24.75 26.625 24.5821 26.625 24.375V9.375C26.625 9.16789 26.4571 9 26.25 9H15C14.6022 9 14.2206 8.84196 13.9393 8.56066L10.6287 5.25H3.75ZM0.375 5.625C0.375 3.76104 1.88604 2.25 3.75 2.25H11.25C11.6478 2.25 12.0294 2.40804 12.3107 2.68934L15.6213 6H26.25C28.114 6 29.625 7.51104 29.625 9.375V24.375C29.625 26.239 28.114 27.75 26.25 27.75H3.75C1.88604 27.75 0.375 26.239 0.375 24.375V5.625Z'
											fill='#292929'
										/>
									</svg>
								</span>`;
						} else if (detail?.value === 50) {
							return `<span>
									<svg width='30' height='30' viewBox='0 0 30 30' fill='none' xmlns='http://www.w3.org/2000/svg'>
										<path
											fill-rule='evenodd'
											clip-rule='evenodd'
											d='M3.75 5.25C3.54289 5.25 3.375 5.41789 3.375 5.625V24.375C3.375 24.5821 3.54289 24.75 3.75 24.75H26.25C26.4571 24.75 26.625 24.5821 26.625 24.375V9.375C26.625 9.16789 26.4571 9 26.25 9H15C14.6022 9 14.2206 8.84196 13.9393 8.56066L10.6287 5.25H3.75ZM0.375 5.625C0.375 3.76104 1.88604 2.25 3.75 2.25H11.25C11.6478 2.25 12.0294 2.40804 12.3107 2.68934L15.6213 6H26.25C28.114 6 29.625 7.51104 29.625 9.375V24.375C29.625 26.239 28.114 27.75 26.25 27.75H3.75C1.88604 27.75 0.375 26.239 0.375 24.375V5.625Z'
											fill='#292929'
										/>
									</svg>
								</span>`;
						} else if (detail?.value === 100) {
							return `<span>
									<svg width='30' height='30' viewBox='0 0 30 30' fill='none' xmlns='http://www.w3.org/2000/svg'>
										<path
											fill-rule='evenodd'
											clip-rule='evenodd'
											d='M3.75 5.25C3.54289 5.25 3.375 5.41789 3.375 5.625V24.375C3.375 24.5821 3.54289 24.75 3.75 24.75H26.25C26.4571 24.75 26.625 24.5821 26.625 24.375V9.375C26.625 9.16789 26.4571 9 26.25 9H15C14.6022 9 14.2206 8.84196 13.9393 8.56066L10.6287 5.25H3.75ZM0.375 5.625C0.375 3.76104 1.88604 2.25 3.75 2.25H11.25C11.6478 2.25 12.0294 2.40804 12.3107 2.68934L15.6213 6H26.25C28.114 6 29.625 7.51104 29.625 9.375V24.375C29.625 26.239 28.114 27.75 26.25 27.75H3.75C1.88604 27.75 0.375 26.239 0.375 24.375V5.625Z'
											fill='#292929'
										/>
									</svg>
								</span>`;
						} else {
							return;
						}
					},
				},
				min: 0,
				max: 100,
				margin: 20,
				minTickInterval: 20,
				// showFirstLabel: true,
			},
		],
		tooltip: {
			headerFormat: '<b>{series.name}</b><br>',
			pointFormat: '{point.y:.2f} %',
		},

		plotOptions: {
			series: {
				marker: {
					enabled: false,
				},
			},
		},

		colors: ['#6CF', '#39F', '#06C', '#036', '#000'],
		series: [
			{
				name: 'My Confidence',
				data: [0, 40, 48, 55, 97],
			},
			{
				name: 'My Progress',
				data: [0, 45, 75, 85, 88],
			},
			{
				name: 'Avg. Team Confidence',
				data: [0, 35, 80, 90, 92],
			},
			{
				name: 'Avg. Team Progress',
				data: [0, 30, 90, 95, 98],
			},
		],

		responsive: {
			rules: [
				{
					condition: {
						maxWidth: 500,
					},
					chartOptions: {
						plotOptions: {
							series: {
								marker: {
									radius: 2.5,
								},
							},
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
	};

	return (
		<Fragment>
			<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
		</Fragment>
	);
};

export default WeeklyTrend;
