/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment } from 'react';
import { ButtonGroup, Button, Typography, Box } from '@material-ui/core';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import BubbleChart from './BubbleChart';
import { getOkrProgressDetails } from '../../../config/utils';
import './styles.scss';
import ChartHeader from './ChartHeader';

export const getStatusAxis = (statusData) => {
	const statusName = { lagging: 'lagging', atRisk: 'atRisk', onTrack: 'onTrack', notStarted: 'notStarted' };
	const repeated = { lagging: 0, atRisk: 0, onTrack: 0, notStarted: 0 };

	statusData.forEach((x) => {
		repeated[x] = repeated[x] + 1;
	});

	const counted = Object.assign({}, repeated);

	return statusData.map((status) => {
		let value = 0;
		if (repeated[status] > 0) {
			if (status === statusName.onTrack) {
				value = (1 / (repeated[status] + 1)) * counted[status] - 0.5;
				counted[status] = counted[status] - 1;
			}
			if (status === statusName.lagging) {
				value = 1 + (1 / (repeated[status] + 1)) * counted[status] - 0.5;
				counted[status] = counted[status] - 1;
			}
			if (status === statusName.atRisk) {
				value = 2 + (1 / (repeated[status] + 1)) * counted[status] - 0.5;
				counted[status] = counted[status] - 1;
			}
			if (status === statusName.notStarted) {
				value = (3 / (repeated[status] + 1)) * counted[status] - 0.5;
				counted[status] = counted[status] - 1;
			}
		}
		return value;
	});
};

const OKRGraph = (props) => {
	const { getLeastRiskOkrReport, getLeastRiskKrReport, getUserDetails } = props;
	const [selectedButton, setSelectedButton] = useState(0);
	const [showDetails, setShowDetails] = useState(false);
	const [details, setDetails] = useState([]);
	const [hoverDetail, setHoverDetail] = useState({});
	const [contributorDetail, setContributorDetail] = useState([]);
	const [responseDetail, setResponseDetail] = useState([]);

	useEffect(() => {
		getReportDetail('okr');
	}, []);

	const getReportDetail = async (type) => {
		const data = getUserDetails('bubble');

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

	/* api response data */
	const setResponseData = (data) => {
		if (data && data.length > 0) {
			console.log(data);
			const filterScore = data.filter((i) => i.score && i.score > 0);
			setResponseDetail(filterScore);
			getDetailOnMouseHover({ objectiveDetails: filterScore[0] });
		}
	};

	/* set details on hovering on bubble */
	const getDetailOnMouseHover = (detail) => {
		setHoverDetail(detail.objectiveDetails);
	};

	const storeDataBeforeHover = (contributor) => {
		setContributorDetail(contributor);
	};

	/* chart data */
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

	/* detail */
	const getOKRDetails = (OKRContributors, isContributor) => {
		const axis = getStatusAxis(
			OKRContributors.map((data) => {
				return getOkrProgressDetails({ dueDate: new Date(), value: data.score }).okrProgress;
			})
		);

		const detailsData = axis.map((axis, index) => {
			const contributor = OKRContributors[index];
			return {
				axis,
				isContributor: isContributor,
				score: contributor.score,
				contributorsCount: contributor.secondLevelContributors ? contributor.secondLevelContributors.length : 0,
				objectiveDetails: contributor,
				contributorsName: `${contributor.firstName} ${contributor.lastName}`,
			};
		});

		setDetails(detailsData);
	};

	return (
		<Fragment>
			<Box className='okr-report-header'>
				{showDetails && (
					<div className='back-btn'>
						<ArrowBackIcon
							onClick={() => setShowDetails(false)}
							color='disabled'
							style={{ fontSize: 16 }}
							className='arrow-back'
						/>
						<Typography onClick={() => setShowDetails(false)} variant='body2'>
							Back
						</Typography>
					</div>
				)}
				<Typography>{selectedButton === 0 ? 'Objectives' : 'Key Result'}</Typography>
				<ButtonGroup size='large' color='primary' aria-label='button group' className='okr-filter-group'>
					<Button className={selectedButton === 0 ? 'contained-button' : ''} onClick={() => getReportDetail('okr')}>
						Objectives
					</Button>
					<Button className={selectedButton === 1 ? 'contained-button' : ''} onClick={() => getReportDetail('kr')}>
						Key Results
					</Button>
				</ButtonGroup>
			</Box>

			<ChartHeader
				selectedButton={selectedButton}
				setShowDetails={setShowDetails}
				showDetails={showDetails}
				objectiveDetails={hoverDetail}
			/>
			<Box className='graph-chart graph-okr-chart'>
				<BubbleChart
					data={showDetails ? details : chartData}
					showDetails={showDetails}
					setShowDetails={setShowDetails}
					getOKRDetails={getOKRDetails}
					getDetailOnMouseHover={getDetailOnMouseHover}
					storeDataBeforeHover={storeDataBeforeHover}
					contributorDetail={contributorDetail}
				/>
				<div className='okr-label-bg'></div>
			</Box>
		</Fragment>
	);
};

export default OKRGraph;
