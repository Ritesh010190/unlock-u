/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, Button, Link, List, ListItem, ListItemText, Collapse, Tooltip, Box } from '@material-ui/core';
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
import { getOkrProgressDetails } from '../../config/utils';
import NoDataFound from '../Common/NoDataFound';

export default function MyGoal(props) {
	const { enqueueSnackbar } = useSnackbar();
	const {
		addGoalsStatus,
		getOkrStatusList,
		resetFeedback,
		askFeedbackStatus,
		giveFeedbackStatus,
		commentFeedbackStatus,
		feedbackOneOnOneStatus,
	} = props;

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const [maxObjectiveId, setMaxObjectiveId] = useState();

	useEffect(() => {
		if (giveFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has been given successfully', { variant: 'success' });
		} else if (giveFeedbackStatus === 'error') {
			enqueueSnackbar('Error while giving feedback', { variant: 'error' });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		if (askFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has been requested successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (askFeedbackStatus === 'error') {
			enqueueSnackbar('Error while requesting feedback', { variant: 'error', autoHideDuration: 3000 });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		if (feedbackOneOnOneStatus === 'success') {
			enqueueSnackbar('Request 1:1 has raised successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (feedbackOneOnOneStatus === 'error') {
			enqueueSnackbar('Error while raising Request 1:1', { variant: 'error', autoHideDuration: 3000 });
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
		} else if (addGoalsStatus === 'error') {
			enqueueSnackbar('Error while adding Goal', { variant: 'error', autoHideDuration: 3000 });
		}
	}, [addGoalsStatus]);
	/** call fetch notification at initial loading */
	useEffect(() => {
		getOkrStatusList('organisationId=24');
		fetchOkr();
		return () => {
			props.resetOkr();
			setMyGoalList([]);
		};
	}, [props.history.location]);

	const [myGoalList, setMyGoalList] = useState([]);
	const [originalGoalList, setOriginalGoalList] = useState([]); //== for filter
	useEffect(() => {
		if (props.listOkrSuccess) {
			if (props.listOkrResult) {
				setMaxObjectiveId(getLocalStorageItem('maxGoalObjectiveId'));
				setTimeout(() => {
					setMaxObjectiveId(null);
					removeLocalStorageItem('maxGoalObjectiveId');
				}, 10000);

				const goalListUpdated = updateExpandOption(false);
				setMyGoalList(goalListUpdated);

				updateCheckedOption(false);
			}
		}
	}, [props.listOkrSuccess]);

	useEffect(() => {
		if (props.listOkrStatusSuccess) {
			if (props.listOkrStatusResult) {
				updateCheckedOption(false);
			}
		}
	}, [props.listOkrStatusSuccess]);

	/** fetch Okr */
	const fetchOkr = () => {
		if (!currentUser && userDetail && userDetail.employeeId) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getObjectiveList(data);
		} else if (currentUser && currentUser.employeeId) {
			const data = `empId=${currentUser.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getObjectiveList(data);
		}
	};

	const updateExpandOption = (isExpand) => {
		let goalList =
			props.listOkrResult.myGoalOkrResponses &&
			props.listOkrResult.myGoalOkrResponses.map((item) => {
				item.expand = isExpand;
				item.noOfContributor = item.contributors.length + 1;
				let { okrProgress } = getOkrProgressDetails({ value: item.score, dueDate: item.dueDate });
				item.okrProgress = okrProgress;
				return item;
			});
		setOriginalGoalList(goalList);
		return goalList;
	};

	const goBack = () => {
		removeLocalStorageItem('currentUser');
		props.history.push('/my-goal');
	};

	const [expandAll, setExpandAll] = useState(true);
	const handleChange = (e, goal) => {
		e.preventDefault();
		//e.stopPropagation();
		const updatedList = myGoalList.map((item) => {
			if (item.goalObjectiveId === goal.goalObjectiveId) {
				if (item.expand) {
					item.expand = false;
				} else {
					item.expand = true;
				}
			}
			return item;
		});
		setMyGoalList(updatedList);
		// setChecked((prev) => !prev);
	};

	const expandAllObjective = () => {
		setExpandAll((prev) => !prev);
		updateExpandOption(expandAll);
	};

	const [openKeyResult, setOpenKeyResult] = useState({ open: false, objective: '', type: '' });
	const openAddKeyResult = (e, open, okr, type, okrType, id) => {
		setOpenKeyResult({ open, objective: { ...okr }, type, okrType, id });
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
			if (modalProps.isDeleteApiCalled) {
				try {
					let data = '';
					let message = 'okr';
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
						enqueueSnackbar(`${message} deleted successfully`, { variant: 'success', autoHideDuration: 5000 });
					} else {
						enqueueSnackbar(`Problem while deleting ${message}`, { variant: 'error', autoHideDuration: 5000 });
					}
				} catch (e) {
					enqueueSnackbar(`Some error occurred`, { variant: 'error', autoHideDuration: 5000 });
				}
			} else if (modalProps.unlockRequest) {
				const data = `employeeId=${userDetail.employeeId}`;
				try {
					setModalProps({ open: false });
					const response = await props.unlockRequest(data);
					if (response.data.status === 200) {
						enqueueSnackbar(`Unlock request raised successfully`, { variant: 'success', autoHideDuration: 5000 });
					} else {
						enqueueSnackbar(`Problem while raising Unlock request`, { variant: 'error', autoHideDuration: 5000 });
					}
				} catch (e) {
					enqueueSnackbar(`Problem while raising Unlock request`, { variant: 'error', autoHideDuration: 5000 });
				}
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const [sortOrder, setSortOrder] = useState('asc');
	const sortGoalList = (e, column) => {
		let list = _.orderBy(myGoalList, column, sortOrder);
		setMyGoalList(list);
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
	};

	const updateObjectiveSlider = (newOkr, id, value) => {
		const updatedList = myGoalList.map((okr) => {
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
		setMyGoalList(updatedList);
		updateOriginalGoalList(newOkr, id, value);
	};
	const updateOriginalGoalList = (newOkr, id, value) => {
		const updatedList = originalGoalList.map((okr) => {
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
				let { okrProgress } = getOkrProgressDetails({ value: okr.score, dueDate: okr.dueDate });
				okr.okrProgress = okrProgress;
			}
			return okr;
		});
		setOriginalGoalList(updatedList);
	};

	const [filterCondition, setFilterCondition] = useState({
		score: [],
		type: [],
	});
	const filterList = (event, type, obj) => {
		event.stopPropagation();
		if (event.target.checked) {
			if (type === 'score') {
				const updatedFilterCond = filterCondition.score.map((item) => {
					if (item.id === obj.id) {
						item.checked = true;
					}
					return item;
				});
				setFilterCondition({ ...filterCondition, score: updatedFilterCond });
			} else if (type === 'type') {
				const updatedFilterCond = filterCondition.type.map((item) => {
					if (item.objectiveId === obj.objectiveId) {
						item.checked = true;
					}
					return item;
				});
				setFilterCondition({ ...filterCondition, type: updatedFilterCond });
			}

			filterGoalList();
		} else {
			uncheckFilterCondition(type, obj);
		}

		filterGoalList();
	};

	const uncheckFilterCondition = (type, obj) => {
		if (type === 'score') {
			const updatedFilterCond = filterCondition.score.map((item) => {
				if (item.id === obj.id) {
					item.checked = false;
				}
				return item;
			});
			setFilterCondition({ ...filterCondition, score: updatedFilterCond });
		} else if (type === 'type') {
			const updatedFilterCond = filterCondition.type.map((item) => {
				if (item.objectiveId === obj.objectiveId) {
					item.checked = false;
				}
				return item;
			});
			setFilterCondition({ ...filterCondition, type: updatedFilterCond });
		}

		filterGoalList();
	};
	const filterGoalList = () => {
		const filteredArray = originalGoalList.filter((item) => {
			const scoreArray = filterCondition.score;
			const checkedProgress = scoreArray.filter((it) => it.checked);
			if (checkedProgress.length > 0) {
				const scoreObject = checkedProgress.find((scoreItem) => item.okrProgress === scoreItem.code);
				if (typeof scoreObject === 'undefined') {
					return false;
				}
			}
			const privateArray = filterCondition.type;
			const checkedType = privateArray.filter((it) => it.checked);
			if (checkedType.length > 0) {
				const privateObject = checkedType.find((privateItem) => {
					if (privateItem.objectiveId === 1) {
						return item.isPrivate === false;
					} else if (privateItem.objectiveId === 2) {
						return item.isPrivate === true;
					}
				});
				if (typeof privateObject === 'undefined') {
					return false;
				}
			}

			return true;
		});
		setMyGoalList(filteredArray);
	};

	const clearAllFilter = () => {
		updateCheckedOption(false);
		filterGoalList();
	};
	const updateCheckedOption = (checked) => {
		let okrStatusDetails =
			props.listOkrStatusResult.okrStatusDetails &&
			props.listOkrStatusResult.okrStatusDetails.map((item) => {
				item.checked = checked;
				return item;
			});
		let objectiveDetails =
			props.listOkrStatusResult.objectiveDetails &&
			props.listOkrStatusResult.objectiveDetails.map((item) => {
				item.checked = checked;
				return item;
			});
		setFilterCondition({ ...filterCondition, score: okrStatusDetails, type: objectiveDetails });
	};

	const sendUnlockRequest = () => {
		setModalProps({
			open: true,
			message: `Are you sure you want to send a request for editing the objectives to your Manager?`,
			unlockRequest: true,
		});
	};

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
				sendUnlockRequest={sendUnlockRequest}
				filterCondition={filterCondition}
				uncheckFilterCondition={uncheckFilterCondition}
				clearAllFilter={clearAllFilter}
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
							<Typography onClick={(e) => sortGoalList(e, 'noOfContributor')}>
								Contributor(s)
								<SortIcon />
							</Typography>
						</ListItem>
						<ListItem className='okr-col3'>
							<Typography onClick={(e) => sortGoalList(e, 'dueDate')}>
								Due date
								<SortIcon />
							</Typography>
						</ListItem>
						<ListItem className='okr-col4'>
							<Typography onClick={(e) => sortGoalList(e, 'score')}>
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
						{myGoalList.length > 0 ? (
							myGoalList.map((okr) => (
								<div
									className={
										maxObjectiveId && okr.goalObjectiveId > maxObjectiveId
											? 'newly-highlighted okr-listing-content'
											: 'okr-listing-content'
									}
									key={`okr${okr.goalObjectiveId}`}
								>
									<List component='ul'>
										<ListItem className='okr-col1'>
											<div className='okr-objective'>
												<Typography variant='body2' component='span'>
													{props.type === 2 ? '' : ''}
												</Typography>
												<Box
													style={{
														overflow: 'hidden',
														textOverflow: 'ellipsis',
														display: '-webkit-box',
														WebkitLineClamp: 2,
														WebkitBoxOrient: 'vertical',
													}}
												>
													<Tooltip title={okr.objectiveName.length > 120 ? okr.objectiveName : ''} arrow>
														<Typography>{okr.objectiveName}</Typography>
													</Tooltip>
												</Box>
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
												<Contributors
													type='list'
													owner={true}
													showList={true}
													okr={okr}
													contributors={okr.contributors}
												/>
												<Button
													className='add-btn2'
													onClick={(e) => openAddKeyResult(e, true, okr, 'assignOkr', 'okr', okr.goalObjectiveId)}
												>
													<ContributorAddIcon />
												</Button>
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
													dueDate={okr.dueDate}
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
													isLocked={props.listOkrResult.isLocked}
												/>
											</div>
										</ListItem>
									</List>
									<Collapse className='okr-keys-listing' in={okr.expand}>
										{okr.myGoalsDetails.map((item) => (
											<List key={`krDesc${item.goalKeyId}`}>
												<ListItem className='okr-col1'>
													<ListItemText
														primary={
															<Box
																style={{
																	overflow: 'hidden',
																	textOverflow: 'ellipsis',
																	display: '-webkit-box',
																	WebkitLineClamp: 2,
																	WebkitBoxOrient: 'vertical',
																}}
															>
																<Tooltip title={item.keyDescription.length > 130 ? item.keyDescription : ''} arrow>
																	<Typography>{item.keyDescription}</Typography>
																</Tooltip>
															</Box>
														}
													/>
												</ListItem>
												<ListItem className='okr-col2'>
													<div className='contributors'>
														<Contributors okr={okr} showList={true} type='key' contributors={item.contributors} />
														<Button
															className='add-btn2'
															onClick={(e) => openAddKeyResult(e, true, okr, 'assignKr', 'kr', item.goalKeyId)}
														>
															<ContributorAddIcon />
														</Button>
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
															dueDate={item.dueDate}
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
															isLocked={props.listOkrResult.isLocked}
														/>
													</div>
												</ListItem>
											</List>
										))}
										{!props.listOkrResult.isLocked && (
											<div className='add-kr-btn'>
												<Button className='add-btn2' onClick={(e) => openAddKeyResult(e, true, okr, 'addKey')}>
													<ContributorAddIcon />
												</Button>
												<Link onClick={(e) => openAddKeyResult(e, true, okr, 'addKey')}>Add Key Result</Link>
											</div>
										)}
									</Collapse>
								</div>
							))
						) : (
							<NoDataFound />
						)}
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
