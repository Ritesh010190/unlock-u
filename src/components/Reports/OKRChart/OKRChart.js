import React, { useState } from 'react';
import { ButtonGroup, Button, Typography, Avatar, LinearProgress } from '@material-ui/core';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import AvatarGroup from '@material-ui/lab/AvatarGroup';
import BubbleChart from './BubbleChart';
import { getOkrProgressDetails } from '../../../config/utils';
import { objectivesMockData, keyResultsMockData } from './mockData';
import './styles.scss';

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
			value = (1 / (repeated[status] + 1)) * counted[status] - 0.5;
			counted[status] = repeated[status] - 1;
		}
		if (status === statusName.lagging) {
			value = 1 + (1 / (repeated[status] + 1)) * counted[status] - 0.5;
			counted[status] = repeated[status] - 1;
		}
		if (status === statusName.atRisk) {
			value = 2 + (1 / (repeated[status] + 1)) * counted[status] - 0.5;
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
	const [details, setDetails] = useState([]);
	const [contributors, setContributors] = useState([]);
	const [dueCycle, setDueCycle] = useState(objectivesMockData[0].dueCycle);
	const [bubblePersentage, setBubblePersentage] = useState(0);

	const objectivesData = getStatusAxis(
		objectivesMockData.map((data) => {
			return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
		})
	).map((axis, index) => ({
		axis,
		score: objectivesMockData[index].score,
		contributorsCount: objectivesMockData[index].contributors.length,
		objectiveDetails: objectivesMockData[index],
	}));

	const keyResultsData = getStatusAxis(
		keyResultsMockData.map((data) => {
			return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
		})
	).map((axis, index) => ({
		axis,
		score: keyResultsMockData[index].score,
		contributorsCount: keyResultsMockData[index].contributors.length,
		objectiveDetails: objectivesMockData[index],
	}));

	const getOKRDetails = (OKRcontributors) => {
		const axis = getStatusAxis(
			OKRcontributors.map((data) => {
				return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
			})
		);
		const detailsData = axis.map((axis, index) => ({
			axis,
			score: OKRcontributors[index].score,
			contributorsCount: OKRcontributors[index].secondLevelContributors.length,
			objectiveDetails: OKRcontributors[index],
		}));

		setDetails(detailsData);
	};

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
								setBubblePersentage(0);
								setShowDetails(false);
							}}
						>
							Objectives
						</Button>
						<Button
							className={selectedButton === 1 ? 'contained-button okr-graph-button' : 'okr-graph-button'}
							onClick={() => {
								setSelectedButton(1);
								setBubblePersentage(0);
								setShowDetails(false);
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
							{contributors &&
								contributors.map((contributor) => (
									<Avatar alt='' src={contributor.imagePath}>
										{contributor.imagePath ? '' : getUserInitials(contributor.lastName, contributor.firstName)}
									</Avatar>
								))}
						</AvatarGroup>
						<div className='graph-date-info'>
							<Typography variant='subtitle1'>{getCurrentDate()}</Typography>
							<Typography variant='subtitle2' className='light-subtitle'>
								{`Cycle: ${dueCycle}`}
							</Typography>
						</div>
						<div>
							<Typography variant='subtitle1' className='graph-persentage'>
								{`${bubblePersentage}%`}
							</Typography>
							<LinearProgress
								id='graph-progress'
								className={`${getColor(linerColor)} graph-progress`}
								variant='determinate'
								value={bubblePersentage}
							/>
							<Typography variant='subtitle2' className='light-subtitle graph-update'>
								{`Updated on ${getCurrentDate()}`}
							</Typography>
						</div>
					</div>
					<BubbleChart
						data={showDetails ? details : selectedButton === 0 ? objectivesData : keyResultsData}
						setBubblePersentage={setBubblePersentage}
						setCurrentObjectIndex={setCurrentObjectIndex}
						setLinerColor={setLinerColor}
						showDetails={showDetails}
						setShowDetails={setShowDetails}
						getOKRDetails={getOKRDetails}
					/>
				</div>
			</div>
		</div>
	);
};

export default OKRGraph;
