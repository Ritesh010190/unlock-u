import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Box, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { CreateTask } from './CreateTask';
import { TaskList } from './TaskList';
import Header from '../../containers/Header';
import { TaskHeaderTabs, TaskTabPanel } from './TaskHeaderTabs';
import { checkUnSavePopUpVisible, formatOneOnOneRequestDate, getUserDetails } from '../../config/utils';
import AlertDialog from '../Common/Dialog';
import { useDispatch, useSelector } from 'react-redux';
import LinearLoader from '../Common/Loader';
import { getAllGlobalTask, getRecentAssignee, updateGlobalTask } from '../../action/globalTask';
import { Enums } from '../../config/enums';
import moment from 'moment';
import { getKrListing } from '../../action/myGoal';
import { useSnackbar } from 'notistack';

export const GlobalTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();
	const userDetail: any = getUserDetails();
	const { globalTaskListResponse, globalTaskListStatus } = useSelector((state: any) => state.globalTaskReducer);
	const { krList } = useSelector((state: any) => state.okrReducer);
	const ref = useRef<any>(null);
	// const ref3 = useRef<any>(null);
	const defaultTaskListRequest = {
		isMyTask: true,
		isCompleted: false,
		pageSize: Enums.TEN, // THIS FOR TESTING, THIS will be 10 Enums.TEN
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
		taskGroupByType: Enums.ZERO,
		moduleId: Enums.FOUR,
	};
	const defaultFormDetails = {
		taskName: '',
		priority: Enums.ONE,
		taskDueDate: null,
		assignedTo: Enums.ZERO,
		userDetails: null,
		goalTypeId: Enums.ZERO,
		goalId: Enums.ZERO,
		linkedKRDetails: null,
	};
	const staticFilterObj = {
		isCompleted: false,
		taskGroupByType: Enums.ZERO,
		sortingText: '',
	};

	const [formDetails, setFormDetails] = useState<any>(defaultFormDetails);
	const [tabSelected, setTabSelected] = useState(1);
	const [isLaunchFormEdited, setIsLaunchFormEdited] = useState<any>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, type: '', message: '', details: '' });
	const [loader, setLoader] = useState(false);
	const [allTaskList, setAllTaskList] = useState<any>(null);
	const [taskGroupByList, setTaskGroupByList] = useState<any>(null);
	const [pageIndexVal, setPageIndex] = useState<number>(1);
	const [showLoadMore, setShowLoadMore] = useState(false);
	const [completedTaskCount, setCompletedTaskCount] = useState<number>(0);
	const [toDoTaskCount, setToDoTaskCount] = useState<number>(0);
	const [globalTaskRequest, setGlobalTaskRequest] = useState<any>(defaultTaskListRequest);
	const [filterDetails, setFilterDetails] = useState<any>(staticFilterObj);
	const [defaultRecentUserList, setDefaultRecentUserList] = useState<any>([]);
	const [openGroupByTask, setOpenGroupByTask] = useState<any>({ taskExpand: false, taskGroupById: 0 });

	useEffect(() => {
		window.scrollTo(0, 0);
		fetchGlobalTask(Enums.ZERO);
		if (userDetail && userDetail?.employeeId) {
			let data = `empId=${userDetail.employeeId}`;
			dispatch(getKrListing(data));
			getRecentAssigneeList(data);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	useEffect(() => {
		if (globalTaskListStatus) {
			if (globalTaskListResponse?.status === Enums.STATUS_SUCCESS) {
				const { pagingInfo, entity } = globalTaskListResponse || {};
				const { totalPages, pageIndex } = pagingInfo || {};
				const { completedCount, toDoCount, taskListings, taskGroupByResponses } = entity || {};
				setCompletedTaskCount(completedCount || Enums.ZERO);
				setToDoTaskCount(toDoCount || Enums.ZERO);
				if (taskGroupByResponses && taskGroupByResponses.length) {
					setTaskGroupByList(taskGroupByResponses);
				}

				const updatedTaskListings =
					taskListings && taskListings.length
						? taskListings.map((rec: any) => ({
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
					setAllTaskList([...allTaskList, ...updatedTaskListings]);
				}
			}
			setLoader(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [globalTaskListStatus, globalTaskListResponse]);
	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	useEffect(() => {
		// TODO at END
		// document.addEventListener('click', handleCheckUnsaveData, true);
		// return () => {
		// 	document.removeEventListener('click', handleCheckUnsaveData, true);
		// };
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isLaunchFormEdited]);

	const handleTabChange = (event: any, newValue: any) => {
		if (newValue === Enums.ONE || newValue === Enums.TWO) {
			window.scrollTo(0, 0);
			// fetchGlobalTask(Enums.ZERO);
			setAllTaskList([]);
			setLoader(true);
			setPageIndex(1);
			const data = { ...globalTaskRequest, pageIndex: 1, isMyTask: newValue === Enums.ONE ? true : false };
			setGlobalTaskRequest(data);
			dispatch(getAllGlobalTask(data, false));
			if (userDetail && userDetail?.employeeId) {
				let data = `empId=${userDetail.employeeId}`;
				dispatch(getKrListing(data));
				getRecentAssigneeList(data);
			}
		}
		resetTabDetails();
		setTabSelected(newValue);
	};
	const handleCheckUnsaveData = (event: any) => {
		// if (ref3?.current?.contains(event?.target)) {
		// 	//
		// } else {
		if (ref.current && !ref.current?.contains(event.target) && checkUnSavePopUpVisible(event) && isLaunchFormEdited) {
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

				setModalProps({ open: false, type: '', message: '', details: '' });
			}
		} else {
			setModalProps({ open: false, type: '', message: '', details: '' });
		}
	};
	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-task-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
		/**
		 * Load data on scroll
		 */
		// const windowHeight = window.innerHeight + document.documentElement.scrollTop; // window.pageYOffset;
		// const documentHeight = document.documentElement.offsetHeight;
		// if (documentHeight === windowHeight && showLoadMore) {
		// 	fetchGlobalTask(pageIndexVal);
		// }
	};
	const getMyTaskDetails = () => {
		if (tabSelected === Enums.ONE) {
			return true;
		} else if (tabSelected === Enums.TWO) {
			return true;
		}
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
	const fetchGlobalTask = async (pageIndex: number) => {
		setLoader(true);
		setPageIndex(pageIndex + 1);
		const data = { ...globalTaskRequest, pageIndex: pageIndex + 1, isMyTask: getMyTaskDetails() };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};
	const resetTabDetails = () => {
		setFormDetails(defaultFormDetails);
		setIsLaunchFormEdited(false);
	};
	const handleFilterCompletedOnly = (e: any) => {
		const { checked } = e?.target;
		setLoader(true);
		setPageIndex(1);
		setOpenGroupByTask({ taskExpand: false, taskGroupById: 0 });
		const data = { ...defaultTaskListRequest, pageIndex: 1, isCompleted: checked, isMyTask: getMyTaskDetails() };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
		setFilterDetails({ ...filterDetails, isCompleted: checked, taskGroupByType: Enums.ZERO, sortingText: '' });
	};
	const handleGroupByFilterClick = (taskGroupByType: number) => {
		setLoader(true);
		setPageIndex(1);
		setOpenGroupByTask({ taskExpand: false, taskGroupById: 0 });
		const data = { ...defaultTaskListRequest, pageIndex: 1, taskGroupByType, isMyTask: getMyTaskDetails() };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
		setFilterDetails({ ...filterDetails, taskGroupByType });
	};
	const handleSortingFilterClick = (sortingText: any) => {
		setLoader(true);
		setPageIndex(1);
		setOpenGroupByTask({ taskExpand: false, taskGroupById: 0 });
		const data = { ...defaultTaskListRequest, pageIndex: 1, sortingText, isMyTask: getMyTaskDetails() };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
		setFilterDetails({ ...filterDetails, sortingText });
	};
	const handleCollapseTask = (e: any, taskGroupById: any) => {
		setOpenGroupByTask({
			taskExpand: taskGroupById === openGroupByTask?.taskGroupById ? !openGroupByTask?.taskExpand : true,
			taskGroupById: taskGroupById,
		});
		if (taskGroupById !== openGroupByTask?.taskGroupById) {
			setLoader(true);
			setPageIndex(1);
			const data = { ...globalTaskRequest, pageIndex: 1, taskGroupById: taskGroupById, isMyTask: getMyTaskDetails() };
			setGlobalTaskRequest(data);
			dispatch(getAllGlobalTask(data, false));
		}
	};
	// filterDetails?.taskGroupByType === Enums.ZERO

	/**
	 * Task Name Change action start here
	 */
	const handleTaskNameClick = (e: any, task: any, index: number) => {
		const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
		if (!task.isCompleted) {
			tasksCopy.forEach((taskVal: any) => {
				if (taskVal.taskId === task.taskId) {
					taskVal.openEditMode = true;
					taskVal.isEditMode = true;
				} else {
					taskVal.openEditMode = false;
					taskVal.isEditMode = false;
				}
			});

			setAllTaskList([...tasksCopy]);
			// setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
		}
	};
	const handleTaskChange = (e: any, index: any, allTasks: any) => {
		const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];

		// setIsUnsavedTask(true);
		// setModalPropsAlert({
		// 	...modalPropsAlert,
		// 	message: t('unSavedItemAlert'),
		// 	type: 4, //edit task
		// });

		const { value } = e.target;
		tasksCopy[index].taskName = value;
		tasksCopy[index].isEditMode = true;
		tasksCopy.forEach((task: any) => {
			if (!task.isEditMode) {
				task.disabled = true;
			}
		});

		setAllTaskList([...tasksCopy]);
		// setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
	};

	const handleTaskOnEnterEdit = (e: any, index: number, task: any) => {
		if (e.keyCode === 13 && task && task.taskName.trim() !== '') {
			handleTaskUpdate(task, false, index);
		} else if (e.keyCode === 27) {
			handleEditTaskClose(e, index, task);
		}
	};
	const handleEditTaskClose = (event: any, index: any, task: any) => {
		// setIsUnsavedTask(false);
		// setModalPropsAlert({
		// 	...modalPropsAlert,
		// 	open: false,
		// 	message: '',
		// 	type: 0,
		// 	tabValue: 0,
		// });

		// const { tasksDetails } = formDetails || [];
		const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
		tasksCopy[index].taskName = task?.history || '';
		tasksCopy[index].isEditMode = false;
		tasksCopy[index].openEditMode = false;
		tasksCopy.forEach((task: any) => {
			task.disabled = false;
		});
		setAllTaskList([...tasksCopy]);
		// setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
	};
	const handleTaskUpdate = async (taskDetail: any, isTaskDueDateChange: boolean, index: number) => {
		if (taskDetail?.taskName && taskDetail?.taskName.trim() !== '') {
			setLoader(true);
			const tasksCopy = allTaskList && allTaskList?.length ? [...allTaskList] : [];
			const requestPayload = {
				goalId: taskDetail?.goalId || Enums.ZERO,
				goalTypeId: taskDetail?.goalId ? Enums.TWO : Enums.ZERO,
				taskId: taskDetail?.taskId || 0,
				taskName: taskDetail?.taskName.trim(),
				taskType: taskDetail?.taskTypeId || Enums.FOUR,
				dueDate: taskDetail?.dueDate ? formatOneOnOneRequestDate(taskDetail?.dueDate) : null,
				priority: taskDetail?.priorityId || Enums.ONE,
				assignedTo: taskDetail?.assignedTo?.employeeId || Enums.ZERO,
				isCompleted: false,
			};
			tasksCopy[index].isEditMode = false;
			tasksCopy[index].openEditMode = false;
			tasksCopy.forEach((task: any) => {
				task.disabled = false;
			});
			setAllTaskList([...tasksCopy]);

			const response: any = await dispatch(updateGlobalTask(requestPayload));
			setLoader(false);
			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entity } = response?.data || {};
				if (entity) {
					// if (allTaskList && allTaskList.length) {
					// 	setAllTaskList([entity, ...allTaskList]);
					// } else {
					// 	setAllTaskList([entity]);
					// }
					const data = { ...globalTaskRequest };
					dispatch(getAllGlobalTask(data, false));
				}
			} else {
				const responseAPI = response?.data?.messageList || {};
				const keys = Object.keys(responseAPI);
				const messages = keys && keys.length ? keys.map((item) => responseAPI[item]) : t('someErrorOccurred');
				enqueueSnackbar(messages, {
					variant: 'error',
					autoHideDuration: 3000,
				});
				return false;
			}
			// setAllTaskList([...tasksCopy]);

			// setIsUnsavedTask(false);
			// addUpdateTask(requestParams, true, isTaskDueDateChange);
			// setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
			// setCompleteBy(null);
		} else {
			console.log('handleTaskUpdate ===> ', taskDetail);
		}
	};
	/**
	 * Task Name Change action end here
	 */

	const handlePriorityChangeOnEdit = (e: any, taskType: number, task: any) => {
		try {
			const requestPayload = { ...task, priority: taskType || Enums.ONE };
			console.log('handlePriorityChangeOnEdit ===> ', requestPayload);
			// setFormDetails({ ...formDetails, priority: taskType || Enums.ONE });
			// setIsLaunchFormEdited(true);
		} catch (error) {
			console.error(error);
			// setFormDetails({ ...formDetails, priority: Enums.ONE });
		}
	};
	const handleAddTaskDueDateChangeOnEdit = (value: any, range: any, task: any) => {
		try {
			// setFormDetails({ ...formDetails, taskDueDate: value });
			// setIsLaunchFormEdited(true);
			const requestPayload = { ...task, taskDueDate: value };
			console.log('handleAddTaskDueDateChangeOnEdit ===> ', requestPayload);
		} catch (error) {
			console.error(error);
			// setFormDetails({ ...formDetails, taskDueDate: null });
		}
	};
	const handleResetButtonClickOnEdit = (task: any) => {
		console.log('Reset button Clicked');
		// setFormDetails({ ...formDetails, taskDueDate: null });
		// setCompleteBy(null);
	};
	const onSelectedUserOnEdit = (selectedUser: any, task: any) => {
		if (selectedUser && selectedUser?.employeeId) {
			// setFormDetails({ ...formDetails, assignedTo: selectedUser?.employeeId || Enums.ZERO, userDetails: selectedUser });
			// setIsLaunchFormEdited(true);
			const requestPayload = { ...task, assignedTo: selectedUser?.employeeId || Enums.ZERO, userDetails: selectedUser };
			console.log('onSelectedUserOnEdit ===> ', requestPayload);
		}
	};
	const handleRemoveAssigneeOnEdit = (e: any, task: any) => {
		// setFormDetails({ ...formDetails, assignedTo: Enums.ZERO, userDetails: null });
		const requestPayload = { ...task, assignedTo: Enums.ZERO, userDetails: null };
		console.log('handleRemoveAssigneeOnEdit ===> ', requestPayload);
	};
	const handleKRLinkOnEdit = (e: any, selectedKR: any, task: any) => {
		if (selectedKR && selectedKR?.goalKeyId) {
			// setFormDetails({
			// 	...formDetails,
			// 	goalTypeId: selectedKR?.goalKeyId ? Enums.TWO : Enums.ZERO,
			// 	goalId: selectedKR?.goalKeyId || Enums.ZERO,
			// 	linkedKRDetails: selectedKR,
			// });
			const requestPayload = {
				...task,
				goalTypeId: selectedKR?.goalKeyId ? Enums.TWO : Enums.ZERO,
				goalId: selectedKR?.goalKeyId || Enums.ZERO,
				linkedKRDetails: selectedKR,
			};
			console.log('handleKRLinkOnEdit ===> ', requestPayload);
		}
	};
	const handleRemoveKROnEdit = (e: any, task: any) => {
		// setFormDetails({ ...formDetails, goalTypeId: Enums.ZERO, goalId: Enums.ZERO, linkedKRDetails: null });

		const requestPayload = {
			...task,
			goalTypeId: Enums.ZERO,
			goalId: Enums.ZERO,
			linkedKRDetails: null,
		};
		console.log('handleRemoveKROnEdit ===> ', requestPayload);
	};

	return (
		<Fragment>
			{loader && <LinearLoader />}
			<Box className='page-subheader page-subheader-notification' id='page-task-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('tasksLabel')}</Typography>
						</Box>
						<TaskHeaderTabs tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
					<Box className='page-subheader-right'>
						<Box className='page-subheader-right-inner'>
							<Header {...props} fromTab={true} isTask={true} />
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='pad-container global-task-page'>
				<TaskTabPanel value={tabSelected} index={1}>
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
							krList={krList}
							defaultRecentUserList={defaultRecentUserList}
						/>
						<TaskList
							loader={loader}
							setLoader={setLoader}
							tabSelected={tabSelected}
							globalTaskRequest={globalTaskRequest}
							setGlobalTaskRequest={setGlobalTaskRequest}
							setPageIndex={setPageIndex}
							setTabSelected={setTabSelected}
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
							taskGroupByList={taskGroupByList}
							handleCollapseTask={handleCollapseTask}
							openGroupByTask={openGroupByTask}
						/>
					</div>
				</TaskTabPanel>
				<TaskTabPanel value={tabSelected} index={2}>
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
							krList={krList}
							defaultRecentUserList={defaultRecentUserList}
						/>
						<TaskList
							loader={loader}
							setLoader={setLoader}
							tabSelected={tabSelected}
							globalTaskRequest={globalTaskRequest}
							setGlobalTaskRequest={setGlobalTaskRequest}
							setPageIndex={setPageIndex}
							setTabSelected={setTabSelected}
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
							taskGroupByList={taskGroupByList}
							handleCollapseTask={handleCollapseTask}
							openGroupByTask={openGroupByTask}
						/>
					</div>
				</TaskTabPanel>
			</Box>

			{modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
