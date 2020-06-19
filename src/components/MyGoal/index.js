/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Typography, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails } from '@material-ui/core';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';
import '../../styles/feedback.scss';
import Feedback from '../Feedback';

export default function MyGoal(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	let { quarter, currentYear } = getQuarterStartEnd();
	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	/** call fetch notification at initial loading */
	useEffect(() => {
		fetchOkr();
	}, []);

	/** fetch Okr */
	const fetchOkr = () => {
		if (userDetail && userDetail.employeeId) {
			const data = `empId=${userDetail.employeeId}&quarter=${quarter}&year=${currentYear}`;
			props.getObjectiveList(data);
		}
	};

	return (
		<Fragment>
			<div className='top-heading-area'>
				<Typography variant='h2'>My Goal</Typography>
			</div>
			<div className='feedback-okr-listing'>
				{props.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length > 0 ? (
					props.listOkrResult.okrRequests.map((item) => (
						<ExpansionPanel expanded={expanded === 'panel' + item.okrId} onChange={handleChange('panel' + item.okrId)}>
							<ExpansionPanelSummary aria-controls="panel1d-content" id="panel1d-header">
								<Typography variant="h4">{item.okrObjective}</Typography>
								<div className="feedback-menu"><Feedback /></div>
							</ExpansionPanelSummary>
							<ExpansionPanelDetails>
								{item.okrDetailsList.map((kr) => (
									<div className='feedback-key-result'>
										<Typography>{kr.keyDesc}</Typography>
										<div className="feedback-menu"><Feedback /></div>
									</div>
								))}
							</ExpansionPanelDetails>
						</ExpansionPanel>
					))
				) : (
						<Typography>NO Okr Available</Typography>
					)}
			</div>
		</Fragment>
	);
}
