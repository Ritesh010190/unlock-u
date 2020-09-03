/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { ButtonGroup, Button, Typography } from '@material-ui/core';
import BubbleChart from './BubbleChart';
import { getOkrProgressDetails } from '../../../config/utils';
import { objectivesMockData, keyResultsMockData } from './mockData';
import './styles.scss';
import ChartHeader from './ChartHeader';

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

const OKRGraph = (props) => {
	const { getLeastRiskOkrReport, getLeastRiskKrReport, getUserDetails } = props;
	const [selectedButton, setSelectedButton] = useState(0);
	const [linerColor, setLinerColor] = useState('');
	const [currentObjectIndex, setCurrentObjectIndex] = useState(0);
	const [showDetails, setShowDetails] = useState(false);
	const [details, setDetails] = useState([]);
	const [contributors, setContributors] = useState([]);
	const [dueCycle, setDueCycle] = useState(objectivesMockData[0].dueCycle);
	const [bubblePersentage, setBubblePersentage] = useState(0);
	const [hoverDetail, setHoverDetail] = useState();
	const [responseDetail, setResponseDetail] = useState([]);
	useEffect(() => {
		getReportDetail('okr');
	}, []);

	const getReportDetail = async (type) => {
		const data = getUserDetails('bubble');

		setBubblePersentage(0);
		setShowDetails(false);
		if (type === 'okr') {
			setSelectedButton(0);
			const response = await getLeastRiskOkrReport(data);
			if (response.data && response.data.entity) {
				setResponseData(response.data.entity);
			}
		} else if (type === 'kr') {
			setSelectedButton(1);
			const response = await getLeastRiskKrReport(data);
			if (response.data && response.data.entity) {
				setResponseData(response.data.entity);
			}
			console.log(response);
		}
	};

	/** api response data */
	const setResponseData = (data) => {
		if (data && data.length > 0) {
			setResponseDetail(data);
			getDetailOnMouseHover({ objectiveDetails: data[0] });
		}
	};

	/** set details on hovering on bubble */
	const getDetailOnMouseHover = (detail) => {
		setHoverDetail(detail);
	};

	/** chart data */
	const chartData = getStatusAxis(
		responseDetail.map((data) => {
			return getOkrProgressDetails({ dueDate: data.endDate, value: data.score }).okrProgress;
		})
	).map((axis, index) => ({
		axis,
		score: responseDetail[index].score,
		contributorsCount: responseDetail[index].contributors.length,
		objectiveDetails: responseDetail[index],
	}));

	/** detail */
	const getOKRDetails = (OKRContributors) => {
		const axis = getStatusAxis(
			OKRContributors.map((data) => {
				return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
			})
		);
		const detailsData = axis.map((axis, index) => ({
			axis,
			score: OKRContributors[index].score,
			contributorsCount: OKRContributors[index].secondLevelContributors.length,
			objectiveDetails: OKRContributors[index],
		}));

		setDetails(detailsData);
	};

	return (
		<div className='okr-graph-wrapper'>
			<div className='okr-graph-background' />
			<div className='okr-graph-content'>
				<div className='okr-graph-header'>
					<Typography variant='subtitle2'>{selectedButton === 0 ? 'Objectives' : 'Key Result'}</Typography>
					<ButtonGroup size='large' color='primary' aria-label='large outlined primary button group'>
						<Button
							className={selectedButton === 0 ? 'contained-button okr-graph-button' : 'okr-graph-button'}
							onClick={() => getReportDetail('okr')}
						>
							Objectives
						</Button>
						<Button
							className={selectedButton === 1 ? 'contained-button okr-graph-button' : 'okr-graph-button'}
							onClick={() => getReportDetail('kr')}
						>
							Key Results
						</Button>
					</ButtonGroup>
				</div>
				<div className='graph-wrapper'>
					<ChartHeader
						selectedButton={selectedButton}
						setShowDetails={setShowDetails}
						showDetails={showDetails}
						hoverDetail={hoverDetail}
					/>
					<BubbleChart
						data={showDetails ? details : chartData}
						setBubblePersentage={setBubblePersentage}
						setCurrentObjectIndex={setCurrentObjectIndex}
						setLinerColor={setLinerColor}
						showDetails={showDetails}
						setShowDetails={setShowDetails}
						getOKRDetails={getOKRDetails}
						getDetailOnMouseHover={getDetailOnMouseHover}
					/>
				</div>
			</div>
		</div>
	);
};

export default OKRGraph;
