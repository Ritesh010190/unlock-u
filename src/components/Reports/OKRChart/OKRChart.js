import React, { useState } from 'react';
import { ButtonGroup, Button, Typography, Avatar, LinearProgress } from '@material-ui/core';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import AvatarGroup from '@material-ui/lab/AvatarGroup';
import BubbleChart from './BubbleChart';
import { getOkrProgressDetails } from '../../../config/utils';
import { objectivesMockData, keyResultsMockData } from './mockData';
import './styles.scss';

const objectivesIncrease = 10;
const keyResultsIncrease = 1;

const getColor = (colorCode) => {
	let color = 'gray';

	if (colorCode === '#ffc200') {
		color = 'yellow';
	} else if (colorCode === '#ff2200') {
		color = 'red';
	} else if (colorCode === '#008000') {
		color = 'green';
	}

	return color;
};

const getUserInitials = (firstName, lastName) => `${lastName.charAt(0)}${firstName.charAt(0)}`;

const getStatusAxis = (statusData) => {
	const statusName = { lagging: 'lagging', atRisk: 'atRisk', onTrack: 'onTrack' };
	const repeated = { lagging: 0, atRisk: 0, onTrack: 0 };

	statusData.forEach((x) => {
		repeated[x] = repeated[x] + 1;
	});

	const counted = Object.assign({}, repeated);

	return statusData.map((status) => {
		let value = 0;
		if (status === statusName.onTrack) {
			value = (33 / (repeated[status] + 1)) * counted[status];
			counted[status] = repeated[status] - 1;
		}
		if (status === statusName.lagging) {
			value = 33 + (33 / (repeated[status] + 1)) * counted[status];
			counted[status] = repeated[status] - 1;
		}
		if (status === statusName.atRisk) {
			value = 66 + (33 / (repeated[status] + 1)) * counted[status];
			counted[status] = repeated[status] - 1;
		}
		return value;
	});
};

const getCurrentDate = () => {
	const date = new Date();
	const month = date.toLocaleString('default', { month: 'long' });
	const day = date.getDay();
	return `${month} ${day}`;
};

