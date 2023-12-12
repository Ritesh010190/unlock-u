import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
// import { OKRButton } from '../../../Common/OKRButton';
// import { DeleteIcon } from '../../../../config/svg/CommonSvg';
// import { CheckedIcon, BorderCheckboxIcon } from '../../../../config/svg/formElementIcons';
// import { CancelIcon, TickIcon } from '../../../../config/svg/Action';
// import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../images/no-found-notes.svg';
import AlertDialog from '../../../Common/Dialog';
import {
	getCurrentUserDetails,
	// getTime,
	// GAevent,
	// isTrialVersion,
	getUserDetails,
	formatOneOnOneRequestDate,
	getPriorityName,
	checkUnSavePopUpVisible,
	getGlobalTaskListDueDate,
	checkIsInitialListCall,
} from '../../../../config/utils';
// import { AddText } from '../AddText';
// import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../../services/StorageService';
import { Enums } from '../../../../config/enums';
import { CreateTask } from '../../../GlobalTask/CreateTask';
import '../../../../styles/pages/drawer/krTaskDrawer.scss';
import {
	completedGlobalTask,
	deleteGlobalTask,
	fetchGlobalTaskPending,
	getAllGlobalTask,
	getAllGlobalTaskDirect,
	getRecentAssignee,
} from '../../../../action/globalTask';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { TaskList } from '../../../GlobalTask/TaskList';
import LinearLoader from '../../../Common/Loader';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import { updateTask } from '../../../../action/myGoal';
import { useSnackbar } from 'notistack';

