import React from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import HC_more from 'highcharts/highcharts-more';
import { getOkrProgressDetails } from '../../../config/utils';

HC_more(Highcharts);

const BubbleChart = ({
	data,
	setBubblePersentage,
	setCurrentObjectIndex,
	setLinerColor,
	showDetails,
	setShowDetails,
	getOKRDetails,
	getDetailOnMouseHover,
}) => {
	const baseChartOptions = {
		chart: {
			type: 'bubble',
			plotBorderWidth: 1,
			zoomType: 'xy',
			height: 420,
		},

		legend: {
			enabled: false,
		},

		title: {
			text: '',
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
			lineColor: 'lightgray',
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
			pointFormat: `<tr><th>Contributors:</th><td>{point.z}</td></tr><tr><th>Progress:</th><td>{point.y}%</td></tr>`,
			footerFormat: '</table>',
			followPointer: true,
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
							objectiveDetails: bubble.objectiveDetails,
						})),
					],
				},
			],
			plotOptions: {
				bubble: {
					minSize: '30%',
					maxSize: '60%',
					dataLabels: {
						color: '#39a3fa',
					},
					events: {
						click: (options) => {
							const contributorsCount = options.point.z;
							const score = options.point.y;
							const contributors = options.point.objectiveDetails.contributors;

							setBubblePersentage(score);
							setLinerColor(getOkrProgressDetails({ dueDate: new Date(), value: score }).color);
							setShowDetails(true);
							getOKRDetails(contributors);
						},
					},
					color: '#39a3fa',
					marker: {
						fillOpacity: 1,
						fillColor: 'white',
						lineWidth: 2,
						states: {
							hover: {
								enabled: true,
								lineWidth: 10,
								lineColor: '#BBDEFA',
							},
						},
					},
				},

				series: {
					point: {
						events: {
							mouseOver: function () {
								getDetailOnMouseHover(this);
							},
						},
					},
					bubble: { borderWidth: 10 },
					dataLabels: {
						style: {
							borderColor: 'white',
							textOutline: 0,
						},
						enabled: true,
						format: `<div class="bubble-wrapper">
							<p class="bubble-label-1">{point.y}%</p>
							<p class="bubble-label-2">{point.z} Contributors</p>
							<div/>`,
						useHTML: true,
					},
				},
			},
		},
		baseChartOptions
	);

	const bubbleChartDetailsOptions = Object.assign(
		{
			series: [
				{
					data: [
						...data.map((bubble) => ({
							x: bubble.axis,
							y: bubble.score,
							z: bubble.contributorsCount,
							objectiveDetails: bubble.secondLevelContributors,
						})),
					],
				},
			],
			plotOptions: {
				bubble: {
					minSize: '30%',
					maxSize: '60%',
					dataLabels: {
						color: 'white',
					},
					events: {
						click: (options) => {
							console.log('Click!');
						},
						mouseOver: (options) => {},
					},
					color: 'white',
					marker: {
						fillColor: '#39a3fa',
						lineWidth: 2,
					},
				},
				series: {
					bubble: { borderWidth: 10 },
					dataLabels: {
						enabled: true,
						format: `<div class="bubble-wrapper">
							<p class="bubble-label-1">{point.y}%<p/>
							<p class="bubble-label-2">{point.z} Contributors<p/>
							<div/>`,
					},
				},
			},
		},
		baseChartOptions
	);

	return (
		<div>
			<HighchartsReact highcharts={Highcharts} options={showDetails ? bubbleChartDetailsOptions : bubbleChartOptions} />
		</div>
	);
};

export default BubbleChart;