const OKRGraph = () => {
	const [selectedButton, setSelectedButton] = useState(0);
	const [linerColor, setLinerColor] = useState('');
	const [currentObjectIndex, setCurrentObjectIndex] = useState(0);
	const [showDetails, setShowDetails] = useState(false);
	const [details, setDetails] = useState({});
	const [data, setData] = useState({
		contributors: [],
		dueCycle: objectivesMockData[0].dueCycle,
		bubblePersentage: 0,
	});

	const objectivesSeries = [
		{
			data: getStatusAxis(
				objectivesMockData.map((data) => {
					return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
				})
			).map((axis, index) => [
				axis,
				objectivesMockData[index].score,
				objectivesMockData[index].contributors.length + objectivesIncrease,
			]),
		},
	];

	const keyResultsSeries = [
		{
			data: getStatusAxis(
				keyResultsMockData.map((data) => {
					return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
				})
			).map((axis, index) => [
				axis,
				keyResultsMockData[index].score,
				keyResultsMockData[index].contributors.length + keyResultsIncrease,
			]),
		},
	];

	const baseOptions = {
		xaxis: {
			axisBorder: {
				height: '3px',
			},
			tickAmount: 3,
			tickPlacement: 'between',
			type: 'category',
			max: 100,
			min: 0,
			labels: {
				formatter: (value, timestamp, index) => {
					return index === 0 ? 'On Track' : index === 1 ? 'Lagging' : index === 2 ? 'At Risk' : '';
				},
			},
		},
		yaxis: {
			max: 100,
			min: 0,
			labels: {
				formatter: (value) => `${value}%`,
			},
		},
		hover: {
			size: 10,
		},
		markers: {
			strokeColors: '#39a3fa',
			strokeWidth: 2,
		},
	};

	const objectivesOptions = Object.assign(
		{
			chart: {
				type: 'bubble',
				events: {
					dataPointMouseEnter: (event, chartContext, config) => {
						const bubbleIndex = config.dataPointIndex;
						const bubbleData = config.w.config.series[0].data[bubbleIndex][1];

						setData({
							bubblePersentage: bubbleData,
							dueCycle: objectivesMockData[bubbleIndex].dueCycle,
							contributors: objectivesMockData[bubbleIndex].contributors,
						});
						setCurrentObjectIndex(bubbleIndex);
						setLinerColor(getOkrProgressDetails({ dueDate: new Date(), value: bubbleData }).color);
					},
					click: (event, chartContext, config) => {
						setShowDetails(true);
					},
				},
			},
			dataLabels: {
				style: {
					fontSize: '14px',
					fontFamily: 'Helvetica, Arial, sans-serif',
					fontWeight: 'lighter',
					colors: ['#39a3fa'],
				},
				formatter: (val, opt) => {
					const { twoDSeries, threeDSeries } = opt.ctx.data;
					const donePersentage = twoDSeries[opt.dataPointIndex];
					const contributorsCount = threeDSeries[opt.dataPointIndex];

					return [[`${donePersentage}%`], [`${contributorsCount - objectivesIncrease} Contributors`]];
				},
			},
			title: {
				text: 'Objectives',
			},
		},
		baseOptions
	);

	const keyResultsOptions = Object.assign(
		{
			chart: {
				type: 'bubble',
				events: {
					dataPointMouseEnter: (event, chartContext, config) => {
						const bubbleIndex = config.dataPointIndex;
						const bubbleData = config.w.config.series[0].data[bubbleIndex][1];
						setData({
							bubblePersentage: bubbleData,
							dueCycle: keyResultsMockData[bubbleIndex].dueCycle,
							contributors: keyResultsMockData[bubbleIndex].contributors,
						});
						setCurrentObjectIndex(bubbleIndex);
					},
					click: (event, chartContext, config) => {
						setShowDetails({
							showDetails: true,
						});
					},
				},
			},
			dataLabels: {
				style: {
					fontSize: '14px',
					fontFamily: 'Helvetica, Arial, sans-serif',
					fontWeight: 'lighter',
					colors: ['#39a3fa'],
				},
				formatter: (val, opt) => {
					const { twoDSeries, threeDSeries } = opt.ctx.data;
					const donePersentage = twoDSeries[opt.dataPointIndex];
					const contributorsCount = threeDSeries[opt.dataPointIndex];

					return [[`${donePersentage}%`], [`${contributorsCount - keyResultsIncrease} Contributors`]];
				},
			},
			title: {
				text: 'Key Results',
			},
		},
		baseOptions
	);
	return (
		<div className='okr-graph-wrapper'>
			<div className='okr-graph-background' />
			<div className='okr-graph-content'>
				<div className='okr-graph-header'>
					{selectedButton === 0 ? (
						<Typography variant='subtitle2'>Objectives</Typography>
					) : (
						<Typography variant='subtitle2'>Key Result</Typography>
					)}
					<ButtonGroup size='large' color='primary' aria-label='large outlined primary button group'>
						<Button
							className={selectedButton === 0 ? 'contained-button okr-graph-button' : 'okr-graph-button'}
							onClick={() => {
								setSelectedButton(0);
								setData({ bubblePersentage: 0, dueCycle: data.dueCycle });
							}}
						>
							Objectives
						</Button>
						<Button
							className={selectedButton === 1 ? 'contained-button okr-graph-button' : 'okr-graph-button'}
							onClick={() => {
								setSelectedButton(1);
								setData({ bubblePersentage: 0, dueCycle: data.dueCycle });
							}}
						>
							Key Results
						</Button>
					</ButtonGroup>
				</div>
				<div className='graph-wrapper'>
					<div className='graph-header'>
						{showDetails && (
							<>
								<ArrowBackIcon
									onClick={() => setShowDetails(false)}
									color='disabled'
									style={{ fontSize: 16 }}
									className='arrow-back'
								/>
								<Typography onClick={() => setShowDetails(false)} variant='subtitle1' className='back-subtitle'>
									Back
								</Typography>
							</>
						)}
						<Typography variant='subtitle2' className='graph-description'>
							Pellentesque scelerisque donec laoreet purus dapibus. Dolor habitant enim lectus sollicitudin morbi nunc,
							tempus senectus . Amet, sagittis pharetra fames nisi, penatibus arcu sit. Lacinia consectetur hac.
						</Typography>
						<AvatarGroup className='avatar-group' max={5}>
							{data.contributors &&
								data.contributors.map((contributor) => (
									<Avatar alt='' src={contributor.imagePath}>
										{contributor.imagePath ? '' : getUserInitials(contributor.lastName, contributor.firstName)}
									</Avatar>
								))}
						</AvatarGroup>
						<div className='graph-date-info'>
							<Typography variant='subtitle1'>{getCurrentDate()}</Typography>
							<Typography variant='subtitle2' className='light-subtitle'>
								{`Cycle: ${data.dueCycle}`}
							</Typography>
						</div>
						<div>
							<Typography variant='subtitle1' className='graph-persentage'>
								{`${data.bubblePersentage || 0}%`}
							</Typography>
							<LinearProgress
								id='graph-progress'
								className={`${getColor(linerColor)} graph-progress`}
								variant='determinate'
								value={data.bubblePersentage}
							/>
							<Typography variant='subtitle2' className='light-subtitle graph-update'>
								{`Updated on ${getCurrentDate()}`}
							</Typography>
						</div>
					</div>
					<BubbleChart />
				</div>
			</div>
		</div>
	);
};

export default OKRGraph;
