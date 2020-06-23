/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, Link } from '@material-ui/core';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import '../../styles/feedback.scss';
import Feedback from '../Feedback';

export default function MyGoal(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	let { quarter, currentYear } = getQuarterStartEnd();
	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	/** call fetch notification at initial loading */
	useEffect(() => {
		fetchOkr();
		console.log(props.history.location);
		return () => {
			props.resetOkr();
		};
	}, [props.history.location]);

	/** fetch Okr */
	const fetchOkr = () => {
		// !currentUser &&
		if (userDetail && userDetail.employeeId) {
			const data = `empId=${userDetail.employeeId}&quarter=${quarter}&year=${currentYear}`;
			props.getObjectiveList(data);
		}
		// } else if (currentUser && currentUser.employeeId) {
		// 	const data = `empId=${currentUser.employeeId}&quarter=${quarter}&year=${currentYear}`;
		// 	props.getObjectiveList(data);
		// }
	};

	const goBack = () => {
		removeLocalStorageItem('currentUser');
		props.history.push('/my-goal');
	};

	return (
		<Fragment>
			<div className='top-heading-area'>
				<Typography variant='h2'>
					My Goal
					{/**	
					<Fragment>
						{currentUser ? ` - Viewing ${currentUser.firstName} ${currentUser.lastName}'s OKR ` : ''}
						{currentUser && <Link onClick={goBack}>Go Back</Link>}
					</Fragment>
				 */}
				</Typography>
			</div>
			<div className='feedback-okr-listing'>
				{props.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length > 0 ? (
					props.listOkrResult.okrRequests.map((item) => (
						<ExpansionPanel
							key={`okr-${item.okrId}`}
							expanded={expanded === 'panel' + item.okrId}
							onChange={handleChange('panel' + item.okrId)}
						>
							<ExpansionPanelSummary aria-controls='panel1d-content' id='panel1d-header'>
								<Typography variant='h4'>{item.okrObjective}</Typography>
								<div className='feedback-menu'>
									<Feedback
										type='okr'
										id={item.okrId}
										objective={item}
										{...props}
										currentUser={currentUser}
										userDetail={userDetail}
									/>
								</div>
							</ExpansionPanelSummary>
							<ExpansionPanelDetails>
								{item.okrDetailsList.map((kr, kId) => (
									<div className='feedback-key-result' key={`kr-${kId}`}>
										<Typography>{kr.keyDesc}</Typography>
										<div className='feedback-menu'>
											<Feedback
												type='kr'
												id={kr.keyId}
												objective={item}
												{...props}
												currentUser={currentUser}
												userDetail={userDetail}
											/>
										</div>
									</div>
								))}
							</ExpansionPanelDetails>
						</ExpansionPanel>
					))
				) : (
						<Typography>
							{props.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length === 0 ? 'NO Okr Available' : ''}
						</Typography>
					)}
			</div>
		</Fragment>
	);
}
