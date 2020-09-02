import React from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import HC_more from 'highcharts/highcharts-more';
import { getOkrProgressDetails } from '../../../config/utils';

HC_more(Highcharts);

const BubbleChart = ({ data, setData, setCurrentObjectIndex, setLinerColor }) => {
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

				minSize: '30%',
				maxSize: '60%',
				dataLabels: {
					color: '#39a3fa',
				},
				events: {
					click: (options) => {
						console.log('Click?');
					},
					mouseOver: (options, c) => {
						console.log(options);
						// setData({
						// 	bubblePersentage: 80,
						// 	dueCycle: 'sdgg',
						// 	contributors: [{}, {}],
						// });
						// setCurrentObjectIndex(0);
						// setLinerColor(getOkrProgressDetails({ dueDate: new Date(), value: 20 }).color);
					},
				},
				color: '#39a3fa',
				marker: {
					fillColor: 'white',
					lineWidth: 2,
				},
			},
			series: {
				bubble: { borderWidth: 10 },
				dataLabels: {
					style: {
						// 'text-anchor': 'middle',
					},
					enabled: true,
					format: '{point.name}',
				},
			},
		},
	};

	const bubbleChartOptions = Object.assign(
		{
			series: [
				{
					data: [
						...data.map((bubble) => ({
							x: bubble.axis,
							y: bubble.score,
							z: bubble.contributorsCount,
							name: `${bubble.score}% <br/> Contributors ${bubble.contributorsCount}`,
						})),
					],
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
