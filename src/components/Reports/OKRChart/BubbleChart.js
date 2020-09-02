import React from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import HC_more from 'highcharts/highcharts-more';

HC_more(Highcharts);

const baseChartOptions = {
	chart: {
		type: 'bubble',
		plotBorderWidth: 1,
		zoomType: 'xy',
	},

	legend: {
		enabled: false,
	},

	title: {
		enabled: false,
	},

	accessibility: {
		point: {
			valueDescriptionFormat: '{index}. {point.name}, fat: {point.x}g, sugar: {point.y}g, obesity: {point.z}%.',
		},
	},

	xAxis: {
		categories: ['On Track', 'Lagging', 'At Risk'],
		tickmarkPlacement: 'between',
		min: 0,
		max: 2,
		gridLineWidth: 1,
		title: {
			enabled: false,
		},
	},
	credits: {
		enabled: false,
	},

	yAxis: {
		max: 100,
		min: 0,
		title: {
			enabled: false,
		},
		labels: {
			format: '{value}%',
		},
		tickInterval: 10,
	},

	tooltip: {
		useHTML: true,
		headerFormat: '<table>',
		pointFormat:
			'<tr><th colspan="2"><h3>{point.country}</h3></th></tr>' +
			'<tr><th>Fat intake:</th><td>{point.x}g</td></tr>' +
			'<tr><th>Sugar intake:</th><td>{point.y}g</td></tr>' +
			'<tr><th>Obesity (adults):</th><td>{point.z}%</td></tr>',
		footerFormat: '</table>',
		followPointer: true,
	},

	plotOptions: {
		bubble: {
			color: '#39a3fa',
			marker: {
				fillColor: 'white',
			},
		},
		series: {
			dataLabels: {
				enabled: true,
				format: '{point.name}',
			},
		},
	},
};

const BubbleChart = ({ data }) => {
	const bubbleChartOptions = Object.assign(
		{
			series: [
				{
					data: data.map((bubble) => ({
						x: bubble.axis,
						y: bubble.score,
						z: bubble.contributorsCount,
						name: `${bubble.score}% Contributors ${bubble.contributorsCount}`,
					})),

					// [
					// 	{ x: -0.5, y: 95, z: 100, name: 'BE', country: 'Belgium' },
					// 	{ x: -0, y: 50.9, z: 15, name: 'DE', country: 'Germany' },
					// 	{ x: 0.5, y: 91.5, z: 85, name: 'FI', country: 'Finland' },
					// 	{ x: 1, y: 91.5, z: 55, name: 'FI', country: 'Finland' },
					// 	{ x: 1.5, y: 91.5, z: 70, name: 'FI', country: 'Finland' },
					// 	{ x: 2, y: 91.5, z: 60, name: 'FI', country: 'Finland' },
					// 	{ x: 2.5, y: 91.5, z: 8, name: 'FI', country: 'Finland' },
					// ],
				},
			],
		},
		baseChartOptions
	);
	return (
		<div>
			<HighchartsReact highcharts={Highcharts} options={bubbleChartOptions} />
		</div>
	);
};

export default BubbleChart;
