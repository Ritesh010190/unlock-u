import React from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import HC_more from 'highcharts/highcharts-more';

HC_more(Highcharts);

const BubbleChart = ({ data, showDetails, setShowDetails, getOKRDetails, getDetailOnMouseHover }) => {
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
			enabled: false,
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
					minSize: '20%',
					maxSize: '60%',
					dataLabels: {
						color: '#39a3fa',
					},
					events: {
						click: (options) => {
							const contributorsCount = options.point.z;
							const score = options.point.y;
							const contributors = options.point.objectiveDetails.contributors;

							if (contributorsCount > 0) {
								setShowDetails(true);
								getOKRDetails(contributors);
							}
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
							objectiveDetails: bubble,
							contributorsName: bubble.contributorsName,
						})),
					],
				},
			],
			plotOptions: {
				bubble: {
					minSize: '10%',
					maxSize: '60%',

					dataLabels: {
						color: 'white',
					},
					events: {
						click: (options) => {
							// const contributorsCount = options.point.z;
							// const score = options.point.y;
							// const contributors = options.point.objectiveDetails.contributors;

							// if (contributorsCount > 0) {
							// 	setShowDetails(true);
							// 	getOKRDetails(contributors);
							// }
						},
					},
					color: 'white',
					marker: {
						fillColor: '#39a3fa',
						lineWidth: 2,
					},
				},
				series: {
					point: {
						events: {
							mouseOver: function () {
								// getDetailOnMouseHover(this);
							},
						},
					},
					bubble: { borderWidth: 10 },
					dataLabels: {
						enabled: true,
						format: `<div class="bubble-wrapper">
							<p class="bubble-label-1">{point.y}%<p/>
							<p class="bubble-label-2">{point.contributorsName}<p/>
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
