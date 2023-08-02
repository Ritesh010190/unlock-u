import React, { Fragment, useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import {
	formatFeedbackDate,
	formatOneOnOneRequestDate,
	getGlobalTaskDaysFilterDetails,
	getGlobalTaskSourceDetails,
	getUserDetails,
} from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { ResetIcon } from '../../../config/svg/CommonSvgIcon';
import { AddGenericTask } from './AddGenericTask';
import { createGlobalTask, getAllGlobalTask, updateGlobalTask } from '../../../action/globalTask';
import LinearLoader from '../../Common/Loader';
import { extendMoment } from 'moment-range';
import * as Moment from 'moment';
import { useSnackbar } from 'notistack';
import AlertDialog from '../../Common/Dialog';

export const GlobalTaskDrawer: React.FC<any> = (props: any) => {
	const { setIsUnsavedTask, isUnsavedTask } = props;
	const pageSize = 10;
	const moment = extendMoment(Moment);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const userDetail = getUserDetails();
	const endDateValue = new Date();
	endDateValue.setMonth(endDateValue.getMonth() + 1);
	const startDateValue = new Date(endDateValue);
	startDateValue.setMonth(startDateValue.getMonth() - 3);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const { globalTaskListResponse, globalTaskListStatus } = useSelector((state: any) => state.globalTaskReducer);
	const { userSelectedCycle } = useSelector((state: any) => state.commonReducer);
	const [open, setOpen] = React.useState({ taskExpand: false, sourceId: 0 });
	const [selectTaskTab, setSelectTaskTab] = useState<any>(0);
	const [sourceId, setSourceId] = useState<any>(0);
	const [completeByDate, setCompleteBy] = useState<any>(null);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [isDateRangeChanged, setIsDateRangeChanged] = useState(false);
	const [loader, setLoader] = useState(false);
	const [completedTaskCount, setCompletedTaskCount] = useState(0);
	const [toDoTaskCount, setToDoTaskCount] = useState(0);
	const [globalTaskRequest, setGlobalTaskRequest] = useState<any>({});
	const [pageIndex, setPageIndex] = useState<any>(1);
	const [showLoadMore, setShowLoadMore] = useState(false);
	const { enqueueSnackbar } = useSnackbar();
	const [isGroupBySourceSelected, setIsGroupBySourceSelected] = useState<boolean>(false);
	const [formDetails, setFormDetails] = useState<any>({
		taskName: '',
		taskDueDate: null, // new Date(),
	});
	const staticErrorObj = {
		error: false,
		helperText: '',
		type: '',
	};
	const [taskDueDateError, setTaskDueDateError] = useState<any>(staticErrorObj);
	const [taskNameError, setTaskNameError] = useState<any>(staticErrorObj);
	const [filterCondition, setFilterCondition] = useState<any>({
		days: [0],
		source: [],
		filterData: [],
	});
	const [appliedFilter, setAppliedFilter] = useState<boolean>(false);
	const [currentSort, setCurrentSort] = useState<any>('');
	const [sortOrder, setSortOrder] = useState<any>('asc');
	const [changeDate, setChangeDate] = useState<any>(null);
	const [modalPropsAlert, setModalPropsAlert] = useState({
		open: false,
		data: null,
		message: '',
		type: 0,
		tabValue: 0,
	});

	useEffect(() => {
		if (selectedDateRange?.start) {
			getGlobalTaskList(1, selectTaskTab, sourceId);
		}
	}, [selectedDateRange]);

	useEffect(() => {
		if (globalTaskListStatus) {
			if (globalTaskListResponse?.status === Enums.STATUS_SUCCESS) {
				const { pagingInfo, entity } = globalTaskListResponse || {};
				const { totalPages = 1, pageIndex = 0 } = pagingInfo || {};
				const { completedCount, toDoCount, taskListings, taskSourceResponses } = entity || {};
				setCompletedTaskCount(completedCount || 0);
				setToDoTaskCount(toDoCount || 0);

				const data = taskListings.map((rec: any) => {
					return {
						...rec,
						momentDueDate: rec?.dueDate ? moment(new Date(rec?.dueDate)) : null,
						historyDate: rec?.dueDate,
						history: rec.taskName,
					};
				});

				if (totalPages > 1 && totalPages > pageIndex) {
					setShowLoadMore(true);
				} else {
					setShowLoadMore(false);
				}

				if (pageIndex === 0 || pageIndex === 1) {
					setFormDetails({
						...formDetails,
						taskSourceDetails: taskSourceResponses,
						tasksDetails: data || [],
					});
				} else {
					setFormDetails({
						...formDetails,
						taskSourceDetails: taskSourceResponses,
						tasksDetails: [...formDetails.tasksDetails, ...data],
					});
				}
			}
			setLoader(false);
		}
	}, [globalTaskListStatus]);

	const resetCalendarDate = () => {
		setSelectedDateRange(moment().range(new Date(startDateValue), new Date(endDateValue)));
	};

	const handleDialogClick = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			if (modalPropsAlert.type === 3 || modalPropsAlert.type === 4) {
				//tab change
				setIsUnsavedTask(false);
				setCompleteBy(null);
				setFormDetails({ ...formDetails, taskName: '', taskDueDate: null });
				tabChange(e, modalPropsAlert.tabValue);
			}
		}
		setModalPropsAlert({
			...modalPropsAlert,
			open: false,
			message: '',
			type: 0,
			tabValue: 0,
		});
	};

	const handleTabChange = (event: any, newValue: any) => {
		if (isUnsavedTask) {
			setModalPropsAlert({
				...modalPropsAlert,
				open: true,
				message: t('unSavedItemAlert'),
				type: modalPropsAlert.type || 3, //tab change
				tabValue: newValue,
			});
		} else {
			tabChange(event, newValue);
		}
	};

	const tabChange = (event: any, newValue: any) => {
		setSelectTaskTab(newValue);
		setPageIndex(1);
		setSourceId(0);
		setOpen({ taskExpand: false, sourceId: sourceId });
		setAppliedFilter(false);
		setFilterCondition({
			...filterCondition,
			days: [0],
			source: [],
			filterData: [],
		});
		getGlobalTaskList(1, newValue, sourceId);
	};

	/** Get Global task list */

	const fetchGlobalTask = async (pageIndex: any) => {
		setLoader(true);
		setPageIndex(pageIndex + 1);
		setLoader(true);
		const data = { ...globalTaskRequest, pageIndex: pageIndex + 1 };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};

	const getGlobalTaskList = (pageIndex: any, tabType: any, sourceId: any) => {
		const startDate = selectedDateRange?.start?._d || startDateValue;
		const endDate = selectedDateRange?.end?._d || endDateValue;
		let data = {
			taskType: [],
			isCompleted: tabType === 1,
			pageIndex: pageIndex || 1,
			pageSize: pageSize || 10,
			sortingText: '',
			order: '',
			finder: [],
			dueDateFilter: [0],
			startDate: formatFeedbackDate(startDate),
			endDate: formatFeedbackDate(endDate),
			sourceId: sourceId || 0,
		};
		setGlobalTaskRequest(data);
		setLoader(true);
		dispatch(getAllGlobalTask(data, false));
	};
	/** Get Global task list */

	/** Group by task start */
	const toggleGroupBySources = (event: any) => {
		setPageIndex(1);
		setSourceId(0);
		setOpen({ taskExpand: false, sourceId: sourceId });

		setIsGroupBySourceSelected(event.target.checked);
		const data = { ...globalTaskRequest, sourceId: event.target.checked ? sourceId : 0, pageIndex: 1 };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};

	const handleCollapseTask = (e: any, sourceId: any) => {
		setOpen({ taskExpand: sourceId === open.sourceId ? !open.taskExpand : true, sourceId: sourceId });
		setPageIndex(1);
		setSourceId(sourceId);
		setLoader(true);
		const data = { ...globalTaskRequest, sourceId: sourceId };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};
	/** Group by task end */

	/** Task  filter start */
	const handleFilterChanged = (e: any, id: any, type: string) => {
		let filterDays = filterCondition.days;
		let filterSource = filterCondition.source;
		let filterData = filterCondition.filterData;

		if (type === 'days') {
			let item = filterDays.indexOf(id);
			if (filterDays.includes(id)) {
				if (filterDays.length === 1) {
					filterDays.splice(item, 1);
					filterDays.push(0);
				} else {
					filterDays.splice(item, 1);
				}

				const filterDataItem = filterData.find((item: any) => {
					return item.id === id ? filterData.indexOf(item) : -1;
				});
				filterData.splice(filterDataItem, 1);
			} else {
				if (filterDays.length === 1 && filterDays[0] === 0) {
					filterDays.splice(0, 1);
				}
				filterDays.push(id);
				filterData.push({ id: id, name: getGlobalTaskDaysFilterDetails(id), type: type });
			}
		}

		if (type === 'source') {
			let item = filterSource.indexOf(id);
			if (filterSource.includes(id)) {
				filterSource.splice(item, 1);
				const filterDataItem = filterData.find((item: any) => {
					return item.id === id ? filterData.indexOf(item) : -1;
				});
				filterData.splice(filterDataItem, 1);
			} else {
				filterSource.push(id);
				filterData.push({ id: id, name: getGlobalTaskSourceDetails(id), type: type });
			}
		}

		if (filterSource.length > 0 || (filterDays.length > 0 && filterDays[0] !== 0)) {
			setAppliedFilter(true);
		} else {
			setAppliedFilter(false);
		}

		setFilterCondition({
			...filterCondition,
			days: filterDays,
			source: filterSource,
			filterData: filterData,
		});
		setLoader(true);
		const data = { ...globalTaskRequest, taskType: filterSource, dueDateFilter: filterDays };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};

	const handleCloseChip = (filter: any) => {
		let filterDays = filterCondition.days;
		let filterSource = filterCondition.source;
		let filterData = filterCondition.filterData;

		if (filter.type === 'days') {
			let item = filterDays.indexOf(filter.id);
			if (filterDays.includes(filter.id)) {
				filterDays.splice(item, 1);
			}
		} else if (filter.type === 'source') {
			let item = filterSource.indexOf(filter.id);
			if (filterSource.includes(filter.id)) {
				filterSource.splice(item, 1);
			}
		}

		let filterDataItem = filterData.find((item: any) => {
			return item.id === filter.id ? filterData.indexOf(item) : -1;
		});

		if (filterData.length === 1) {
			filterData.splice(filterDataItem, 1);
			setAppliedFilter(false);
			setFilterCondition({
				...filterCondition,
				days: filterDays,
				source: filterSource,
				filterData: [],
			});
			setLoader(true);
			const data = { ...globalTaskRequest, taskType: filterSource, dueDateFilter: filterDays };
			setGlobalTaskRequest(data);
			dispatch(getAllGlobalTask(data, false));
		} else {
			filterData.splice(filterDataItem, 1);
			setFilterCondition({
				...filterCondition,
				days: filterDays,
				source: filterSource,
				filterData: filterData,
			});
			setLoader(true);
			const data = { ...globalTaskRequest, taskType: filterSource, dueDateFilter: filterDays };
			setGlobalTaskRequest(data);
			dispatch(getAllGlobalTask(data, false));
		}
	};

	const clearFilter = () => {
		setAppliedFilter(false);
		setFilterCondition({
			...filterCondition,
			days: [0],
			source: [],
			filterData: [],
		});
		setLoader(true);
		const data = { ...globalTaskRequest, taskType: [], dueDateFilter: [0] };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};

	/** Task  filter end */

	/** Edit Task name start */
	const handleResetButtonClick = (index: number, allTasks: any) => {
		setIsUnsavedTask(false);
		setCompleteBy(null);
		if (index === -1) {
			setFormDetails({ ...formDetails, taskDueDate: null });
		} else {
			const { tasksDetails } = formDetails || [];
			const tasksCopy = [...allTasks];
			tasksCopy[index].dueDate = null;
			tasksCopy[index].momentDueDate = tasksDetails[index].historyDate
				? moment(new Date(tasksDetails[index].historyDate))
				: null;

			setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
			handleTaskUpdate(tasksCopy[index], true, allTasks);
		}
	};

	const handleDueDateChangeInList = (value: any, index: number, dateRange: any, allTasks: any) => {
		const tasksCopy = [...allTasks];
		tasksCopy[index].dueDate = value;
		tasksCopy[index].momentDueDate = dateRange || moment(new Date(value));
		setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
		handleTaskUpdate(tasksCopy[index], true, allTasks);
	};

	const handleEditTaskOpen = (event: any, index: any, allTasks: any) => {
		const tasksCopy = [...allTasks];
		if (!tasksCopy[index].isCompleted) {
			tasksCopy.map((task: any) => {
				task.openEditMode = false;
				task.isEditMode = false;
			});

			tasksCopy[index].openEditMode = true;
			tasksCopy[index].isEditMode = true;
			setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
		}
	};

	const handleEditTaskClose = (event: any, index: any, taskId: any, allTasks: any) => {
		setIsUnsavedTask(false);
		setModalPropsAlert({
			...modalPropsAlert,
			open: false,
			message: '',
			type: 0,
			tabValue: 0,
		});

		const { tasksDetails } = formDetails || [];
		const tasksCopy = [...allTasks];
		tasksCopy[index].taskName = tasksDetails[index].history;
		tasksCopy[index].isEditMode = false;
		tasksCopy[index].openEditMode = false;
		tasksCopy.map((task: any) => {
			task.disabled = false;
		});
		setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
	};

	const handleTaskChange = (e: any, index: any, allTasks: any) => {
		const tasksCopy = [...allTasks];

		setIsUnsavedTask(true);
		setModalPropsAlert({
			...modalPropsAlert,
			message: t('unSavedItemAlert'),
			type: 4, //edit task
		});

		const { value } = e.target;
		tasksCopy[index].taskName = value;
		tasksCopy[index].isEditMode = true;
		tasksCopy.map((task: any) => {
			if (!task.isEditMode) {
				task.disabled = true;
			}
		});
		setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
	};

	const handleTaskOnEnterEdit = (e: any, index: number, task: any, allTasks: any) => {
		if (e.keyCode === 13 && task && task.taskName.trim() !== '') {
			handleTaskUpdate(task, false, allTasks);
		} else if (e.keyCode === 27) {
			handleEditTaskClose(e, index, task.taskId, allTasks);
		}
	};

	const handleTaskUpdate = (taskDetail: any, isTaskDueDateChange: boolean, allTasks: any) => {
		if (validateCreateTask(taskDetail?.taskName, true)) {
			const tasksCopy = [...allTasks];
			const requestParams = {
				goalId: taskDetail?.goalId || Enums.ZERO,
				taskId: taskDetail?.taskId || 0,
				taskName: taskDetail?.taskName.trim(),
				taskType: taskDetail?.taskType || Enums.FOUR,
				dueDate: taskDetail?.dueDate ? formatOneOnOneRequestDate(taskDetail?.dueDate) : null,
			};
			setIsUnsavedTask(false);
			addUpdateTask(requestParams, true, isTaskDueDateChange);
			setFormDetails({ ...formDetails, tasksDetails: tasksCopy });
			setCompleteBy(null);
		} else {
			console.log('handleTaskUpdate ===> ', taskDetail);
		}
	};

	/** Edit Task name end */

	/** Add Task start */
	const handleCancelTask = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setIsUnsavedTask(false);
		setCompleteBy(null);
		setFormDetails({ ...formDetails, taskName: '', taskDueDate: null });
	};

	const handleAddNewTask = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		if (validateCreateTask(formDetails?.taskName, false)) {
			setTaskNameError(staticErrorObj);
			const newTask = {
				taskName: formDetails?.taskName ? formDetails?.taskName.trim() : '',
				dueDate: formDetails?.taskDueDate ? formatOneOnOneRequestDate(formDetails?.taskDueDate) : null,
				taskType: Enums.FOUR,
				isCompleted: false,
			};
			addUpdateTask(newTask, false, false);
			setCompleteBy(null);
			setIsUnsavedTask(false);
			setFormDetails({ ...formDetails, taskName: '', taskDueDate: null });
		} else {
			console.log('handleAddNewTask ===> ', taskDueDateError, taskNameError);
		}
	};

	const addUpdateTask = async (requestPayload: any, isEdit: boolean, isTaskDueDateChange: boolean) => {
		try {
			setLoader(true);
			let response: any = null;
			if (isEdit) {
				response = await dispatch(updateGlobalTask(requestPayload));
			} else {
				response = await dispatch(createGlobalTask(requestPayload));
			}
			setLoader(false);
			if (Boolean(response) && response.data.status === 200) {
				if (!isTaskDueDateChange) {
					setLoader(true);
					dispatch(getAllGlobalTask(globalTaskRequest, false));
				}
				// enqueueSnackbar(isEdit ? t('taskUpdate') : t('taskAdded'), {
				// 	variant: 'success',
				// 	autoHideDuration: 3000,
				// });
				return true;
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
		} catch (error: any) {
			console.error(error);
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
			return false;
		}
	};

	const validateCreateTask = (taskName: any, isEdit: boolean) => {
		if (!isEdit) {
			if (!taskName) {
				setTaskNameError({
					error: true,
					type: 'taskName',
					helperText: 'Please enter task name',
				});
				return false;
			} else if (taskName && !taskName.trim()) {
				setTaskNameError({
					error: true,
					type: 'taskName',
					helperText: 'Please enter task name',
				});
				return false;
			} else {
				return true;
			}
		} else {
			if (!taskName) {
				enqueueSnackbar('Please enter task name', {
					variant: 'error',
					autoHideDuration: 3000,
				});
				return false;
			} else if (taskName && !taskName.trim()) {
				enqueueSnackbar('Please enter task name', {
					variant: 'error',
					autoHideDuration: 3000,
				});
				return false;
			} else {
				return true;
			}
		}
	};

	const handleCreateTaskOnChange = (e: any) => {
		e.preventDefault();
		setIsUnsavedTask(true);
		const { name, value } = e?.target || {};
		setTaskNameError(staticErrorObj);
		setFormDetails({ ...formDetails, [name]: value });
	};

	const handleTaskOnEnterCreate = (e: any) => {
		// e.keyCode === 27 for Esc
		if (e.keyCode === 13 && formDetails?.taskName && formDetails?.taskName.trim() !== '') {
			handleAddNewTask(e);
		} else if (e.keyCode === 27) {
			handleCancelTask(e);
		}
	};

	const handleAddTaskDueDateChange = (value: any) => {
		setTaskDueDateError(staticErrorObj);
		setFormDetails({ ...formDetails, taskDueDate: value });
	};
	/** Add Task end */

	/** Add Task sorting end */
	const handleSortData = (colName: any) => {
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
		setCurrentSort(colName);

		setLoader(true);
		const data = { ...globalTaskRequest, order: sortOrder === 'asc' ? 'desc' : 'asc', sortingText: colName };
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};
	/** Add Task sorting end */

	function a11yProps(index: number) {
		return {
			id: `global-task-tab-${index}`,
			'aria-controls': `global-task-tabpanel-${index}`,
		};
	}
	return (
		<Fragment>
			<Box className='global-task-subheader'>
				{loader && <LinearLoader />}
				<Tabs
					className='okr-tabs drawer-tabs'
					value={selectTaskTab}
					onChange={handleTabChange}
					aria-label='GlobalTask Tabs'
				>
					<Tab
						label={
							<>
								{t('toDosText')} ({toDoTaskCount || 0})
							</>
						}
						value={0}
						{...a11yProps(0)}
					/>
					<Tab
						label={
							<>
								{t('CompletedText')} ({completedTaskCount || 0})
							</>
						}
						value={1}
						{...a11yProps(1)}
					/>
				</Tabs>
				<Box className='task-date-selector'>
					<Box className='range-selector-calender'>
						<ReactDateRangePicker
							type={'ContributorList'}
							selectedCycleDetails={userSelectedCycle || {}}
							startDateValue={startDateValue || new Date()}
							endDateValue={endDateValue || new Date()}
							minimumDate={
								userDetail && userDetail?.organisationCreatedOnDate
									? new Date(userDetail?.organisationCreatedOnDate)
									: startDateValue
									? new Date(startDateValue)
									: new Date()
							}
							maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
							handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
								range && setIsDateRangeChanged(true);
								range && setSelectedDateRange(range);
							}}
							isDateRangeTextFieldVisible={true}
							isOnlyDueDateVisible={false}
							allCycleDetails={[]}
							isCycleVisible={false}
							isEndOfMonthVisible={false}
							numberOfCalendars={Enums.TWO}
							selectionType={'range'}
							selectedDateRange={selectedDateRange}
							setSelectedDateRange={setSelectedDateRange}
						/>
					</Box>
					<OKRButton
						className='btn-circle-blue reset-btn'
						icon={<ResetIcon />}
						title={'Reset Dates'}
						handleClick={resetCalendarDate}
					/>
				</Box>
			</Box>

			<Box className='drawer-tabs-panel'>
				<Box className='drawer-field-row'>
					<AddGenericTask
						{...props}
						globalTaskRequest={globalTaskRequest}
						pageIndex={pageIndex}
						fetchGlobalTask={fetchGlobalTask}
						formDetails={formDetails}
						handleCreateTaskOnChange={handleCreateTaskOnChange}
						handleTaskOnEnterCreate={handleTaskOnEnterCreate}
						taskNameError={taskNameError}
						handleCancelTask={handleCancelTask}
						handleAddNewTask={handleAddNewTask}
						taskDueDateError={taskDueDateError}
						setLoader={setLoader}
						loader={loader}
						handleTaskUpdate={handleTaskUpdate}
						handleEditTaskOpen={handleEditTaskOpen}
						handleEditTaskClose={handleEditTaskClose}
						handleTaskChange={handleTaskChange}
						handleTaskOnEnterEdit={handleTaskOnEnterEdit}
						showLoadMore={showLoadMore}
						handleAddTaskDueDateChange={handleAddTaskDueDateChange}
						handleCollapseTask={handleCollapseTask}
						open={open}
						isGroupBySourceSelected={isGroupBySourceSelected}
						toggleGroupBySources={toggleGroupBySources}
						appliedFilter={appliedFilter}
						filterCondition={filterCondition}
						handleFilterChanged={handleFilterChanged}
						handleCloseChip={handleCloseChip}
						clearFilter={clearFilter}
						setCompleteBy={setCompleteBy}
						completeByDate={completeByDate}
						currentSort={currentSort}
						sortOrder={sortOrder}
						handleSortData={handleSortData}
						handleDueDateChangeInList={handleDueDateChangeInList}
						changeDate={changeDate}
						setChangeDate={setChangeDate}
						handleResetButtonClick={handleResetButtonClick}
						selectTaskTab={selectTaskTab}
					/>
				</Box>
			</Box>
			{modalPropsAlert.open && (
				<AlertDialog
					message={modalPropsAlert.message}
					handleCloseModal={handleDialogClick}
					modalOpen={modalPropsAlert.open}
				/>
			)}
		</Fragment>
	);
};
