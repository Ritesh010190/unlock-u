/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import {
	Typography,
	Button,
	Link,
	List,
	ListItem,
	Collapse,
	Dialog,
	DialogContent,
	DialogContentText,
} from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import _ from 'lodash';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { getQuarterStartEnd, getMonthDate, isModulePermission } from '../../config/utils';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import '../../styles/mygoal.scss';
import Feedback from '../Feedback';
import { useSnackbar } from 'notistack';
import MyGoalHead from './MyGoalsHead';
import Contributors from './Contributors';
import OkrProgress from './OkrProgress';
import WelcomeImage from '../../images/my-goal-bg.svg';
import { SortIcon, AddIconSvg } from '../../config/svg/CommonSvg';
import { CancelIcon } from '../../config/svg/Action';
import AlertDialog from '../Common/Dialog';
import { getOkrProgressDetails } from '../../config/utils';
import NoDataFound from '../Common/NoDataFound';
import GoalList from '../Common/GoalList';
import GoalKeys from '../Common/GoalKeys';
import Dashboard from '../Dashboard';
import MainHeaderView from './MainHeaderView';
import { AnimatedIcon } from '../Common/AnimatedIcon';

export default function MyGoal(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const {
		addGoalsStatus,
		getOkrStatusList,
		resetFeedback,
		askFeedbackStatus,
		giveFeedbackStatus,
		commentFeedbackStatus,
		isDashboard,
		isNewDashboard,
	} = props;

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;
	const history = useHistory();
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const [maxObjectiveId, setMaxObjectiveId] = useState(0);
	const [highlightGoalId, setHighlightGoalId] = useState(0);
	const [myGoalList, setMyGoalList] = useState([]);
	const [originalGoalList, setOriginalGoalList] = useState([]); //== for filter
	const [openDialog, setOpenDialog] = useState(false);
	const [isUnLockRequested, setIsUnLockRequested] = useState(false);
	// const [previousClicked, setPreviousClicked] = useState(0);

	useEffect(() => {
		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		if (commentFeedbackStatus === 'success') {
			enqueueSnackbar(t('commentAddedSuccess'), {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (commentFeedbackStatus === 'error') {
			enqueueSnackbar(t('errorAddingComment'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [commentFeedbackStatus]);

	useEffect(() => {
		if (addGoalsStatus === 'success') {
			enqueueSnackbar(t('goalAddedSuccess'), {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (addGoalsStatus === 'error') {
			enqueueSnackbar(t('goalAddedFail'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [addGoalsStatus]);

	/** call fetch notification at initial loading */
	useEffect(() => {
		if (cycleId !== 0) {
			getOkrStatusList(`organisationId=${userDetail.organisationId}`);
		}
		fetchOkr();
		return () => {
			props.resetOkr();
			setMyGoalList([]);
		};
	}, [history.location]);

	const handleDialogClose = () => {
		setOpenDialog(false);
	};

	useEffect(() => {
		if (props.listOkrSuccess === 'success') {
			if (props.listOkrResult) {
				//==== check is highlightGoal is set and goal is exits in the list
				if (getLocalStorageItem('highlightGoal')) {
					const highlightGoalId = parseInt(getLocalStorageItem('highlightGoal'));
					setHighlightGoalId(highlightGoalId);

					setTimeout(() => {
						var element = document.getElementById('myGoal' + highlightGoalId);
						if (element) {
							element.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' });
						}
					}, 2000);

					if (getLocalStorageItem('goalType') && getLocalStorageItem('goalType') === '2') {
						setTimeout(() => {
							removeLocalStorageItem('highlightGoal');
							removeLocalStorageItem('goalType');
						}, 20000);
					} else {
						setTimeout(() => {
							setHighlightGoalId(0);
							removeLocalStorageItem('highlightGoal');
							removeLocalStorageItem('goalType');
						}, 7000);
					}
				}

				if (getLocalStorageItem('maxGoalObjectiveId')) {
					setMaxObjectiveId(getLocalStorageItem('maxGoalObjectiveId'));
					window.scroll(0, 150);
					setTimeout(() => {
						if (maxObjectiveId === 0 || maxObjectiveId === getLocalStorageItem('maxGoalObjectiveId')) {
							removeLocalStorageItem('maxGoalObjectiveId');
						}

						setMaxObjectiveId(0);
					}, 5000);
				}
				const goalListUpdated = updateExpandOption(false);
				setMyGoalList(goalListUpdated);

				updateCheckedOption(false);
				if (currentUser) {
					setOpenDialog(true);
					setTimeout(() => {
						setOpenDialog(false);
					}, 3000);
				}
			}
		} else if (props.listOkrSuccess === 'error') {
			enqueueSnackbar(t('internalServerError'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
		return () => clearTimeout();
	}, [props.listOkrSuccess, props.listOkrResult]);

	useEffect(() => {
		if (props.listOkrStatusSuccess === 'success') {
			if (props.listOkrStatusResult) {
				updateCheckedOption(false);
			}
		}
	}, [props.listOkrStatusSuccess]);

	/** fetch Okr */
	const fetchOkr = (isLoader) => {
		if (!currentUser && userDetail && userDetail.employeeId && !isDashboard && cycleId !== 0) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getObjectiveList(data);
		} else if (currentUser && currentUser.employeeId && cycleId !== 0) {
			const data = `empId=${currentUser.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getEmployeeViewGoals(data);
		} else if (isDashboard && cycleId !== 0 && !currentUser) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getDashboardDetail(data, isLoader);
		}
	};

	/** dashboard */
	const [dashboardDetails, setDashboardDetails] = useState();
	useEffect(() => {
		setDashboardDetails(props.listOkrResult);
		setIsUnLockRequested(props.listOkrResult.isUnLockRequested);
	}, [props.listOkrResult]);

	const fetchDashboardUpdatedDetails = () => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		props
			.getDashboardUpdatedDetails(data)
			.then((response) => {
				if (response && response.data && response.data.entity) {
					setDashboardDetails(response.data.entity);
				}
			})
			.catch((err) => {});
	};

	const updateExpandOption = (isExpand) => {
		const objective = getLocalStorageItem('currentKey');
		removeLocalStorageItem('currentKey');
		let goalList =
			props.listOkrResult.myGoalOkrResponses &&
			props.listOkrResult.myGoalOkrResponses.map((item) => {
				item.myGoalsDetails = item.myGoalsDetails.map((subItem) => ({
					...subItem,
					noOfContributor: subItem.contributors.length + 1,
				}));

				if (objective && parseInt(objective) === item.goalObjectiveId) {
					item.expand = true;
				} else {
					item.expand = isExpand;
				}
				item.noOfContributor = item.contributors.length + 1;
				let { okrProgress } = getOkrProgressDetails({
					value: item.score,
					dueDate: item.dueDate,
				});
				item.okrProgress = okrProgress;
				return item;
			});
		setOriginalGoalList(goalList);

		return goalList;
	};

	const [expandAll, setExpandAll] = useState(true);
	const handleChange = (e, goal) => {
		e.preventDefault();
		if (
			(e.target && e.target.classList && e.target.classList.contains('MuiSlider-root')) ||
			e.target.classList.contains('MuiSlider-thumb') ||
			e.target.classList.contains('okr-progress')
		) {
			return false;
		}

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
		const goalListUpdated = updateExpandOption(expandAll);
		setMyGoalList(goalListUpdated);
	};

	const [openKeyResult, setOpenKeyResult] = useState({
		open: false,
		objective: '',
		type: '',
	});

	const openAddKeyResult = (e, open, okr, type, okrType, id) => {
		if (typeof e === 'object') {
			e.preventDefault();
			e.stopPropagation();
		}
		setTimeout(() => {
			setOpenKeyResult({ open, objective: { ...okr }, type, okrType, id });
		}, 500);
	};

	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleDeleteObjective = (id, type, objective) => {
		let idToDelete = id;
		let message = t('deleteConfirmationforAlignment', {
			type: `${type === 'okr' ? t('objective') : t('keyResultTab')}`,
		});
		if (type === 'kr') {
			const findKrLength = objective.myGoalsDetails.length;
			if (findKrLength === 1) {
				message = t('keyAlignedObjective');
				//idToDelete = objective.goalObjectiveId;
				//type = 'okr';
			}
		}
		setModalProps({
			open: true,
			message,
			id: idToDelete,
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
						data = `goalType=1&goalId=${modalProps.id}&employeeId=${userDetail.employeeId}&status=1`;
					} else {
						message = 'Key Result';
						data = `goalType=2&goalId=${modalProps.id}&employeeId=${userDetail.employeeId}&status=1`;
					}
					setModalProps({ open: false, message: '' });
					const response = await props.deleteObjective(data);
					if (response.data.status === 200) {
						fetchOkr();
						enqueueSnackbar(t('deletedMessage', { message: `${message}` }), {
							variant: 'success',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar(t('deletedMessageFail', { message: `${message}` }), {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (err) {
					enqueueSnackbar(t('someErrorOccurred'), {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			} else if (modalProps.unlockRequest) {
				const data = {
					year: selectedYear,
					cycle: cycleId,
					employeeId: userDetail.employeeId,
				};
				try {
					setModalProps({ open: false });
					const response = await props.unlockRequest(data);
					if (response.data.status === 200) {
						setIsUnLockRequested(true);
						enqueueSnackbar(response.data.messageList.unlockStatus, {
							variant: 'success',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar(t('unlockRequest'), {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (err) {
					enqueueSnackbar(t('unlockRequest'), {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const [sortOrder, setSortOrder] = useState('asc');
	const [sortingColumn, setSortingColumn] = useState('');
	const sortGoalList = (e, column) => {
		let sortClass = 'desc';
		if (column === sortingColumn) {
			sortClass = sortOrder === 'asc' ? 'desc' : 'asc';
		}

		let list = myGoalList.map((subArray) => ({
			...subArray,
			myGoalsDetails: _.orderBy(subArray.myGoalsDetails, column, sortClass),
		}));
		list = _.orderBy(list, column, sortClass);
		setMyGoalList(list);
		setSortOrder(sortClass);
		setSortingColumn(column);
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
		//setTimeout(() => {
		fetchDashboardUpdatedDetails();
		//}, 1000);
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
				let { okrProgress } = getOkrProgressDetails({
					value: okr.score,
					dueDate: okr.dueDate,
				});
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
	const [clearDashboardFilter, setClearDashboardFilter] = useState(false);
	const [isClicked, setIsClicked] = React.useState(0);
	const [filterCleared, setFilterCleared] = React.useState(false);
	const clearFilter = () => {
		setIsClicked(0);
		setFilterCleared(true);
		if (!clearDashboardFilter) {
			filterMyGoalsHandler({});
		}
	};
	const filterList = (event, type, obj) => {
		setClearDashboardFilter(true);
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
			filterGoalList();
		}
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
					return false;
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
		setClearDashboardFilter(false);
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
		setFilterCondition({
			...filterCondition,
			score: okrStatusDetails,
			type: objectiveDetails,
		});
	};

	const sendUnlockRequest = () => {
		setModalProps({
			open: true,
			message: isUnLockRequested ? t('request4AlreadyRaised') : t('request4Editing'),
			unlockRequest: true,
		});
	};
	const filterMyGoalsHandler = (item) => {
		const { id } = item;
		const originList = [...dashboardDetails.myGoalOkrResponses];
		if (!id) {
			// setPreviousClicked(0);
			setMyGoalList(originList);
		} else {
			// setPreviousClicked(id);
			setMyGoalList(originList.filter((list) => list.progress === id));
		}
	};

	const highlightKeyResult = (item) => {
		if (
			getLocalStorageItem('goalType') &&
			getLocalStorageItem('goalType') === '2' &&
			item.goalKeyId === highlightGoalId
		) {
			return 'newly-highlighted';
		} else {
			return '';
		}
	};

	const expendKeyResult = (goal) => {
		if (
			getLocalStorageItem('goalType') &&
			getLocalStorageItem('goalType') === '2' &&
			goal.myGoalsDetails.length > 0 &&
			goal.myGoalsDetails.find((item) => item.goalKeyId === highlightGoalId)
		) {
			return true;
		} else {
			return false;
		}
	};

	const reorder = (list, startIndex, endIndex) => {
		const result = Array.from(list);
		const [removed] = result.splice(startIndex, 1);
		setHighlightGoalId(removed.goalObjectiveId);

		setTimeout(() => {
			setHighlightGoalId(0);
		}, 3000);
		result.splice(endIndex, 0, removed);
		return result;
	};

	const getItemStyle = (isDragging, draggableStyle) => ({
		// styles we need to apply on draggables
		...draggableStyle,

		...(isDragging && {
			background: 'rgb(235,235,235)',
		}),
	});

	const onDragEnd = (result) => {
		try {
			// dropped outside the list
			if (!result.destination) {
				return;
			} else if (result.source?.index === result.destination?.index) {
				return;
			}

			const items = reorder(myGoalList, result.source.index, result.destination.index);
			const data = items.map((ele, index) => {
				return { goalObjectiveId: ele.goalObjectiveId, sequence: index };
			});
			props.updateSequence(data);
			setMyGoalList(items);
		} catch (e) {}
	};

	return (
		<Fragment>
			{currentUser && (
				<Dialog
					className='search-dialog'
					open={openDialog}
					onClose={handleDialogClose}
					aria-labelledby='responsive-dialog-title'
				>
					<DialogContent>
						<DialogContentText>
							{currentUser ? t('watchingObjective', { name: `${currentUser.firstName} ${currentUser.lastName}` }) : ''}
							<Button autoFocus onClick={handleDialogClose} color='primary'>
								<CancelIcon />
							</Button>
						</DialogContentText>
					</DialogContent>
				</Dialog>
			)}
			{!isNewDashboard && (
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
					isDashboard={isDashboard}
					userDetail={userDetail}
				/>
			)}
			<div className='inner-wrapper' id='custom-scroll'>
				{props.listOkrResult &&
					props.listOkrResult.myGoalOkrResponses &&
					props.listOkrResult.myGoalOkrResponses.length > 0 &&
					myGoalList &&
					myGoalList.length > 0 &&
					!isDashboard && (
						<div className='okr-listing-top abcd'>
							<div className='okr-listing-head'>
								<List component='ul'>
									<ListItem className='okr-col1'>
										<Typography variant='body2'>{t('objectivesLabel')}</Typography>
									</ListItem>
									<ListItem className='okr-col2'>
										<Typography
											variant='body2'
											className={
												sortingColumn === 'noOfContributor'
													? `sorting-txt sortTitle ${sortOrder}`
													: 'sorting-txt sortTitle asc'
											}
											onClick={(e) => sortGoalList(e, 'noOfContributor')}
										>
											<span className='sortable-label'>{t('contributorsLabel')}</span>
											<SortIcon />
										</Typography>
									</ListItem>
									<ListItem className='okr-col3'>
										<Typography
											variant='body2'
											className={
												sortingColumn === 'dueDate' ? `sorting-txt sortTitle ${sortOrder}` : 'sorting-txt sortTitle asc'
											}
											onClick={(e) => sortGoalList(e, 'dueDate')}
										>
											<span className='sortable-label'>{t('dueDate')}</span>
											<SortIcon />
										</Typography>
									</ListItem>
									<ListItem className='okr-col4'>
										<Typography
											variant='body2'
											className={
												sortingColumn === 'score' ? `sorting-txt sortTitle ${sortOrder}` : 'sorting-txt sortTitle asc'
											}
											onClick={(e) => sortGoalList(e, 'score')}
										>
											<span className='sortable-label'>{t('progress')}</span>
											<SortIcon />
										</Typography>
									</ListItem>
								</List>
							</div>
						</div>
					)}

				{isDashboard &&
					!currentUser &&
					props.listOkrResult &&
					props.listOkrResult.myGoalOkrResponses &&
					props.listOkrResult.myGoalOkrResponses.length > 0 && (
						<Fragment>
							<Dashboard
								{...props}
								setClearDashboardFilter={setClearDashboardFilter}
								clearDashboardFilter={clearDashboardFilter}
								listOkrResult={dashboardDetails}
								listOkrStatusResult={props.listOkrStatusResult}
								filterMyGoalsHandler={filterMyGoalsHandler}
								updateCheckedOption={updateCheckedOption}
								onSliceClick={(item) => {
									setIsClicked(item.id);
								}}
								filterCleared={filterCleared}
								isParentClicked={isClicked}
							/>
							<MainHeaderView
								{...props}
								isDashboard={isDashboard}
								currentUser={currentUser}
								filterList={filterList}
								clearAllFilter={clearAllFilter}
								uncheckFilterCondition={uncheckFilterCondition}
								filterCondition={filterCondition}
								expandAllObjective={expandAllObjective}
								expandAll={expandAll}
								clearFilter={clearFilter}
								isClicked={isClicked}
							/>
							<div className='okr-listing-top'>
								<div className='okr-listing-head'>
									<List component='ul'>
										<ListItem className='okr-col1'>
											<Typography variant='body2'>{t('objectivesLabel')}</Typography>
										</ListItem>
										<ListItem className='okr-col2'>
											<Typography
												variant='body2'
												className={
													sortingColumn === 'noOfContributor'
														? `sorting-txt sortTitle ${sortOrder}`
														: 'sorting-txt sortTitle asc'
												}
												onClick={(e) => sortGoalList(e, 'noOfContributor')}
											>
												<span className='sortable-label'>{t('contributorsLabel')}</span>
												<SortIcon />
											</Typography>
										</ListItem>
										<ListItem className='okr-col3'>
											<Typography
												variant='body2'
												className={
													sortingColumn === 'dueDate'
														? `sorting-txt sortTitle ${sortOrder}`
														: 'sorting-txt sortTitle asc'
												}
												onClick={(e) => sortGoalList(e, 'dueDate')}
											>
												<span className='sortable-label'>{t('dueDate')}</span>
												<SortIcon />
											</Typography>
										</ListItem>
										<ListItem className='okr-col4'>
											<Typography
												variant='body2'
												className={
													sortingColumn === 'score' ? `sorting-txt sortTitle ${sortOrder}` : 'sorting-txt sortTitle asc'
												}
												onClick={(e) => sortGoalList(e, 'score')}
											>
												<span className='sortable-label'>{t('progress')}</span>
												<SortIcon />
											</Typography>
										</ListItem>
									</List>
								</div>
							</div>
						</Fragment>
					)}
				{props.listOkrResult &&
				props.listOkrResult.myGoalOkrResponses &&
				props.listOkrResult.myGoalOkrResponses.length > 0 ? (
					<DragDropContext onDragEnd={onDragEnd}>
						<Droppable droppableId='list'>
							{(provided) => (
								<div ref={provided.innerRef} {...provided.droppableProps}>
									<div className='my-goal-content-area'>
										{myGoalList && myGoalList.length > 0 ? (
											myGoalList.map((okr, index) => (
												<Draggable
													key={okr.goalObjectiveId}
													draggableId={`draggable_${okr.goalObjectiveId}`}
													index={index}
													isDragDisabled={
														currentUser || Boolean(isClicked) || Boolean(clearDashboardFilter) ? true : false
													}
												>
													{(provided, snapshot) => (
														<div
															ref={provided.innerRef}
															{...provided.draggableProps}
															{...provided.dragHandleProps}
															className={
																(maxObjectiveId && okr.goalObjectiveId > maxObjectiveId) ||
																highlightGoalId === okr.goalObjectiveId
																	? 'newly-highlighted okr-listing-content'
																	: 'okr-listing-content'
															}
															key={`okr${okr.goalObjectiveId}`}
															id={`myGoal${okr.goalObjectiveId}`}
															onClick={(e) => handleChange(e, okr)}
															style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
														>
															<div className={okr.expand ? 'okr-listing-inner active-okr-list' : 'okr-listing-inner'}>
																<List component='ul'>
																	<GoalList
																		okr={okr}
																		handleChange={handleChange}
																		{...props}
																		currentUser={currentUser}
																	/>
																	<ListItem className='okr-col2'>
																		<div className='contributors'>
																			<Contributors
																				type='list'
																				owner={true}
																				showList={true}
																				okr={okr}
																				contributors={okr.contributors}
																			/>
																			{!isNewDashboard &&
																				!props.listOkrResult.isLocked &&
																				isModulePermission(1, 'MyGoal', 'Assign a contributor') &&
																				!currentUser &&
																				!okr.isPrivate &&
																				!isNewDashboard && (
																					<Button
																						className='add-btn2'
																						onClick={(e) =>
																							openAddKeyResult(e, true, okr, 'assignOkr', 'okr', okr.goalObjectiveId)
																						}
																					>
																						<AddIconSvg />
																					</Button>
																				)}
																		</div>
																	</ListItem>
																	<ListItem className='okr-col3'>
																		<Typography>{getMonthDate(okr.dueDate)}</Typography>
																		<Typography variant='body2'>
																			{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}
																		</Typography>
																	</ListItem>
																	<ListItem className='okr-col4'>
																		<OkrProgress
																			type='okr'
																			id={okr.goalObjectiveId}
																			okr={okr}
																			value={okr.score}
																			updateObjectiveSlider={updateObjectiveSlider}
																			dueDate={okr.dueDate}
																			currentUser={currentUser}
																			isNewDashboard={isNewDashboard}
																			{...props}
																		/>
																		<div className='feedback-menu'>
																			<Feedback
																				type='okr'
																				objId={okr.goalObjectiveId}
																				objective={okr}
																				{...props}
																				currentUser={currentUser}
																				userDetail={userDetail}
																				handleDeleteObjective={handleDeleteObjective}
																				openAddKeyResult={openAddKeyResult}
																				isLocked={props.listOkrResult.isLocked}
																				isAnyFeedback={okr.isAnyFeedback}
																				isNewDashboard={isNewDashboard}
																			/>
																		</div>
																	</ListItem>
																</List>
																<Collapse className='okr-keys-listing' in={okr.expand || expendKeyResult(okr)}>
																	{okr.myGoalsDetails.map((item) => (
																		<List
																			key={`krDesc${item.goalKeyId}`}
																			className={highlightKeyResult(item)}
																			id={`myGoal${item.goalKeyId}`}
																		>
																			<GoalKeys item={item} {...props} />
																			<ListItem className={`okr-col2`}>
																				<div className='contributors'>
																					<Contributors
																						okr={okr}
																						showList={true}
																						type='key'
																						contributors={item.contributors}
																					/>
																					{!isNewDashboard &&
																						!props.listOkrResult.isLocked &&
																						!okr.isPrivate &&
																						isModulePermission(1, 'MyGoal', 'Assign a contributor') &&
																						!currentUser && (
																							<Button
																								className='add-btn2'
																								onClick={(e) =>
																									openAddKeyResult(e, true, okr, 'assignKr', 'kr', item.goalKeyId)
																								}
																							>
																								<AddIconSvg />
																							</Button>
																						)}
																				</div>
																			</ListItem>
																			<ListItem className='okr-col3'>
																				<Typography>{getMonthDate(item.dueDate)}</Typography>
																			</ListItem>
																			<ListItem className='okr-col4'>
																				<div className='okr-progress'>
																					<button>
																						<OkrProgress
																							type='kr'
																							id={item.goalKeyId}
																							okr={okr}
																							okrKeyDetail={item}
																							value={item.score}
																							updateObjectiveSlider={updateObjectiveSlider}
																							{...props}
																							dueDate={item.dueDate}
																							currentUser={currentUser}
																							isScoreLocked={props.listOkrResult && props.listOkrResult.isScoreLocked}
																						/>
																					</button>
																				</div>
																				<div className='feedback-menu'>
																					<Feedback
																						type='kr'
																						objId={item.goalKeyId}
																						objective={okr}
																						{...props}
																						isAnyFeedback={item.isAnyFeedback}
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
																	{!props.listOkrResult.isLocked &&
																		!currentUser &&
																		!isNewDashboard &&
																		isModulePermission(1, 'MyGoal', 'Create KR') && (
																			<div className='add-kr-btn'>
																				<Button
																					className='add-btn2'
																					onClick={(e) => openAddKeyResult(e, true, okr, 'addKey')}
																				>
																					<AddIconSvg />
																				</Button>
																				<Link onClick={(e) => openAddKeyResult(e, true, okr, 'addKey')}>
																					{t('addKeyResult')}
																				</Link>
																			</div>
																		)}
																</Collapse>
															</div>
														</div>
													)}
												</Draggable>
											))
										) : (
											<NoDataFound loader={false} />
										)}
									</div>
								</div>
							)}
						</Droppable>
					</DragDropContext>
				) : props.listOkrSuccess === 'success' ? (
					<div className='welcome-content'>
						{currentUser ? (
							<div align='center'>
								<AnimatedIcon
									className=''
									width='516'
									type='image/svg+xml'
									alt='WelcomeImage'
									imagePath={WelcomeImage}
								/>
								<Typography variant='h2'>{t('usersGoalNoDataMsg1')}</Typography>
								<Typography>{t('usersGoalNoDataMsg2')}</Typography>
							</div>
						) : (
							<div align='center'>
								<AnimatedIcon
									className=''
									width='516'
									type='image/svg+xml'
									alt='WelcomeImage'
									imagePath={WelcomeImage}
								/>
								<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
								<Typography>{t('myGoalNoDataMsg2')}</Typography>
							</div>
						)}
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
