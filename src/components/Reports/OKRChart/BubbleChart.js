import React, { useState, useEffect } from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import HC_more from 'highcharts/highcharts-more';
import { getStatusAxis } from './OKRChart';
import { getOkrProgressDetails } from '../../../config/utils';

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
	const [secondLevelContributors, setSecondLevelContributors] = useState([]);
	const [showSecondLevelContributors, setShowSecondLevelContributors] = useState(false);
	const [detailsChartData, setDetailsChartData] = useState(data || []);

	const getSecondLevelContributors = (contributors) => {
		const axis = contributors
			? getStatusAxis(
					contributors.map((data) => {
						return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
					})
			  )
			: [];

		const detailsData = axis.map((axis, index) => {
			const contributor = contributors[index];
			console.log(contributor);
			return {
				axis,
				score: contributor.score,
				contributorsCount: contributor.secondLevelContributors ? contributor.secondLevelContributors.length : 0,
				objectiveDetails: contributor,
				contributorsName: `${contributor.firstName} ${contributor.lastName}`,
				imagePath: contributor.secondLevelContributors
					? contributor.secondLevelContributors.map((item) => item.imagePath)
					: [],
			};
		});
		console.log('detailsData', detailsData, data);
		setDetailsChartData([...detailsData, ...data]);
	};
	console.log('detailsData', data);
	useEffect(() => {
		if (showSecondLevelContributors === false) {
			getOKRDetails(contributorDetail);
		}
		getSecondLevelContributors(secondLevelContributors);
	}, [showSecondLevelContributors]);

	useEffect(() => {
		console.log('changes: ', detailsChartData);
	}, [detailsChartData]);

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
			categories: ['On Track', 'Lagging', 'At Risk'],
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
					color: 'rgba(96,169,23,0.05)',
					from: -1,
					to: 0.5,
				},
				{
					color: 'rgba(255,148,1,0.05)',
					from: 0.5,
					to: 1.5,
				},
				{
					color: 'rgba(255,0,0,0.05)',
					from: 1.5,
					to: 3,
				},
			],
		},
		credits: {
			enabled: false,
		},

		yAxis: {
			max: 110,
			min: 0,
			title: {
				enabled: false,
			},
			labels: {
				format: '{value}%',
			},
			tickInterval: 10,
			showLastLabel: false,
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
							['0%', '#60A917'],
							['32.5%', '#60A917'],
							['34%', '#FF9401'],
							['67%', '#FF9401'],
							['67%', '#FF0000'],
							['100%', '#FF0000'],
						],
					},
					from: 0,
					to: 1.5,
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
							const contributors = options.point.objectiveDetails.contributors.filter((item) => item.score > 0);
							console.log(contributors, '---');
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
							<p class="bubble-label-1">${this.point.y}%</p>
							<p class="bubble-label-2">${this.point.z} Contributors</p>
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
					data: [
						...data.map((bubble) => ({
							x: bubble.axis,
							y: bubble.score,
							z: bubble.contributorsCount,
							objectiveDetails: bubble.objectiveDetails,
							contributorsName: bubble.contributorsName,
							secondLevelContributors: bubble.objectiveDetails.secondLevelContributors,
						})),
					],
				},
			],
			plotOptions: {
				bubble: {
					minSize: '20%',
					maxSize: '60%',

					dataLabels: {
						color: 'white',
					},
					events: {
						click: (options) => {
							const { secondLevelContributors } = options.point;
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
							mouseOver: function (e) {
								e.preventDefault();
								console.log('=====in', e.target.secondLevelContributors, e.target.objectiveDetails);
								if (e.target.secondLevelContributors && e.target.objectiveDetails) {
									const secondLevel = e.target.secondLevelContributors.filter((item) => item.score > 0);
									const contributorData = [...secondLevel, e.target.objectiveDetails];
									getOKRDetails([...contributorData]);
									setShowSecondLevelContributors(true);
								}
							},
							mouseOut: (e) => {
								e.preventDefault();
								setShowSecondLevelContributors(false);
							},
						},
					},
					bubble: { borderWidth: 10 },
					dataLabels: {
						enabled: true,
						formatter: function () {
							let img = '';
							for (let i = 0; i <= 10; i++) {
								img = img + `<img src="https://www.highcharts.com/samples/graphics/sun.png"></img>`;
							}
							return `<div class="bubble-wrapper">
							<p class="bubble-label-1">${this.point.y}%</p>
							<p class="bubble-label-2">${this.point.contributorsName}</p>${img}<div/>`;
						},
					},
				},
			},
		},
		baseChartOptions
	);

	//  level 2 contributor
	const a = Object.assign(
		{
			series: [
				{
					data: [
						...detailsChartData.map((bubble) => ({
							x: bubble.axis,
							y: bubble.score,
							z: bubble.contributorsCount,
							objectiveDetails: bubble,
							contributorsName: bubble.contributorsName,
							secondLevelContributors: bubble.objectiveDetails.secondLevelContributors,
						})),
					],
				},
			],
			plotOptions: {
				bubble: {
					minSize: '20%',
					maxSize: '60%',

					dataLabels: {
						color: 'white',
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
							return `<div class="bubble-wrapper">
						<p class="bubble-label-1">${this.point.y}%</p>
						<p class="bubble-label-2">${this.point.contributorsName}</p>
						<div/>`;
						},
					},
				},
			},
		},
		baseChartOptions
	);
	console.log(showSecondLevelContributors);
	return (
		<div>
			<HighchartsReact
				highcharts={Highcharts}
				options={showSecondLevelContributors ? a : showDetails ? bubbleChartDetailsOptions : bubbleChartOptions}
			/>
		</div>
	);
};

export default BubbleChart;
