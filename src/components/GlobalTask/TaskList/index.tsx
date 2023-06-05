import React, { useState } from 'react';
import { Box, FormControlLabel, Switch } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import '../../../styles/pages/global-task/globalTask.scss';
import { TaskFilter } from './TaskFilter';
import { TaskGroupBy } from './TaskGroupBy';
import { TaskSorting } from './TaskSorting';
import { TaskSearch } from './TaskSearch';
import { TaskListDetails } from './TaskListDetails';
import {
	getGlobalTaskDaysFilterDetails,
	getGlobalTaskPriorityDetails,
	getGlobalTaskSourceDetails,
} from '../../../config/utils';
import { getAllGlobalTask } from '../../../action/globalTask';
import { useDispatch } from 'react-redux';
import { Enums } from '../../../config/enums';
import { GroupByTaskList } from './GroupByTaskList';

export const TaskList: React.FC<any> = (props: any) => {
	const {
		allTaskList,
		completedTaskCount,
		toDoTaskCount,
		handleFilterCompletedOnly,
		filterDetails,
		handleGroupByFilterClick,
		handleSortingFilterClick,
		tabSelected,
		setLoader,
		globalTaskRequest,
		setGlobalTaskRequest,
		setPageIndex,
		showLoadMore,
		pageIndexVal,
		fetchGlobalTask,
		loader,
		handleTaskNameClick,
		handleTaskChange,
		handleTaskOnEnterEdit,
		handleEditTaskClose,
		handleTaskUpdate,
		setIsLaunchFormEdited,
		handlePriorityChangeOnEdit,
		handleAddTaskDueDateChangeOnEdit,
		handleResetButtonClickOnEdit,
		onSelectedUserOnEdit,
		handleRemoveAssigneeOnEdit,
		handleKRLinkOnEdit,
		handleRemoveKROnEdit,
		taskGroupByList,
		handleCollapseTask,
		openGroupByTask,
		handleCompleteTaskOnEdit,
		handleDeleteTaskOnEdit,
		defaultRecentUserList,
	} = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [filterCondition, setFilterCondition] = useState<any>({
		days: [],
		source: [],
		filterData: [],
		priority: [],
	});
	const [appliedFilter, setAppliedFilter] = useState<boolean>(false);

	// console.log('TaskList Container ===>', completedTaskCount, toDoTaskCount, filterDetails);

	/** Task  filter start */
	const handleFilterChanged = (e: any, id: any, type: string) => {
		let filterDays = filterCondition.days;
		let filterSource = filterCondition.source;
		let filterData = filterCondition.filterData;
		let filterPriority = filterCondition.priority;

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
		if (type === 'priority') {
			//filterPriority
			let item = filterPriority.indexOf(id);
			if (filterPriority.includes(id)) {
				filterPriority.splice(item, 1);
				const filterDataItem = filterData.find((item: any) => {
					return item.id === id ? filterData.indexOf(item) : -1;
				});
				filterData.splice(filterDataItem, 1);
			} else {
				filterPriority.push(id);
				filterData.push({ id: id, name: getGlobalTaskPriorityDetails(id), type: type });
			}
		}

		if (filterSource.length > 0 || (filterDays.length > 0 && filterDays[0] !== 0) || filterPriority?.length > 0) {
			setAppliedFilter(true);
		} else {
			setAppliedFilter(false);
		}

		setFilterCondition({
			...filterCondition,
			days: filterDays,
			source: filterSource,
			filterData: filterData,
			priority: filterPriority,
		});
		setLoader(true);
		setPageIndex(1);
		const data = {
			...globalTaskRequest,
			taskFilter: {
				dueDate: filterDays,
				taskType: filterSource,
				priority: filterPriority,
			},
			// taskType: filterSource,
			// dueDateFilter: filterDays,
			pageIndex: 1,
		};
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};
	const handleCloseChip = (filter: any) => {
		let filterDays = filterCondition.days;
		let filterSource = filterCondition.source;
		let filterData = filterCondition.filterData;
		let filterPriority = filterCondition.priority;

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
		} else if (filter.type === 'priority') {
			let item = filterPriority.indexOf(filter.id);
			if (filterPriority.includes(filter.id)) {
				filterPriority.splice(item, 1);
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
				priority: filterPriority,
			});
			setLoader(true);
			setPageIndex(1);
			const data = {
				...globalTaskRequest,
				taskFilter: {
					dueDate: filterDays,
					taskType: filterSource,
					priority: filterPriority,
				},
				// taskType: filterSource,
				// dueDateFilter: filterDays,
				pageIndex: 1,
			};
			setGlobalTaskRequest(data);
			dispatch(getAllGlobalTask(data, false));
		} else {
			filterData.splice(filterDataItem, 1);
			setFilterCondition({
				...filterCondition,
				days: filterDays,
				source: filterSource,
				filterData: filterData,
				priority: filterPriority,
			});
			setLoader(true);
			setPageIndex(1);
			const data = {
				...globalTaskRequest,
				taskFilter: {
					dueDate: filterDays,
					taskType: filterSource,
					priority: filterPriority,
				},
				// taskType: filterSource,
				// dueDateFilter: filterDays,
				pageIndex: 1,
			};
			setGlobalTaskRequest(data);
			dispatch(getAllGlobalTask(data, false));
		}
	};
	const clearFilter = () => {
		setAppliedFilter(false);
		setFilterCondition({
			...filterCondition,
			days: [],
			source: [],
			filterData: [],
			priority: [],
		});
		setLoader(true);
		setPageIndex(1);
		const data = {
			...globalTaskRequest,
			taskFilter: {
				dueDate: [],
				taskType: [],
				priority: [],
			},
			// taskType: [],
			// dueDateFilter: [],
			pageIndex: 1,
		};
		setGlobalTaskRequest(data);
		dispatch(getAllGlobalTask(data, false));
	};

	return (
		<Box className='task-list-area'>
			<Box className='task-list-head'>
				<Box className='task-list-head-left'>
					<TaskGroupBy filterDetails={filterDetails} handleGroupByFilterClick={handleGroupByFilterClick} />
					<Box className='is-complted-switch'>
						<FormControlLabel
							control={
								<Switch
									name='isCompleted'
									checked={Boolean(filterDetails?.isCompleted)}
									onChange={handleFilterCompletedOnly}
								/>
							}
							label={`${t('completedLevel')} (${completedTaskCount})`}
							labelPlacement='start'
						/>
					</Box>
				</Box>
				<Box className='task-list-head-right'>
					<TaskFilter
						{...props}
						t={t}
						handleFilterChanged={handleFilterChanged}
						handleCloseChip={handleCloseChip}
						clearFilter={clearFilter}
						appliedFilter={appliedFilter}
						filterCondition={filterCondition}
						selectTaskTab={tabSelected}
					/>
					<TaskSorting filterDetails={filterDetails} handleSortingFilterClick={handleSortingFilterClick} />
					<TaskSearch />
				</Box>
			</Box>

			{filterDetails && filterDetails?.taskGroupByType === Enums.ZERO ? (
				<TaskListDetails
					allTaskList={allTaskList}
					showLoadMore={showLoadMore}
					pageIndexVal={pageIndexVal}
					fetchGlobalTask={fetchGlobalTask}
					filterDetails={filterDetails}
					loader={loader}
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
					defaultRecentUserList={defaultRecentUserList}
				/>
			) : (
				<>
					<GroupByTaskList
						allTaskList={allTaskList}
						showLoadMore={showLoadMore}
						pageIndexVal={pageIndexVal}
						fetchGlobalTask={fetchGlobalTask}
						filterDetails={filterDetails}
						loader={loader}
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
						defaultRecentUserList={defaultRecentUserList}
					/>
				</>
			)}
		</Box>
	);
};
