import React, { useState, useEffect } from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import HC_more from 'highcharts/highcharts-more';
import { getUserName, getFullName } from '../../../config/utils';

HC_more(Highcharts);

const BubbleChart = ({
	data,
	showDetails,
	setShowDetails,
	getOKRDetails,
	getDetailOnMouseHover,
	storeDataBeforeHover,
	contributorDetail,
}) => {
	const [showSecondLevelContributors, setShowSecondLevelContributors] = useState(false);

	useEffect(() => {
		if (showSecondLevelContributors === false) {
			getOKRDetails(contributorDetail);
		}
	}, [showSecondLevelContributors]);

	const baseChartOptions = {
		chart: {
			type: 'bubble',
			plotBorderWidth: 1,
			zoomType: 'xy',
			height: 420,
			crisp: false,
		},

		legend: {
			enabled: false,
		},

		title: {
			text: '',
		},

		xAxis: {
			categories: ['At Risk', 'Lagging', 'On Track'],
			tickmarkPlacement: 'between',
			min: 0,
			max: 2,
			gridLineWidth: 1,
			title: {
				enabled: false,
			},
			lineColor: 'lightgray',
			plotBands: [
				{
					color: 'rgba(255,0,0,0.05)',
					from: -1,
					to: 0.5,
				},
				{
					color: 'rgba(255,148,1,0.05)',
					from: 0.5,
					to: 1.5,
				},
				{
					color: 'rgba(96,169,23,0.05)',
					from: 1.5,
					to: 3,
				},
			],
		},
		credits: {
			enabled: false,
		},

		yAxis: {
			startOnTick: false,
			endOnTick: false,
			max: 150,
			min: -20,
			title: {
				enabled: false,
			},
			labels: {
				format: '{value}%',
			},
			tickInterval: 10,
			showLastLabel: false,
			showFirsLabel: false,
			plotBands: [
				{
					color: {
						linearGradient: {
							x1: '0%',
							y1: '0%',
							x2: '100%',
							y2: '0%',
						},
						stops: [
							['0%', '#FF0000'],
							['33.3%', '#FF0000'],
							['33.3%', '#FF9401'],
							['66.6%', '#FF9401'],
							['66.6%', '#60A917'],
							['100%', '#60A917'],
						],
					},
					from: -20,
					to: -16,
				},
			],
		},

		tooltip: {
			enabled: false,
		},
	};

	// level 1
	const bubbleChartOptions = Object.assign(
		{
			series: [
				{
					data: data.reduce(
						(acc, bubble) => [
							...acc,
							{
								x: bubble.axis,
								y: bubble.score,
								z: bubble.contributorsCount,
								objectiveDetails: bubble.objectiveDetails,
							},
						],
						[
							// sets maximum bubble size
							{
								x: -999,
								y: -999,
								z: 8,
								objectiveDetails: { secondLevelContributors: [], contributors: [] },
							},
							// sets minimum bubble size
							{
								x: -999,
								y: -999,
								z: 1,
								objectiveDetails: { contributors: [], secondLevelContributors: [] },
							},
						]
					),
				},
			],
			plotOptions: {
				bubble: {
					minSize: '22%',
					maxSize: '58%',
					dataLabels: {
						color: '#39a3fa',
					},
					events: {
						click: (options) => {
							const contributorsCount = options.point.z;
							const contributors = options.point.objectiveDetails.contributors.filter((item) => item.score > 0);
							if (contributorsCount > 0 && contributors.length > 0) {
								setShowDetails(true);

								storeDataBeforeHover(contributors);
								getOKRDetails(contributors);
							}
						},
					},
					color: '#39a3fa',
					marker: {
						fillOpacity: 0.5,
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
						enabled: true,
						useHTML: true,
						align: 'center',
						varticalAlign: 'middle',
						style: {
							borderColor: 'white',
							textOutline: 0,
						},
						formatter: function () {
							return `<div class="bubble-wrapper">
							<p class="bubble-label-1">${this.point.y ? this.point.y : 0}%</p>
							<p class="bubble-label-2">${this.point.z ? this.point.z : 0} Contributors</p>
							<div/>`;
						},
					},
				},
			},
		},
		baseChartOptions
	);

	// level 2
	const bubbleChartDetailsOptions = Object.assign(
		{
			series: [
				{
					data: data.reduce(
						(acc, bubble) => [
							...acc,
							{
								x: bubble.axis,
								y: bubble.score,
								z: bubble.contributorsCount,
								objectiveDetails: bubble.objectiveDetails,
								contributorsName: bubble.contributorsName,
								secondLevelContributors: bubble.objectiveDetails.secondLevelContributors,
							},
						],
						[
							// sets maximum bubble size
							{
								x: -999,
								y: -999,
								z: 8,
								objectiveDetails: { secondLevelContributors: [], contributors: [] },
								contributorsName: [],
								secondLevelContributors: [],
							},
							// sets minimum bubble size
							{
								x: -999,
								y: -999,
								z: 1,
								objectiveDetails: { secondLevelContributors: [], contributors: [] },
								contributorsName: '',
								secondLevelContributors: [],
							},
						]
					),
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
							const { secondLevelContributors, objectiveDetails, isContributor } = options.point;
							if (isContributor) {
								// setShowSecondLevelContributors(false);
							}
							if (secondLevelContributors && secondLevelContributors.length > 0 && objectiveDetails) {
								const secondLevel = secondLevelContributors.filter((item) => item.score > 0);
								const contributorData = [...secondLevel, objectiveDetails];

								getOKRDetails([...contributorData], true);
							}
							setShowSecondLevelContributors((prev) => !prev);
						},
						mouseOut: () => {
							setShowSecondLevelContributors(false);
						},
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
						formatter: function () {
							const secContributor = this.point.secondLevelContributors;
							let img = '';
							if (secContributor && secContributor.length > 0) {
								for (let i = 0; i <= secContributor.length; i++) {
									if (secContributor[i]) {
										if (secContributor[i].imagePath) {
											img =
												img +
												`<li><div class='avatar-chart'><img src=${
													secContributor[i].imagePath
												}/></div><div>${getFullName(secContributor[i])}</div></li>`;
										} else {
											img =
												img +
												`<li><div class='avatar-chart'>${getUserName(secContributor[i])}</div><div>${getFullName(
													secContributor[i]
												)}</div></li>`;
										}
									}
								}
							}
							return `<div class="bubble-wrapper">
							<p class="bubble-label-1">${this.point.y}%</p>
							<p class="bubble-label-2">${this.point.contributorsName}</p>
							<div class="contributor-details" id="custom-scroll"><div class="contributor-child"><ul>${img}</ul></div></div></div>`;
						},
					},
				},
			},
		},
		baseChartOptions
	);

	return (
		<div>
			<HighchartsReact
				highcharts={Highcharts}
				options={
					showSecondLevelContributors && showDetails
						? bubbleChartDetailsOptions
						: showDetails
						? bubbleChartDetailsOptions
						: bubbleChartOptions
				}
			/>
		</div>
	);
};

export default BubbleChart;
