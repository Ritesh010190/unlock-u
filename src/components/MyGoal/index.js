/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, Button, Link, List, ListItem, ListItemText, Avatar, Slider, Collapse, ListItemAvatar } from '@material-ui/core';
import { getQuarterStartEnd, getMonthDate } from '../../config/utils';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import '../../styles/mygoal.scss';
import Feedback from '../Feedback';
import { useSnackbar } from 'notistack';
import MyGoalHead from './MyGoalsHead';
import Contributors from './Contributors';
import OkrProgress from './OkrProgress';
import { ReactComponent as WelcomeImage } from '../../images/my-goal-bg.svg';
import { SortIcon } from '../../config/svg/MyGoalSvg';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import AlertDialog from '../Common/Dialog';
import _ from 'lodash';

export default function MyGoal(props) {
	const { enqueueSnackbar } = useSnackbar();
	const {
		giveFeedbackStatus,
		askFeedbackStatus,
		resetFeedback,
		feedbackOneOnOneStatus,
		commentFeedbackStatus,
		addGoalsStatus,
	} = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	let { quarter, currentYear } = getQuarterStartEnd();
	const selectedSession = localStorage.getItem('selectedTenure');
	const selectedYear = selectedSession ? parseInt(selectedSession.slice(3)) : currentYear;
	const selectedQuarter = selectedSession ? parseInt(selectedSession.slice(1, 2)) : quarter;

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
			enqueueSnackbar('Error while adding comment', { variant: 'error', autoHideDuration: 3000 });
		}
	}, [commentFeedbackStatus]);

	useEffect(() => {
		if (addGoalsStatus === 'success') {
			enqueueSnackbar('Goal added successfully', { variant: 'success', autoHideDuration: 3000 });
			fetchOkr();
		} else if (addGoalsStatus === 'error') {
			enqueueSnackbar('Error while adding Goal', { variant: 'error', autoHideDuration: 3000 });
		}
	}, [addGoalsStatus]);
	/** call fetch notification at initial loading */
	useEffect(() => {
		fetchOkr();
		return () => {
			props.resetOkr();
			setGoalList([]);
		};
	}, [props.history.location]);

	const [goalList, setGoalList] = useState([]);
	useEffect(() => {
		if (props.listOkrSuccess) {
			if (props.listOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				setGoalList(goalListUpdated);
			}
		}
	}, [props.listOkrSuccess]);

	/** fetch Okr */
	const fetchOkr = () => {
		if (!currentUser && userDetail && userDetail.employeeId) {
			const data = `empId=${userDetail.employeeId}&cycle=17&year=${selectedYear}`;
			props.getObjectiveList(data);
		} else if (currentUser && currentUser.employeeId) {
			const data = `empId=${currentUser.employeeId}&cycle=17&year=${selectedYear}`;
			props.getObjectiveList(data);
		}
	};

	const updateExpandOption = (isExpand) => {
		return (
			props.listOkrResult.myGoalOkrResponses &&
			props.listOkrResult.myGoalOkrResponses.map((item) => {
				item.expand = isExpand;
				return item;
			})
		);
	};

	const goBack = () => {
		removeLocalStorageItem('currentUser');
		props.history.push('/my-goal');
	};

	const [expandAll, setExpandAll] = useState(true);
	const handleChange = (e, goal) => {
		e.preventDefault();
		//e.stopPropagation();
		const updatedList = goalList.map((item) => {
			if (item.goalObjectiveId === goal.goalObjectiveId) {
				if (item.expand) {
					item.expand = false;
				} else {
					item.expand = true;
				}
			}
			return item;
		});
		setGoalList(updatedList);
		// setChecked((prev) => !prev);
	};

	const expandAllObjective = () => {
		setExpandAll((prev) => !prev);
		updateExpandOption(expandAll);
	};

	const [openKeyResult, setOpenKeyResult] = useState({ open: false, objective: '', type: '' });
	const openAddKeyResult = (e, open, okr, type) => {
		setOpenKeyResult({ open, objective: okr, type });
	};

	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleDeleteObjective = (id, type) => {
		setModalProps({
			open: true,
			message: `Are you sure you want to delete the ${type === 'okr' ? 'Objective' : 'Key Result'}?`,
			id,
			type,
			isDeleteApiCalled: true,
		});
	};

	const handleCloseModal = async (e, type) => {
		if (type === 1) {
			let data = '';
			let message = '';
			if (modalProps.type === 'okr') {
				message = 'Objective';
				data = `goalKeyId=0&goalObjectiveId=${modalProps.id}`;
			} else {
				message = 'Key Result';
				data = `goalKeyId=${modalProps.id}&goalObjectiveId=0`;
			}
			setModalProps({ open: false, message: '' });
			const response = await props.deleteObjective(data);
			if (response.data.status === 200) {
				fetchOkr();
				enqueueSnackbar(`${message} deleted successfully`, { variant: 'success', autoHideDuration: 3000 });
			} else {
				enqueueSnackbar(`Problem while deleting ${message}`, { variant: 'success', autoHideDuration: 3000 });
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const [sortOrder, setSortOrder] = useState('asc');
	const sortGoalList = (e, column) => {
		let list = _.orderBy(goalList, column, sortOrder);
		setGoalList(list);
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
	};

	const updateObjectiveSlider = (newOkr, id, value) => {
		const updatedList = goalList.map((okr) => {
			if (okr.goalObjectiveId === newOkr.goalObjectiveId) {
				let progressKeys = 0;
				okr.myGoalsDetails.map((kr) => {
					if (kr.goalKeyId === id) {
						kr.score = value;
					}
					progressKeys = progressKeys + parseInt(kr.score);
					return kr;
				});
				okr.score = progressKeys / okr.myGoalsDetails.length;
			}
			return okr;
		});
		setGoalList(updatedList);
	};


	const filterCondition = {
		score: [
			//{name:'Not Started', min: 0, max:10}
		],
		private: [
			//{name: 'Private', value: true}
		]
	}

	const filterList = (event, type, obj) => {
		if (event.target.checked ) {
			if ( type === 'score') {
				filterCondition.score.push({id: obj.id, name: obj.statusName, min: obj.minPercentage, max: obj.maxPercentage })
			} else if (type === 'isPrivate') {
				filterCondition.private.push({id: obj.id, name: obj.objectiveName, value: true })
			}
		} else {
			if ( type === 'score') {
				filterCondition.score = filterCondition.score.filter(item => item.id != obj.id)
			} else if (type === 'isPrivate') {
				filterCondition.private = filterCondition.private.filter(item => item.id != obj.id)
			}
		}

		console.log('=====> filterCondition <=======', filterCondition);
		filterGoalList();
	}
	const filterGoalList = () => {
		const filteredArray = props.listOkrResult.myGoalOkrResponses.filter(item => {

			const scoreArray = filterCondition.score;
			const scoreObject = scoreArray.find(scoreItem => scoreItem.min < item.score && scoreItem.max > item.score);
			if (!scoreObject) {
				return false;
			}
		
			// const privateArray = filterCondition.private;
			// const privateObject = privateArray.find(privateItem => privateItem.value == item.isPrivate);
			// if (!privateObject) {
			// 	return false;
			// }
			return true;
		});
		setGoalList(filteredArray);
	} 
	
	return (
		<Fragment>
			<MyGoalHead
				{...props}
				isDeleteApiCalled={modalProps.isDeleteApiCalled}
				expandAllObjective={expandAllObjective}
				openKeyResult={openKeyResult}
				openAddKeyResult={openAddKeyResult}
				fetchOkr={fetchOkr}
				expandAll={expandAll}
				filterList={filterList}
			/>
			{currentUser && (
				<div className='top-heading-area'>
					<Typography variant='h2'>
						{
							<Fragment>
								{currentUser ? ` - Viewing ${currentUser.firstName} ${currentUser.lastName}'s OKR ` : ''}
								{currentUser && <Link onClick={goBack}>Go Back</Link>}
							</Fragment>
						}
					</Typography>
				</div>
			)}
			{props.listOkrResult.myGoalOkrResponses && props.listOkrResult.myGoalOkrResponses.length > 0 && (
				<div className='okr-listing-head'>
					<List component='ul'>
						<ListItem className='okr-col1'>
							<Typography>Objective(s)</Typography>
						</ListItem>
						<ListItem className='okr-col2'>
							<Typography>Contributor(s)</Typography>
						</ListItem>
						<ListItem className='okr-col3'>
							<Typography onClick={(e) => sortGoalList(e, 'dueDate')}>
								Due date
								<SortIcon />
							</Typography>
						</ListItem>
						<ListItem className='okr-col4'>
							<Typography onClick={(e) => sortGoalList(e, 'progress')}>
								Progress
								<SortIcon />
							</Typography>
						</ListItem>
					</List>
				</div>
			)}
			<div className='inner-wrapper' id='custom-scroll'>
				{props.listOkrResult.myGoalOkrResponses && props.listOkrResult.myGoalOkrResponses.length > 0 ? (
					<div className='my-goal-content-area'>
						{goalList.map((okr) => (
							<div className='okr-listing-content' key={`okr${okr.goalObjectiveId}`}>
								<List component='ul'>
									<ListItem className='okr-col1'>
										<div className='okr-objective'>
											<Typography variant='body2' component='span'>
												{props.type === 2 ? '' : ''}
											</Typography>
											<Typography>{okr.objectiveName}</Typography>
										</div>
										<div className='okr-keys'>
											<Button
												variant='contained'
												className={okr.expand ? 'btn3 btn-collapsed' : 'btn3'}
												onClick={(e) => handleChange(e, okr)}
											>
												{`${okr.myGoalsDetails.length} Keys Result(s)`} <FeedbackRightArrow />
											</Button>
										</div>
										{/* <OkrDetails okr={okr} /> */}
									</ListItem>
									<ListItem className='okr-col2'>
										<div className='contributors'>
											<Contributors type='list' contributors={okr.contributors} />
											<div className="contributor-details">
												<div className="contributor-parent">
													<List>
														<ListItem>
															<ListItemAvatar>
																<Avatar>RT</Avatar>
															</ListItemAvatar>
															<ListItemText
																primary="Rashmi Tiwari"
																secondary={"Designation only"}
															/>
														</ListItem>
													</List>
												</div>
												<div className="contributor-child" id="custom-scroll">
													<Typography variant="body2">Contributor(s)</Typography>
													<List>
														<ListItem>
															<ListItemAvatar>
																<Avatar>MC</Avatar>
															</ListItemAvatar>
															<ListItemText
																primary="Mary W. Clay"
																secondary={"Designation only"}
															/>
														</ListItem>
														<ListItem alignItems="flex-start">
															<ListItemAvatar>
																<Avatar>JB</Avatar>
															</ListItemAvatar>
															<ListItemText
																primary="Jean H. Bryant"
																secondary={"Designation only"}
															/>
														</ListItem>
														<ListItem alignItems="flex-start">
															<ListItemAvatar>
																<Avatar>RL</Avatar>
															</ListItemAvatar>
															<ListItemText
																primary="Ramon S. Lamantia"
																secondary={"Designation only"}
															/>
														</ListItem>
													</List>
												</div>
											</div>
										</div>
									</ListItem>
									<ListItem className='okr-col3'>
										<Typography>{getMonthDate(okr.dueDate)}</Typography>
										<Typography variant='body2'>{`Cycle: ${okr.dueCycle}`}</Typography>
									</ListItem>
									<ListItem className='okr-col4'>
										<div className='okr-progress'>
											<OkrProgress
												type='okr'
												id={okr.goalObjectiveId}
												okr={okr}
												value={okr.score}
												updateObjectiveSlider={updateObjectiveSlider}
												{...props}
											/>
										</div>
										<div className='feedback-menu'>
											<Feedback
												type='okr'
												id={okr.goalObjectiveId}
												objective={okr}
												{...props}
												currentUser={currentUser}
												userDetail={userDetail}
												handleDeleteObjective={handleDeleteObjective}
												openAddKeyResult={openAddKeyResult}
											/>
										</div>
									</ListItem>
								</List>
								<Collapse className='okr-keys-listing' in={okr.expand}>
									{okr.myGoalsDetails.map((item) => (
										<List key={`krDesc${item.goalKeyId}`}>
											<ListItem className='okr-col1'>
												<ListItemText primary={item.keyDescription} />
											</ListItem>
											<ListItem className='okr-col2'>
												<div className='contributors'>
													<Contributors type='key' contributors={item.contributors} />
												</div>
											</ListItem>
											<ListItem className='okr-col3'>
												<Typography>{getMonthDate(item.dueDate)}</Typography>
											</ListItem>
											<ListItem className='okr-col4'>
												<div className='okr-progress'>
													<OkrProgress
														type='kr'
														id={item.goalKeyId}
														okr={okr}
														value={item.score}
														updateObjectiveSlider={updateObjectiveSlider}
														{...props}
													/>
												</div>
												<div className='feedback-menu'>
													<Feedback
														type='kr'
														id={item.goalKeyId}
														objective={okr}
														{...props}
														currentUser={currentUser}
														userDetail={userDetail}
														handleDeleteObjective={handleDeleteObjective}
														openAddKeyResult={openAddKeyResult}
													/>
												</div>
											</ListItem>
										</List>
									))}
									<div className='add-kr-btn'>
										<Button className='add-btn2' onClick={(e) => openAddKeyResult(e, true, okr, 'addKey')}>
											<ContributorAddIcon />
										</Button>
										<Link onClick={(e) => openAddKeyResult(e, true, okr, 'addKey')}>Add Key Result</Link>
									</div>
								</Collapse>
							</div>
						))}
					</div>
				) : props.listOkrSuccess ? (
					<div className='welcome-content'>
						<div align='center'>
							<WelcomeImage />
							<Typography variant='h2'>Setting goal is the first step towards success</Typography>
							<Typography>Start Aligning to Organizational Objectives</Typography>
						</div>
					</div>
				) : (
							<Typography></Typography>
						)}
			</div>
			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
