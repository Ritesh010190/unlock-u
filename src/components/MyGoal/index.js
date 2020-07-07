/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, Link, List, ListItem, Avatar, Slider } from '@material-ui/core';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import '../../styles/feedback.scss';
import Feedback from '../Feedback';
import { useSnackbar } from 'notistack';
import MyGoalHead from './MyGoalsHead';
import OkrDetails from './OkrDetails';
import Contributors from './Contributors';
import OkrProgress from './OkrProgress';
import { ReactComponent as WelcomeImage } from '../../images/my-goal-bg.svg';
import { FilterIcon } from '../../config/svg/MyGoalSvg';

export default function MyGoal(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { giveFeedbackStatus, askFeedbackStatus, resetFeedback, feedbackOneOnOneStatus, commentFeedbackStatus } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	const [expanded, setExpanded] = useState('panel1');
	let { quarter, currentYear } = getQuarterStartEnd();
	const selectedSession = localStorage.getItem('selectedTenure');
    const selectedYear = selectedSession ? parseInt(selectedSession.slice(3)) : currentYear;
    const selectedQuarter = selectedSession ? parseInt(selectedSession.slice(1, 2)) : quarter;

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	useEffect(() => {
		if (giveFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has given successfully', { variant: 'success' });
		} else if (giveFeedbackStatus === 'error') {
			enqueueSnackbar('Error while giving feedback', { variant: 'error' });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) { }
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		if (askFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has requested successfully', { variant: 'success' });
		} else if (askFeedbackStatus === 'error') {
			enqueueSnackbar('Error while requesting feedback', { variant: 'error' });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) { }
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		if (feedbackOneOnOneStatus === 'success') {
			enqueueSnackbar('Request 1:1 has raised successfully', { variant: 'success' });
		} else if (feedbackOneOnOneStatus === 'error') {
			enqueueSnackbar('Error while raising Request 1:1', { variant: 'error' });
		}
	}, [feedbackOneOnOneStatus]);

	useEffect(() => {
		if (commentFeedbackStatus === 'success') {
			enqueueSnackbar('Comment added successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (commentFeedbackStatus === 'error') {
			enqueueSnackbar('Error while adding comment', { variant: 'error', autoHideDuration: 3000000 });
		}
	}, [commentFeedbackStatus]);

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
		if (!currentUser && userDetail && userDetail.employeeId) {
			const data = `empId=${userDetail.employeeId}&quarter=${selectedQuarter}&year=${selectedYear}`;
			props.getObjectiveList(data);
		} else if (currentUser && currentUser.employeeId) {
			const data = `empId=${currentUser.employeeId}&quarter=${selectedQuarter}&year=${selectedYear}`;
			props.getObjectiveList(data);
		}
	};

	const goBack = () => {
		removeLocalStorageItem('currentUser');
		props.history.push('/my-goal');
	};
	return (
		<Fragment>
			<MyGoalHead {...props} />
			<div className='top-heading-area'>
				<Typography variant='h2'>
					{/* My Goals */}
					{
						<Fragment>
							{currentUser ? ` - Viewing ${currentUser.firstName} ${currentUser.lastName}'s OKR ` : ''}
							{currentUser && <Link onClick={goBack}>Go Back</Link>}
						</Fragment>
					}
				</Typography>
			</div>
			<div className='inner-wrapper' id='custom-scroll'>
				<div className='welcome-content'>
					<div align='center'>
						<WelcomeImage />
						<Typography variant='h2'>Setting goal is the first step towards success</Typography>
						<Typography>Start Aligning to Organizational Objectives</Typography>
					</div>
				</div>
				<div className="my-goal-content-area">
					<div className="okr-listing-head">
						<List component="ul">
							<ListItem className="okr-col1">
								<Typography variant="">Objective(s)</Typography>
							</ListItem>
							<ListItem className="okr-col2">
								<Typography variant="">Contributor(s)</Typography>
							</ListItem>
							<ListItem className="okr-col3">
								<Typography variant="">Due date<FilterIcon /></Typography>
							</ListItem>
							<ListItem className="okr-col4">
								<Typography variant="">Progress<FilterIcon /></Typography>
							</ListItem>
						</List>
					</div>
					<div className="okr-listing-content">
						<List component="ul">
							<ListItem className="okr-col1">
								<OkrDetails />
							</ListItem>
							<ListItem className="okr-col2">
								<div className="contributors">
									<Contributors />
								</div>
							</ListItem>
							<ListItem className="okr-col3">
								<Typography>June 30</Typography>
								<Typography variant="body2">Cycle: Q2, 2020</Typography>
							</ListItem>
							<ListItem className="okr-col4">
								<div className="okr-progress">
									<OkrProgress />
								</div>
								<div className='feedback-menu'>
									<Feedback />
								</div>
							</ListItem>
						</List>
						<List component="ul">
							<ListItem className="okr-col1">
								<OkrDetails />
							</ListItem>
							<ListItem className="okr-col2">
								<div className="contributors">
									<Contributors />
								</div>
							</ListItem>
							<ListItem className="okr-col3">
								<Typography>June 30</Typography>
								<Typography variant="body2">Cycle: Q2, 2020</Typography>
							</ListItem>
							<ListItem className="okr-col4">
								<div className="okr-progress">
									<OkrProgress />
								</div>
								<div className='feedback-menu'>
									<Feedback />
								</div>
							</ListItem>
						</List>
						<List component="ul">
							<ListItem className="okr-col1">
								<OkrDetails />
							</ListItem>
							<ListItem className="okr-col2">
								<div className="contributors">
									<Contributors />
								</div>
							</ListItem>
							<ListItem className="okr-col3">
								<Typography>June 30</Typography>
								<Typography variant="body2">Cycle: Q2, 2020</Typography>
							</ListItem>
							<ListItem className="okr-col4">
								<div className="okr-progress">
									<OkrProgress />
								</div>
								<div className='feedback-menu'>
									<Feedback />
								</div>
							</ListItem>
						</List>
					</div>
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
								{props.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length === 0
									? 'No Okr Available'
									: ''}
							</Typography>
						)}
				</div>
			</div>
		</Fragment>
	);
}