export const Tasks: React.FC<any> = (props) => {
	const {
		// 	setIsCfrUpdated,
		// getTasks,
		type,
		okr,
		kr,
		tabSelected,
		taskStatus,
		// tasks,
		// 	setTaskCount,
		// 	setLoader,
		// 	postNewTask,
		showApiMsgs,
		// 	taskCount,
		setIsTaskEdited,
		// 	isTaskEdited,
		// 	isPastCycle,
		// 	setUnsavedCfrProps,
		// 	setHideBox,
		// 	hideBox,
	} = props;
	const { t } = useTranslation();
	// const [openDeleteDialog, setOpenDeleteDialog] = React.useState<boolean>(false);
	// const [deleteSelected, setDeleteSelected] = React.useState<any>({});
	// const [allTasks, setAllTasks] = React.useState<any>([]);
	// const [taskText, setTaskText] = React.useState<string>('');
	// const currentUser = getCurrentUserDetails();

	// React.useEffect(() => {
	// 	if (isTaskEdited) {
	// 		setTaskText('');
	// 	}
	// }, [taskText]);

	// const handleListClick = (e: any) => {
	// 	setUnsavedCfrProps({ open: true, event: null, source: '' });
	// };

	// React.useEffect(() => {
	// 	return () => {
	// 		props.resetTasks();
	// 	};
	// }, []);

	// React.useEffect(() => {
	// 	if (hideBox) {
	// 		setHideBox(false);
	// 		const tasksCopy = [...allTasks];
	// 		let selectedIndex: number = tasksCopy.findIndex((item: any) => item.isEditMode);
	// 		if (selectedIndex > -1) {
	// 			tasksCopy[selectedIndex].taskName = tasksCopy[selectedIndex].history;
	// 			tasksCopy[selectedIndex].isEditMode = false;
	// 			tasksCopy[selectedIndex].openEditMode = false;
	// 			tasksCopy.map((task: any) => {
	// 				task.disabled = false;
	// 			});
	// 			setAllTasks(tasksCopy);
	// 		}
	// 		setIsTaskEdited(false);
	// 	}
	// }, [hideBox]);

	// React.useEffect(() => {
	// 	if (tabSelected === 2 && taskStatus !== 'success') {
	// 		getAllTask();
	// 	}
	// }, [tabSelected]);

	// React.useEffect(() => {
	// 	if (taskStatus === 'pending') {
	// 		setLoader(true);
	// 	} else {
	// 		setLoader(false);
	// 	}
	// }, [taskStatus]);

	// React.useEffect(() => {
	// 	if (tasks && tasks.length) {
	// 		setTaskCount({
	// 			...taskCount,
	// 			totalTask: tasks.length,
	// 			taskCompleted: tasks.filter((item: any) => item.isCompleted).length,
	// 		});
	// 		let addHisotryKey = tasks.map((item: any) => {
	// 			return {
	// 				...item,
	// 				history: item.taskName,
	// 			};
	// 		});
	// 		setAllTasks(addHisotryKey);
	// 		setIsTaskEdited(false);
	// 	} else if (!tasks && taskStatus === 'success') {
	// 		setTaskCount({
	// 			...taskCount,
	// 			totalTask: 0,
	// 			taskCompleted: 0,
	// 		});
	// 		setAllTasks([]);
	// 		setIsTaskEdited(false);
	// 	}
	// }, [tasks]);

	// const handleCancelTask = () => {
	// 	setTaskText('');
	// 	setIsTaskEdited(false);
	// };

	// const handleCompleteTask = async (e: any, task: any) => {
	// 	const currentTasks = [...allTasks];
	// 	const { checked } = e.target;

	// 	let updateTask = currentTasks.map((item: any) => {
	// 		if (item.taskId === task.taskId) {
	// 			return {
	// 				...item,
	// 				isCompleted: checked,
	// 				isUpdatingMode: true,
	// 			};
	// 		} else {
	// 			return {
	// 				...item,
	// 			};
	// 		}
	// 	});

	// 	let postData = { taskId: task.taskId, isCompleted: checked };
	// 	setLoader(true);
	// 	setAllTasks(updateTask);
	// 	const taskCompleteResponse = await props.taskCompleted(postData);
	// 	if (Boolean(taskCompleteResponse) && taskCompleteResponse.data.status === 200) {
	// 		showApiMsgs(t('taskUpdate'), 'success');
	// 		setIsCfrUpdated(true);
	// 		getAllTask();
	// 	}
	// };

	// const canEditOrModify = () => {
	// 	if (currentUser) {
	// 		return false;
	// 	}
	// 	return true;
	// };
	// const handleTaskUpdate = async (task: any) => {
	// 	let tasksCopy = [...allTasks];
	// 	let data = {
	// 		taskId: task.taskId,
	// 		taskName: task?.taskName.trim(),
	// 		taskType: 1,
	// 		goalId: type === 1 ? okr.goalObjectiveId : kr.goalKeyId,
	// 		dueDate: kr.dueDate,
	// 	};
	// 	setLoader(true);
	// 	let updateTaskResponse = await props.updateTask(data);
	// 	if (Boolean(updateTaskResponse) && updateTaskResponse.data.status === 200) {
	// 		showApiMsgs(t('taskUpdate'), 'success');
	// 		getAllTask();
	// 		let updateTask = tasksCopy.map((item: any) => {
	// 			if (item.taskId === task.taskId) {
	// 				item.isEditMode = false;
	// 			}
	// 			return item;
	// 		});
	// 		setAllTasks(updateTask);
	// 	} else {
	// 		const responseAPI = updateTaskResponse.data.messageList;
	// 		const keys = Object.keys(responseAPI);
	// 		const messages = keys.map((item) => responseAPI[item]);
	// 		showApiMsgs(`${messages} `, 'error');
	// 		setLoader(false);
	// 	}
	// };

	// const handleTaskOnEnter = (e: any, task: any) => {
	// 	if (e.keyCode === 13 && task && task.taskName.trim() !== '') {
	// 		handleTaskUpdate(task);
	// 	}
	// };

	// const handleTaskChange = (e: any, index: number) => {
	// 	const tasksCopy = [...allTasks];
	// 	const { value } = e.target;
	// 	tasksCopy[index].taskName = value;
	// 	tasksCopy[index].isEditMode = true;
	// 	tasksCopy.map((task: any) => {
	// 		if (!task.isEditMode) {
	// 			task.disabled = true;
	// 		}
	// 	});
	// 	setAllTasks(tasksCopy);
	// 	setIsTaskEdited(true);
	// };

	// const handleCancelUpdate = (e: any, index: number) => {
	// 	const tasksCopy = [...allTasks];
	// 	tasksCopy[index].taskName = tasksCopy[index].history;
	// 	tasksCopy[index].isEditMode = false;
	// 	tasksCopy[index].openEditMode = false;
	// 	tasksCopy.map((task: any) => {
	// 		task.disabled = false;
	// 	});
	// 	setAllTasks(tasksCopy);
	// 	setIsTaskEdited(false);
	// };

	// const handleAddNewTask = async () => {
	// 	let newTask = {
	// 		goalTypeId: type,
	// 		goalId: type === 1 ? okr.goalObjectiveId : kr.goalKeyId,
	// 		taskName: taskText,
	// 		isCompleted: false,
	// 		taskType: 1,
	// 		dueDate: kr.dueDate,
	// 	};
	// 	setLoader(true);
	// 	const response = await postNewTask(newTask);
	// 	if (Boolean(response) && response.data.status === 200) {
	// 		isTrialVersion() && GAevent('TasksSubmit', 'Clicked tick in Tasks to submit', 'Clicked on tick');
	// 		showApiMsgs(t('taskAdded'), 'success');
	// 		setTaskText('');
	// 		getAllTask();
	// 		setIsCfrUpdated(true);
	// 	} else {
	// 		const responseAPI = response.data.messageList;
	// 		const keys = Object.keys(responseAPI);
	// 		const messages = keys.map((item) => responseAPI[item]);
	// 		showApiMsgs(`${messages} `, 'error');
	// 		setLoader(false);
	// 	}
	// };

	// const handleDialogCancelClick = (e: any, type: any) => {
	// 	e.preventDefault();
	// 	if (type === 2) {
	// 		handleConfirmClick();
	// 	}
	// 	setOpenDeleteDialog(!openDeleteDialog);
	// };

	// const handleConfirmClick = async () => {
	// 	let data = `taskId=${deleteSelected.taskId}`;
	// 	setLoader(true);
	// 	const deleteTaskResponse = await props.deleteTask(data);
	// 	if (Boolean(deleteTaskResponse) && deleteTaskResponse.data.status === 200) {
	// 		setDeleteSelected({});
	// 		setIsCfrUpdated(true);
	// 		setOpenDeleteDialog(!openDeleteDialog);
	// 		showApiMsgs(t('taskDeleted'), 'success');
	// 		getAllTask();
	// 	} else {
	// 		showApiMsgs(t('someErrorOccurred'), 'error');
	// 	}
	// };

	// const getAllTask = () => {
	// 	let data = {};
	// 	if (type === 1) {
	// 		data = `goalId=${okr.goalObjectiveId}&goalTypeId=${type}`;
	// 	} else if (type === 2) {
	// 		data = `goalId=${kr.goalKeyId}&goalTypeId=${type}`;
	// 	}
	// 	getTasks(data);
	// };

	// const handleDeleteTask = (e: any, task: any) => {
	// 	setDeleteSelected(task);
	// 	setOpenDeleteDialog(!openDeleteDialog);
	// };

	// const handleEditMode = (e: any, index: number) => {
	// 	const tasksCopy = [...allTasks];
	// 	if (!tasksCopy[index].isCompleted) {
	// 		tasksCopy[index].openEditMode = true;
	// 		setAllTasks(tasksCopy);
	// 	}
	// };

	// const handleBlurTask = (e: any, index: any) => {
	// 	const tasksCopy = [...allTasks];
	// 	if (tasksCopy[index].openEditMode && !tasksCopy[index].isEditMode) {
	// 		tasksCopy[index].openEditMode = false;
	// 	}
	// 	setAllTasks(tasksCopy);
	// };

	// const handleEnterClick = (e: any) => {
	// 	if (e.keyCode === 13 && taskText !== '') {
	// 		handleAddNewTask();
	// 	}
	// };

	/**
	 * New Implementation of Task start here
	 */
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 60);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 120);
	const { globalTaskListResponse, globalTaskListStatus, isCreateLinkPopupEnable, createLinkPopupDetail } = useSelector(
		(state: any) => state.globalTaskReducer
	);
	const defaultFormDetails = {
		taskName: '',
		priority: Enums.ONE,
		taskDueDate: null,
		assignedTo: Enums.ZERO,
		userDetails: null,
		goalTypeId: Enums.ZERO,
		goalId: Enums.ZERO,
		linkedKRDetails: null,
		taskLinks: [],
		isCheckedInLinked: false,
	};
	const defaultTaskListRequest = {
		isMyTask: true,
		isCompleted: false,
		pageSize: Enums.TEN,
		pageIndex: Enums.ONE,
		order: '',
		sortingText: '',
		finder: [],
		taskFilter: {
			dueDate: [],
			taskType: [],
			priority: [],
		},
		startDate: null,
		endDate: null,
		taskGroupById: Enums.ZERO,
		taskGroupByType: Enums.ONE,
		moduleId: Enums.ONE,
		employeeId: Enums.ZERO,
		moduleItemKeyId: Enums.ZERO,
		krParentId: Enums.ZERO,
	};
	const staticFilterObj = {
		isCompleted: false,
		taskGroupByType: Enums.ONE,
		sortingText: '',
		order: '',
	};
	const ref = useRef<any>(null);
	const userDetail: any = getUserDetails();
	const currentUser = getCurrentUserDetails();
	const [formDetails, setFormDetails] = useState<any>(defaultFormDetails);
	const [loader, setLoader] = useState(false);
	const [isLaunchFormEdited, setIsLaunchFormEdited] = useState<any>(false);
	const [allTaskList, setAllTaskList] = useState<any>(null);
	const [defaultRecentUserList, setDefaultRecentUserList] = useState<any>([]);
	const [isCreateLinkPopupOpen, setIsCreateLinkPopupOpen] = useState<boolean>(false);
	const [completedTaskCount, setCompletedTaskCount] = useState<number>(0);
	const [toDoTaskCount, setToDoTaskCount] = useState<number>(0);
	const [modalProps, setModalProps] = useState<any>({ open: false, type: '', message: '', details: '' });
	// List Related States
	const [globalTaskRequest, setGlobalTaskRequest] = useState<any>(defaultTaskListRequest);
	const [filterDetails, setFilterDetails] = useState<any>(staticFilterObj);
	const [pageIndexVal, setPageIndex] = useState<number>(1);
	const [tabSelectedVal, setTabSelectedVal] = useState(1);
	const [showLoadMore, setShowLoadMore] = useState(false);
	const [searchTextArray, setSearchTextArray] = useState<string>('');
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [isDateRangeChanged, setIsDateRangeChanged] = useState<boolean>(false);
	const [selectedFilterDateRange, setSelectedFilterDateRange] = useState<any>(null);
	const [openGroupByTask, setOpenGroupByTask] = useState<any>({ taskExpand: false, taskGroupById: 0 });
	const [openDeleteDialog, setOpenDeleteDialog] = useState<any>({ open: false, details: null });
	const [taskGroupByList, setTaskGroupByList] = useState<any>(null);
	const [dueDateError, setDueDateError] = useState<any>(null);

	useEffect(() => {
		setIsTaskEdited(isLaunchFormEdited);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isLaunchFormEdited]);
	useEffect(() => {
		if (tabSelected === 2 && taskStatus !== 'success') {
			dispatch(fetchGlobalTaskPending());
			getAllTask(defaultTaskListRequest);
			resetTabDetails(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [tabSelected]);
	useEffect(() => {
		window.scrollTo(0, 0);
		getRecentSearchesList();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	useEffect(() => {
		if (globalTaskListStatus) {
			renderTaskListDetails(globalTaskListResponse, null);
			setLoader(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [globalTaskListStatus, globalTaskListResponse]);
	// useEffect(() => {
	// 	setLoader(true);
	// 	setPageIndex(1);
	// 	const data = {
	// 		...globalTaskRequest,
	// 		pageIndex: 1,
	// 		isMyTask: getMyTaskDetails(),
	// 		finder: searchTextArray && searchTextArray?.trim() !== '' ? [searchTextArray] : [],
	// 	};
	// 	setGlobalTaskRequest(data);
	// 	getAllTask(data);
	// 	// dispatch(getAllGlobalTask(data, false));
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [searchTextArray]);
	useEffect(() => {
		document.addEventListener('click', handleCheckUnSaveData, true);
		return () => {
			document.removeEventListener('click', handleCheckUnSaveData, true);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isLaunchFormEdited, isCreateLinkPopupOpen]);

	const handleCheckUnSaveData = (event: any) => {
		// if (ref3?.current?.contains(event?.target)) {
		// 	//
		// } else {
		const id = createLinkPopupDetail ? document.getElementById(createLinkPopupDetail) : null;
		const id2 = document.getElementById('taskLinkTextPopup');
		const class1 = document.getElementsByClassName('ck-body-wrapper');
		if (
			ref.current &&
			!ref.current?.contains(event.target) &&
			checkUnSavePopUpVisible(event) &&
			isLaunchFormEdited &&
			!id?.contains(event.target) &&
			!id2?.contains(event.target) &&
			!(class1.length > 0 && class1[0].contains(event.target))
		) {
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target)) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({
					open: true,
					type: 'unSaveChange',
					message: t('unSavedItemAlert'),
					details: null,
					event: event,
				});
			}
		} else {
		}
		// }
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps?.type === 'unSaveChange') {
				await setIsLaunchFormEdited(false);
				const { target } = modalProps?.event || {};
				if (target) {
					const clonedNativeEvent = document.createEvent('HTMLEvents');
					clonedNativeEvent.initEvent('click', true, false);
					target.dispatchEvent(clonedNativeEvent);
				}
				resetTabDetails(false);
				setModalProps({ open: false, type: '', message: '', details: '' });
			}
		} else {
			setModalProps({ open: false, type: '', message: '', details: '' });
		}
	};
	const isPeopleView = () => {
		const currentRoute = props?.currentRoute && props?.currentRoute?.includes('people-view') ? true : false;
		return currentRoute && currentUser?.employeeId;
	};

	const getAllTask = (data: any) => {
		let requestPayload = { ...data };
		if (type === 1) {
			// data = `goalId=${okr.goalObjectiveId}&goalTypeId=${type}`;
			requestPayload = {
				...requestPayload,
				moduleItemKeyId: okr.goalObjectiveId,
				krParentId: okr?.importedId || Enums.ZERO,
				employeeId: props?.okr?.teamId
					? userDetail?.employeeId || Enums.ZERO
					: isPeopleView()
					? currentUser?.employeeId || Enums.ZERO
					: Enums.ZERO,
			};
		} else if (type === 2) {
			// data = `goalId=${kr.goalKeyId}&goalTypeId=${type}`;
			requestPayload = {
				...requestPayload,
				moduleItemKeyId: kr.goalKeyId,
				krParentId: kr?.importedId || Enums.ZERO,
				employeeId: props?.kr?.teamId
					? userDetail?.employeeId || Enums.ZERO
					: isPeopleView()
					? currentUser?.employeeId || Enums.ZERO
					: Enums.ZERO,
			};
		}
		// getTasks(data);
		setGlobalTaskRequest(requestPayload);
		dispatch(getAllGlobalTask(requestPayload, false));
	};

	const getRecentAssigneeList = async (requestParam: any) => {
		try {
			const response: any = await dispatch(getRecentAssignee(requestParam));
			if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
				const { entityList } = response?.data || {};
				setDefaultRecentUserList(entityList && entityList.length ? entityList : []);
			} else {
				setDefaultRecentUserList([]);
			}
		} catch (error) {
			console.error(error);
			setDefaultRecentUserList([]);
		}
	};
	const resetTabDetails = (resetType: boolean) => {
		setFormDetails(defaultFormDetails);
		setIsLaunchFormEdited(false);
		if (resetType) {
			setFilterDetails({ staticFilterObj, taskGroupByType: Enums.ZERO });
			// setPageIndex(1);
			// const data = { ...defaultTaskListRequest, isMyTask: true, taskGroupByType: Enums.ZERO };
			// setGlobalTaskRequest(data);
			// getAllTask(data || null);
		}
	};
	const renderTaskListDetails = (taskListResp: any, newTask: any) => {
		if (taskListResp?.status === Enums.STATUS_SUCCESS) {
			const { pagingInfo, entity } = taskListResp || {};
			const { totalPages = 1, pageIndex = 0 } = pagingInfo || {};
			const { completedCount, toDoCount, taskListings, taskGroupByResponses } = entity || {};
			setCompletedTaskCount(completedCount || Enums.ZERO);
			setToDoTaskCount(toDoCount || Enums.ZERO);
			if (taskGroupByResponses && taskGroupByResponses.length) {
				setTaskGroupByList(taskGroupByResponses);
			} else {
				setTaskGroupByList([]);
			}
			const updatedTaskListingsData =
				taskListings && taskListings.length
					? taskListings?.filter((rec: any) => rec.taskId !== newTask?.taskId)
					: taskListings;
			const newTaskList = newTask ? [newTask, ...updatedTaskListingsData] : updatedTaskListingsData || [];

			const updatedTaskListings =
				newTaskList && newTaskList.length
					? newTaskList.map((rec: any) => ({
							...rec,
							momentDueDate: rec?.dueDate ? moment(new Date(rec?.dueDate)) : null,
							historyDate: rec?.dueDate,
							history: rec.taskName,
					  }))
					: [];

			if (totalPages > Enums.ONE && totalPages > pageIndex) {
				setShowLoadMore(true);
			} else {
				setShowLoadMore(false);
			}

			if (pageIndex === Enums.ZERO || pageIndex === Enums.ONE) {
				setAllTaskList(updatedTaskListings || []);
			} else {
				if (allTaskList && allTaskList.length) {
					const fullList = [...allTaskList, ...updatedTaskListings];
					let filterData: any[] = [];
					fullList?.forEach((rec: any) => {
						const sf = filterData?.find((it: any) => it?.taskId === rec?.taskId);
						if (!sf) {
							filterData.push({ ...rec });
						}
					});
					setAllTaskList(filterData);
				} else {
					setAllTaskList([...updatedTaskListings]);
				}
			}
		} else {
			setCompletedTaskCount(Enums.ZERO);
			setToDoTaskCount(Enums.ZERO);
			setShowLoadMore(false);
			setTaskGroupByList(null);
			setAllTaskList(null);
		}
	};
	const getAllTaskCallBack = async (entity: any) => {
		setPageIndex(1);
		const data = { ...globalTaskRequest, taskGroupByType: Enums.ZERO };
		setGlobalTaskRequest(data);
		let taskListResp: any = await dispatch(getAllGlobalTaskDirect(data));
		if (taskListResp && taskListResp?.data) {
			renderTaskListDetails(taskListResp?.data, entity || null);
		}
		//  else {
		// 	resetTabDetails(false);
		// if (allTaskList && allTaskList.length) {
		// 	entity ? setAllTaskList([entity, ...allTaskList]) : setAllTaskList([...allTaskList]);
		// } else {
		// 	entity ? setAllTaskList([entity]) : setAllTaskList([]);
		// }
		// }
	};
	const getRecentSearchesList = () => {
		try {
			if (kr && kr?.goalKeyId) {
				let data = `goalKeyId=${kr?.goalKeyId || Enums.ZERO}`;
				getRecentAssigneeList(data);
			}
		} catch (error) {
			console.error(error);
		}
	};
	/**
	 * Task List Related
	 */
	const callUpdateTaskDetailsAPI = async (task: any, updateType = '') => {
		// let tasksCopy = [...allTaskList];
		setDueDateError(null);
		let data: any = {
			taskId: task.taskId,
			taskName: task?.taskName.trim(),
			taskType: Enums.ONE,
			goalId: updateType === 'RemoveKR' ? 0 : type === 1 ? okr.goalObjectiveId : kr.goalKeyId,
			goalTypeId: updateType === 'RemoveKR' ? 0 : type || Enums.ZERO,
			dueDate: task?.dueDate ? formatOneOnOneRequestDate(task?.dueDate) : null,
			priority: task?.priorityId || Enums.ONE,
			isCompleted: task?.isCompleted || false,
			assignedTo: task?.assignedTo?.employeeId || Enums.ZERO,
			isCheckedInLinked: task?.isCheckedInLinked || false,
		};

		if (task.link) {
			let formTaskLink: any[] = [];
			task.link.forEach((linkArray: any) => {
				formTaskLink.push(linkArray.link);
			});
			data.link = formTaskLink;
		}
		setLoader(true);
		let updateTaskResponse: any = await dispatch(updateTask(data));
		if (Boolean(updateTaskResponse) && updateTaskResponse?.data?.status === 200) {
			const responseAPI = updateTaskResponse?.data?.messageList;
			const keys = responseAPI ? Object.keys(responseAPI) : [];
			const messages = keys && keys?.length ? keys.map((item) => responseAPI[item]) : '';
			let msg = null;
			if (updateType === 'RemoveKR') {
				msg = t('taskToastMessage');
			} else if (updateType === 'DueDateChanged' || updateType === 'CheckInUnlink') {
				msg = t('taskUpdatedToastMessage');
			}
			if (msg) {
				enqueueSnackbar(msg, {
					variant: 'success',
					autoHideDuration: 3000,
				});
			}

			// getAllTask(globalTaskRequest);
			// let updateTask = tasksCopy.map((item: any) => {
			// 	if (item.taskId === task.taskId) {
			// 		item.isEditMode = false;
			// 	}
			// 	return item;
			// });
			// setAllTaskList(updateTask);
			const { entity } = updateTaskResponse?.data || {};
			if (entity) {
				// const data = { ...globalTaskRequest };
				//dispatch(getAllGlobalTask(data, false));
				const updatedRecord = {
					...entity,
					momentDueDate: entity?.dueDate ? moment(new Date(entity?.dueDate)) : null,
					historyDate: entity?.dueDate || null,
					history: entity.taskName || '',
				};
				let tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
				tasksCopy = tasksCopy.map((taskVal: any) => {
					if (taskVal.taskId === updatedRecord.taskId) {
						taskVal = updatedRecord;
						taskVal.isEditMode = false;
					}
					return taskVal;
				});

				setAllTaskList([...tasksCopy]);
			}
			getRecentSearchesList();
			setLoader(false);
		} else {
			const responseAPI = updateTaskResponse.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages} `, 'error');
			setLoader(false);
		}
	};
	const getMyTaskDetails = () => {
		return true;
	};
	const handleFilterCompletedOnly = (e: any) => {
		const { checked } = e?.target;
		setLoader(true);
		setPageIndex(1);
		setOpenGroupByTask({ taskExpand: false, taskGroupById: 0 });
		const data = {
			...globalTaskRequest,
			taskGroupById: Enums.ZERO,
			pageIndex: 1,
			isCompleted: checked,
			isMyTask: getMyTaskDetails(),
		};
		setGlobalTaskRequest(data);
		getAllTask(data);
		// dispatch(getAllGlobalTask(data, false));
		setFilterDetails({
			...filterDetails,
			isCompleted: checked,
			// taskGroupByType: Enums.ZERO,
			// sortingText: '',
			// order: '',
		});
	};
	const handleGroupByFilterClick = (taskGroupByType: number) => {
		setLoader(true);
		setPageIndex(1);
		setOpenGroupByTask({ taskExpand: false, taskGroupById: 0 });
		const data = {
			...globalTaskRequest,
			taskGroupById: Enums.ZERO,
			pageIndex: 1,
			taskGroupByType,
			isMyTask: getMyTaskDetails(),
		};
		setGlobalTaskRequest(data);
		getAllTask(data);
		// dispatch(getAllGlobalTask(data, false));
		setFilterDetails({ ...filterDetails, taskGroupByType });
	};
	const handleSortingFilterClick = (sortingText: string, order: string) => {
		setLoader(true);
		setPageIndex(1);
		setOpenGroupByTask({ taskExpand: false, taskGroupById: 0 });
		const data = {
			...globalTaskRequest,
			taskGroupById: Enums.ZERO,
			pageIndex: 1,
			sortingText,
			order,
			isMyTask: getMyTaskDetails(),
		};
		setGlobalTaskRequest(data);
		getAllTask(data);
		// dispatch(getAllGlobalTask(data, false));
		setFilterDetails({ ...filterDetails, sortingText, order });
	};
	const fetchGlobalTask = async (pageIndex: number) => {
		setLoader(true);
		setPageIndex(pageIndex + 1);
		let dateData = {};
		if (selectedFilterDateRange) {
			const startDate = selectedFilterDateRange?.start?._d || new Date();
			const endDate = selectedFilterDateRange?.end?._d || new Date();
			dateData = {
				startDate: formatOneOnOneRequestDate(startDate),
				endDate: formatOneOnOneRequestDate(endDate),
			};
		}
		const data = { ...globalTaskRequest, pageIndex: pageIndex + 1, isMyTask: getMyTaskDetails(), ...dateData };
		setGlobalTaskRequest(data);
		getAllTask(data);
		// dispatch(getAllGlobalTask(data, false));
	};
	const handleTaskNameClick = (e: any, task: any, index: number) => {
		const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
		if (!task.isCompleted) {
			tasksCopy.forEach((taskVal: any) => {
				if (taskVal.taskId === task.taskId) {
					taskVal.openEditMode = true;
					taskVal.isEditMode = true;
				} else {
					taskVal.taskName = taskVal?.history || '';
					taskVal.openEditMode = false;
					taskVal.isEditMode = false;
				}
			});

			setAllTaskList([...tasksCopy]);
		}
	};
	const handleTaskChange = (e: any, index: any, allTasks: any) => {
		const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];

		const { value } = e.target;
		tasksCopy[index].taskName = value;
		tasksCopy[index].isEditMode = true;
		tasksCopy.forEach((task: any) => {
			if (!task.isEditMode) {
				task.disabled = true;
			}
		});

		setAllTaskList([...tasksCopy]);
		setIsTaskEdited(true);
	};

	const handleTaskOnEnterEdit = (e: any, index: number, task: any) => {
		if (e.keyCode === 13 && task && task.taskName.trim() !== '') {
			handleTaskUpdate(task, false, index);
		} else if (e.keyCode === 27) {
			handleEditTaskClose(e, index, task);
		}
	};
	const handleEditTaskClose = (event: any, index: any, task: any) => {
		const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
		tasksCopy[index].taskName = task?.history || '';
		tasksCopy[index].isEditMode = false;
		tasksCopy[index].openEditMode = false;
		tasksCopy.forEach((task: any) => {
			task.disabled = false;
		});
		setAllTaskList([...tasksCopy]);
		setIsTaskEdited(false);
	};
	const handleTaskUpdate = async (taskDetail: any, isTaskDueDateChange: boolean, index: number) => {
		if (taskDetail?.taskName && taskDetail?.taskName.trim() !== '') {
			setLoader(true);
			const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
			tasksCopy[index].isEditMode = false;
			tasksCopy[index].openEditMode = false;
			tasksCopy.forEach((task: any) => {
				task.disabled = false;
			});
			setAllTaskList([...tasksCopy]);

			callUpdateTaskDetailsAPI(taskDetail);
		} else {
			console.log('handleTaskUpdate ===> ', taskDetail);
		}
	};
	const handleTaskLinkChange = (links: any[], task: any) => {
		try {
			const requestPayload = {
				...task,
				link: links,
			};
			let index = allTaskList.findIndex((item: any) => item.taskId === task.taskId);
			const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
			tasksCopy[index].link = links;
			setAllTaskList([...tasksCopy]);
			callUpdateTaskDetailsAPI(requestPayload);
		} catch (error) {
			console.error(error);
		}
	};
	const resetCalendarDate = (isDirect: boolean) => {
		if (isDirect) {
			setSelectedFilterDateRange(null);
			setLoader(true);
			setPageIndex(1);
			const data = {
				...globalTaskRequest,
				pageIndex: 1,
				isMyTask: getMyTaskDetails(),
				startDate: null,
				endDate: null,
			};
			setGlobalTaskRequest(data);
			getAllTask(data);
			// dispatch(getAllGlobalTask(data, false));
		} else {
			setSelectedFilterDateRange(null);
		}
	};
	/**
	 * Task Name Change action end here
	 */
	const updatedSelectedTaskItem = (task: any, keyName: string, keyName2?: string, keyName3?: string) => {
		const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
		tasksCopy.forEach((taskVal: any) => {
			if (taskVal.taskId === task.taskId) {
				if (keyName) {
					taskVal[keyName] = task[keyName];
				}
				if (keyName2) {
					if (keyName2 === 'isAnimated') {
						taskVal[keyName2] = task?.isCompleted;
					} else {
						taskVal[keyName2] = task[keyName2];
					}
					// taskVal[keyName2] = task[keyName2];
				}
				if (keyName3) {
					taskVal[keyName3] = task[keyName3];
				}
			}
		});

		setAllTaskList([...tasksCopy]);
	};

	const handleCheckInSelectionOnEdit = (e: any, isSelected: any, task: any) => {
		try {
			if (task?.dueDate) {
				const requestPayload = {
					...task,
					isCheckedInLinked: isSelected,
				};
				callUpdateTaskDetailsAPI(requestPayload);
				setDueDateError(null);
			} else {
				setDueDateError({ isError: true, itemIndex: task?.taskId });
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handleRemoveCheckInSelectionOnEdit = (e: any, isSelected: any, task: any) => {
		try {
			const requestPayload = {
				...task,
				isCheckedInLinked: isSelected,
			};
			callUpdateTaskDetailsAPI(requestPayload, 'CheckInUnlink');
			setDueDateError(null);
		} catch (error) {
			console.error(error);
		}
	};
	const handlePriorityChangeOnEdit = (e: any, taskType: number, task: any) => {
		try {
			const requestPayload = {
				...task,
				priority: getPriorityName(t, taskType || Enums.ONE),
				priorityId: taskType || Enums.ONE,
			};
			// updatedSelectedTaskItem(requestPayload, 'priority', 'priorityId');
			callUpdateTaskDetailsAPI(requestPayload);
		} catch (error) {
			console.error(error);
		}
	};
	const handleAddTaskDueDateChangeOnEdit = (value: any, range: any, task: any) => {
		try {
			const requestPayload = {
				...task,
				dueDate: value,
				dueDateText: value ? getGlobalTaskListDueDate(new Date(value)) : '',
				overDueText: '',
				isOverDue: false,
			};
			// updatedSelectedTaskItem(requestPayload, 'dueDate', 'dueDateText', 'overDueText', 'isOverDue');
			callUpdateTaskDetailsAPI(requestPayload, 'DueDateChanged');
		} catch (error) {
			console.error(error);
		}
	};
	const handleResetButtonClickOnEdit = (task: any) => {
		const requestPayload = {
			...task,
			dueDate: '',
			dueDateText: '',
			overDueText: '',
			isOverDue: false,
			isCheckedInLinked: false,
		};
		// updatedSelectedTaskItem(requestPayload, 'dueDate', 'dueDateText', 'overDueText', 'isOverDue');
		callUpdateTaskDetailsAPI(requestPayload, 'DueDateChanged');
	};
	const handleKRLinkOnEdit = (e: any, selectedKR: any, task: any) => {
		if (selectedKR && selectedKR?.goalKeyId) {
			const requestPayload = {
				...task,
				goalTypeId: selectedKR?.goalKeyId ? Enums.TWO : Enums.ZERO,
				goalId: selectedKR?.goalKeyId || Enums.ZERO,
				linkedKRDetails: selectedKR,
			};
			updatedSelectedTaskItem(requestPayload, 'goalTypeId', 'goalId', 'linkedKRDetails');
			callUpdateTaskDetailsAPI(requestPayload);
		}
	};
	const handleRemoveKROnEdit = (e: any, task: any) => {
		const requestPayload = {
			...task,
			goalTypeId: Enums.ZERO,
			goalId: Enums.ZERO,
			linkedKRDetails: null,
		};
		updatedSelectedTaskItem(requestPayload, 'goalTypeId', 'goalId', 'linkedKRDetails');
		callUpdateTaskDetailsAPI(requestPayload, 'RemoveKR');
	};
	const onSelectedUserOnEdit = (selectedUser: any, task: any) => {
		if (selectedUser && selectedUser?.employeeId) {
			const requestPayload = { ...task, assignedTo: selectedUser };
			// console.log('onSelectedUserOnEdit ===> ', requestPayload);
			updatedSelectedTaskItem(requestPayload, 'assignedTo');
			callUpdateTaskDetailsAPI(requestPayload);
		}
	};
	const handleRemoveAssigneeOnEdit = (e: any, task: any, isAssigneeSelfRemoved = false) => {
		const requestPayload = { ...task, assignedTo: isAssigneeSelfRemoved ? task?.assignedBy || null : null };
		updatedSelectedTaskItem(requestPayload, 'assignedTo');
		callUpdateTaskDetailsAPI(requestPayload);
	};
	const handleCompleteTaskOnEdit = async (e: any, task: any) => {
		try {
			const { checked } = e.target;
			setLoader(true);
			const updatedTaskDetails = { ...task, isCompleted: checked };
			updatedSelectedTaskItem(updatedTaskDetails, 'isCompleted', 'isAnimated');
			const requestPayload = { taskId: task.taskId, isCompleted: checked };
			const taskCompleteResponse: any = await dispatch(completedGlobalTask(requestPayload));
			if (Boolean(taskCompleteResponse) && taskCompleteResponse.data.status === 200) {
				// const data = { ...globalTaskRequest };
				// dispatch(getAllGlobalTask(data, false));
				setLoader(false);
			} else {
				const responseAPI = taskCompleteResponse?.data?.messageList || {};
				const keys = Object.keys(responseAPI);
				const messages = keys && keys.length ? keys.map((item) => responseAPI[item]) : t('someErrorOccurred');

				showApiMsgs(`${messages} `, 'error');
				setLoader(false);
			}
		} catch (error) {
			showApiMsgs(t('someErrorOccurred'), 'error');
		}
	};
	// const handleCompleteTask = async (e: any, task: any) => {
	// 	const currentTasks = [...allTaskList];
	// 	const { checked } = e.target;
	// 	let updateTask = currentTasks.map((item: any) => {
	// 		if (item.taskId === task.taskId) {
	// 			return {
	// 				...item,
	// 				isCompleted: checked,
	// 				isUpdatingMode: true,
	// 			};
	// 		} else {
	// 			return {
	// 				...item,
	// 			};
	// 		}
	// 	});
	// 	let postData = { taskId: task.taskId, isCompleted: checked };
	// 	setLoader(true);
	// 	setAllTaskList(updateTask);
	// 	const taskCompleteResponse = await props.taskCompleted(postData);
	// 	if (Boolean(taskCompleteResponse) && taskCompleteResponse.data.status === 200) {
	// 		// showApiMsgs(t('taskUpdate'), 'success');
	// 		// setIsCfrUpdated(true);
	// 		getAllTask();
	// 	}
	// };
	const handleDeleteTaskOnEdit = (e: any, task: any) => {
		setOpenDeleteDialog({ open: true, details: { task } });
	};
	const handleDialogCancelClick = (e: any, type: any) => {
		e.preventDefault();
		if (type === 2) {
			const { task } = openDeleteDialog?.details || {};
			if (task?.taskId) {
				setOpenDeleteDialog({ open: false, details: null });
				handleConfirmDeleteTaskClick(e, task);
			}
		} else {
			setOpenDeleteDialog({ open: false, details: null });
		}
	};
	const handleConfirmDeleteTaskClick = async (e: any, taskDetails: any) => {
		try {
			setLoader(true);
			const requestParams = `taskId=${taskDetails?.taskId}`;
			const deleteTaskResponse: any = await dispatch(deleteGlobalTask(requestParams));
			if (Boolean(deleteTaskResponse) && deleteTaskResponse?.data?.status === 200) {
				const updatedAllTaskList = allTaskList && allTaskList?.length ? [...allTaskList] : [];
				setAllTaskList(updatedAllTaskList?.filter((rec: any) => rec.taskId !== taskDetails?.taskId));
				const data = { ...globalTaskRequest };
				// dispatch(getAllGlobalTask(data, false));
				getAllTask(data);

				setLoader(false);
			} else {
				const responseAPI = deleteTaskResponse?.data?.messageList || {};
				const keys = Object.keys(responseAPI);
				const messages = keys && keys.length ? keys.map((item) => responseAPI[item]) : t('someErrorOccurred');
				showApiMsgs(`${messages} `, 'error');
				setLoader(false);
			}
		} catch (error) {
			showApiMsgs(t('someErrorOccurred'), 'error');
			setLoader(false);
		}
	};
	const handleCollapseTask = (e: any, taskGroupById: any) => {
		setOpenGroupByTask({
			taskExpand: taskGroupById === openGroupByTask?.taskGroupById ? !openGroupByTask?.taskExpand : true,
			taskGroupById: taskGroupById,
		});
		if (taskGroupById !== openGroupByTask?.taskGroupById) {
			setAllTaskList(null);
			setLoader(true);
			setPageIndex(1);
			const data = { ...globalTaskRequest, pageIndex: 1, taskGroupById: taskGroupById, isMyTask: getMyTaskDetails() };
			setGlobalTaskRequest(data);
			getAllTask(data);
			// dispatch(getAllGlobalTask(data, false));
		}
	};
	const handleSearchText = (searchText = '') => {
		setLoader(true);
		setPageIndex(1);
		setOpenGroupByTask({ taskExpand: false, taskGroupById: 0 });
		const data = {
			...globalTaskRequest,
			pageIndex: 1,
			isMyTask: getMyTaskDetails(),
			finder: searchText && searchText?.trim() !== '' ? [searchText] : [],
		};
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};

	return (
		<>
			{loader && <LinearLoader />}
			{modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
			{openDeleteDialog && openDeleteDialog?.open && (
				<AlertDialog
					module='deleteMyObjective'
					message={t('taskDeleteMessage')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={openDeleteDialog?.open}
				/>
			)}
			<Box className={`kr-task-drawer ${currentUser?.employeeId ? 'kr-task-drawer-people' : ''}`} id={'kr-task-drawer'}>
				{currentUser?.employeeId ? (
					<></>
				) : (
					<div ref={ref}>
						<CreateTask
							loader={loader}
							setLoader={setLoader}
							isLaunchFormEdited={isLaunchFormEdited}
							setIsLaunchFormEdited={setIsLaunchFormEdited}
							allTaskList={allTaskList}
							setAllTaskList={setAllTaskList}
							defaultFormDetails={defaultFormDetails}
							formDetails={formDetails}
							setFormDetails={setFormDetails}
							resetTabDetails={resetTabDetails}
							krList={[]}
							defaultRecentUserList={defaultRecentUserList}
							minDateValue={minDateValue}
							maxDateValue={maxDateValue}
							setIsCreateLinkPopupOpen={setIsCreateLinkPopupOpen}
							callingFrom={'KrTask'}
							goalId={type === 1 ? okr.goalObjectiveId : kr.goalKeyId}
							dueDate={kr.dueDate}
							goalTypeId={type}
							getAllTaskCallBack={getAllTaskCallBack}
							globalTaskRequest={globalTaskRequest}
							defaultTaskListRequest={{ ...defaultTaskListRequest, isMyTask: true }}
							getRecentSearchesList={getRecentSearchesList}
							dueDateError={dueDateError}
							setDueDateError={setDueDateError}
						/>
					</div>
				)}
				{allTaskList &&
				allTaskList.length === Enums.ZERO &&
				!completedTaskCount &&
				!toDoTaskCount &&
				checkIsInitialListCall(defaultTaskListRequest, globalTaskRequest) ? (
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<Typography variant='h2'>{t('noTaskFoundTitle')}</Typography>
							<Typography>{t('noTaskFoundSubTitle')}</Typography>
							<AnimatedIcon
								className='no-task-image'
								width='323px'
								type='image/svg+xml'
								alt={t('noTaskHead')}
								imagePath={NotesImg}
							/>
						</Box>
					</Box>
				) : (
					<TaskList
						loader={loader}
						setLoader={setLoader}
						tabSelected={tabSelectedVal}
						globalTaskRequest={globalTaskRequest}
						setGlobalTaskRequest={setGlobalTaskRequest}
						setPageIndex={setPageIndex}
						setTabSelected={setTabSelectedVal}
						filterDetails={filterDetails}
						allTaskList={allTaskList}
						completedTaskCount={completedTaskCount}
						toDoTaskCount={toDoTaskCount}
						handleFilterCompletedOnly={handleFilterCompletedOnly}
						handleGroupByFilterClick={handleGroupByFilterClick}
						handleSortingFilterClick={handleSortingFilterClick}
						showLoadMore={showLoadMore}
						pageIndexVal={pageIndexVal}
						fetchGlobalTask={fetchGlobalTask}
						handleTaskNameClick={handleTaskNameClick}
						handleTaskChange={handleTaskChange}
						handleTaskOnEnterEdit={handleTaskOnEnterEdit}
						handleEditTaskClose={handleEditTaskClose}
						handleTaskUpdate={handleTaskUpdate}
						setIsLaunchFormEdited={setIsLaunchFormEdited}
						handlePriorityChangeOnEdit={handlePriorityChangeOnEdit}
						handleAddTaskDueDateChangeOnEdit={handleAddTaskDueDateChangeOnEdit}
						handleResetButtonClickOnEdit={handleResetButtonClickOnEdit}
						onSelectedUserOnEdit={onSelectedUserOnEdit}
						handleRemoveAssigneeOnEdit={handleRemoveAssigneeOnEdit}
						handleKRLinkOnEdit={handleKRLinkOnEdit}
						handleRemoveKROnEdit={handleRemoveKROnEdit}
						handleCompleteTaskOnEdit={handleCompleteTaskOnEdit}
						handleDeleteTaskOnEdit={handleDeleteTaskOnEdit}
						taskGroupByList={taskGroupByList}
						handleCollapseTask={handleCollapseTask}
						openGroupByTask={openGroupByTask}
						setOpenGroupByTask={setOpenGroupByTask}
						defaultRecentUserList={defaultRecentUserList}
						searchTextArray={searchTextArray}
						setSearchTextArray={setSearchTextArray}
						minDateValue={minDateValue}
						maxDateValue={maxDateValue}
						setIsDateRangeChanged={setIsDateRangeChanged}
						selectedFilterDateRange={selectedFilterDateRange}
						setSelectedFilterDateRange={setSelectedFilterDateRange}
						resetCalendarDate={resetCalendarDate}
						setIsCreateLinkPopupOpen={setIsCreateLinkPopupOpen}
						callingFrom={'KrTask'}
						handleSearchText={handleSearchText}
						searchedInEmpId={isPeopleView() ? 'Other' : 'Current'}
						handleTaskLinkChange={handleTaskLinkChange}
						dueDateError={dueDateError}
						setDueDateError={setDueDateError}
						handleCheckInSelectionOnEdit={handleCheckInSelectionOnEdit}
						handleRemoveCheckInSelectionOnEdit={handleRemoveCheckInSelectionOnEdit}
					/>
				)}
			</Box>
			{/* OLD CODE */}
			{/* <Box className='cfr-tab-inner-head'>
				{canEditOrModify() ? (
					<>
						<AddText
							{...props}
							setId={'tasks-tab'}
							handleSave={handleAddNewTask}
							handleCancel={handleCancelTask}
							showAvatar={false}
							placeholderText={t('addTaskPlaceholdarText')}
							setEditorText={setTaskText}
							editorText={taskText}
							showEditor={false}
							setShowEditor={() => {}}
							maxLength={150}
							isAdded={true}
							taskEditor={true}
							handleEnterClick={handleEnterClick}
							setUnsavedCfrProps={setUnsavedCfrProps}
						/>
						<Box className='task-help-text'>
							<Typography className='helper-text'>
								<strong>{t('note')}</strong>
								{t('tasksHelpText')}
							</Typography>
						</Box>
					</>
				) : null}

				<Box className='count-head'>
					<Typography variant='body2'>
						{taskCount.totalTask === 0
							? t('zeroTask')
							: t('taskCompletedText', { currentTask: taskCount.taskCompleted, totalTask: taskCount.totalTask })}
					</Typography>
				</Box>
			</Box> */}
			{/* {allTasks && allTasks.length > 0 && (
				<Box className='tab-panel-inner'>
					<List className='task-lists'>
						{taskText && <Box className='overlayTask' onClick={handleListClick}></Box>}
						{allTasks.map((task: any, index: number) => (
							<ListItem key={index} className={task.isCompleted ? 'completed-task' : task.disabled ? 'disabled' : ''}>
								<Box
									className={`task-box ${
										!canEditOrModify() ? 'task-view-only' : task.isEditMode ? 'task-is-active' : ''
									}`}
								>
									<Box className={`task-text-field ${'quick-hover'}`}>
										<Checkbox
											className='task-checkbox'
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											aria-label='Task Checkbox'
											checked={task.isCompleted}
											disabled={!canEditOrModify() || task.isEditMode || task.disabled}
											onChange={(e) => handleCompleteTask(e, task)}
										/>

										{!task.openEditMode && (
											<Typography onClick={(e) => handleEditMode(e, index)}>{task.taskName}</Typography>
										)}
										{task.openEditMode && (
											<>
												<TextField
													disabled={!canEditOrModify() || task.isCompleted}
													onChange={(e) => handleTaskChange(e, index)}
													value={task.taskName}
													autoFocus
													multiline
													rows={2}
													inputProps={{ maxLength: 150 }}
													onBlur={(e) => handleBlurTask(e, index)}
													onKeyDown={(e) => handleTaskOnEnter(e, task)}
												/>

												{canEditOrModify() ? (
													<Box className='task-edit-actions'>
														<OKRButton
															className='task-edit-cancel'
															id='task-edit-cancel'
															icon={<CancelIcon />}
															handleClick={(e) => {
																handleCancelUpdate(e, index);
															}}
														/>
														<OKRButton
															className='task-edit-save'
															id='task-edit-save'
															icon={<TickIcon />}
															handleClick={(e) => {
																handleTaskUpdate(task);
															}}
														/>
													</Box>
												) : null}
											</>
										)}
									</Box>
									<Box className='timestamp'>
										<Typography variant='body2'>
											
											<>
												{task.isCompleted ? (
													<>Completed {task.isUpdatingMode ? '...' : getTime(task.completedDate)}</>
												) : (
													<>Created {getTime(task.createdOn)}</>
												)}
											</>
										
										</Typography>
									</Box>
								</Box>
								{canEditOrModify() && !task.disabled ? (
									<OKRButton
										handleClick={(e) => handleDeleteTask(e, task)}
										className='delete-btn'
										icon={<DeleteIcon />}
									/>
								) : null}
							</ListItem>
						))}
					</List>
				</Box>
			)} */}
			{/* {props.taskStatus === 'success' && allTasks.length === 0 && (
				<Box className='tab-panel-inner no-record-available'>
					<NoRecord
						{...props}
						noRecordHead={t('noTaskHead')}
						noRecordMsg={canEditOrModify() ? t('noTaskMessage') : ''}
						noRecordImg={NotesImg}
						noImgWidth={148}
					/>
				</Box>
			)} */}

			{/* {openDeleteDialog && (
				<AlertDialog
					module='deleteMyObjective'
					message={t('taskDeleteMessage')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={openDeleteDialog}
				/>
			)} */}
		</>
	);
};
