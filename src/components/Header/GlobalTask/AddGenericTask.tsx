import React, { useEffect, useState, useRef } from 'react';
import {
	Box,
	Chip,
	Collapse,
	FormControlLabel,
	InputAdornment,
	List,
	ListItem,
	ListItemText,
	Switch,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, SearchIcon } from '../../../config/svg/CommonSvg';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { RightArrowIcon, CrossIcon } from '../../../config/svg/CommonSvgIcon';
import { GlobalTaskFilter } from './GobalTaskFilter';
import { GlobalTasksList } from './GlobalTasksList';
import { useDispatch, useSelector } from 'react-redux';
import { getAllGlobalTask } from '../../../action/globalTask';
import { getGlobalTaskSourceDetails } from '../../../config/utils';
import LinearLoader from '../../Common/Loader';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { getLocalStorageItem } from '../../../services/StorageService';
import { ErrorIcon } from '../../../config/svg/formElementIcons';
import { Enums } from '../../../config/enums';
import { DialogComponent } from '../../Admin/CommonComponent/DialogComponent';

export const AddGenericTask: React.FC<any> = (props: any) => {
	const {
		globalTaskRequest,
		pageIndex,
		fetchGlobalTask,
		formDetails,
		handleCreateTaskOnChange,
		handleTaskOnEnterCreate,
		taskNameError,
		handleCancelTask,
		handleAddNewTask,
		taskDueDateError,
		loader,
		setLoader,
		handleTaskUpdate,
		handleEditTaskOpen,
		handleEditTaskClose,
		handleTaskChange,
		handleTaskOnEnterEdit,
		showLoadMore,
		handleAddTaskDueDateChange,
		handleCollapseTask,
		open,
		isGroupBySourceSelected,
		toggleGroupBySources,
		handleFilterChanged,
		handleCloseChip,
		clearFilter,
		appliedFilter,
		filterCondition,
		setCompleteBy,
		completeByDate,
		currentSort,
		sortOrder,
		handleSortData,
		handleDialogCancelClick,
		showAlertDialog,
		handleDueDateChangeInList,
		changeDate,
		setChangeDate,
		handleResetButtonClick,
	} = props;

	const { t } = useTranslation();
	const dispatch = useDispatch();
	const inputRefTaskName: any = useRef();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const addTaskStartDateValue = new Date();
	addTaskStartDateValue.setMonth(addTaskStartDateValue.getMonth() - 12);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const [searchValue, setSearchValue] = useState('');
	const [searchTextArray, setSearchTextArray] = useState<string>('');

	/**Global Task Drawer autofocus Reducer */
	const { globalTaskAutoFocus } = useSelector((state: any) => state.commonReducer);

	useEffect(() => {
		if (globalTaskAutoFocus) {
			inputRefTaskName.current.focus();
		}
	}, [globalTaskAutoFocus]);

	/** Get Task Search start */
	const searchClicked = (e: any) => {
		if (e.key === 'Enter') {
			if (e.target.value && e.target.value.trim() !== '') {
				setSearchTextArray(e.target.value);
				const data = { ...globalTaskRequest, finder: [e.target.value] };
				dispatch(getAllGlobalTask(data, false));
			}
			setSearchValue('');
		}
	};

	const handleSearchClicked = (e: any) => {
		setSearchValue(e.target.value);
	};

	const clearSearch = () => {
		setSearchTextArray('');
		const data = { ...globalTaskRequest };
		dispatch(getAllGlobalTask(data, false));
	};
	/** Get Task Search end */
	return (
		<>
			<Box className='global-create-task task-head-row'>
				<Box className='ans-box helperText-bottom'>
					<TextField
						fullWidth
						className={`accomplish-answer ${
							formDetails?.taskName && formDetails?.taskName?.trim() ? 'accomplish-ans-edit' : ''
						}`}
						name={'taskName'}
						multiline
						placeholder={t('addTaskPlaceholdarText')}
						value={formDetails?.taskName}
						onChange={handleCreateTaskOnChange}
						onKeyDown={handleTaskOnEnterCreate}
						inputProps={{ maxLength: 150 }}
						InputProps={{
							startAdornment: (
								<InputAdornment position='start'>
									<AddIconSvg />
								</InputAdornment>
							),
							'aria-label': t('formNamePlaceHolder'),
							disableUnderline: true,
						}}
						InputLabelProps={{
							shrink: true,
						}}
						error={taskNameError?.error || false}
						helperText={
							(taskNameError?.error && (
								<>
									<ErrorIcon />
									{taskNameError?.helperText || ''}
								</>
							)) ||
							''
						}
						inputRef={inputRefTaskName}
					/>
					{formDetails?.taskName && formDetails?.taskName?.trim() ? (
						<Box className='accomplish-task-actions'>
							<OKRButton
								className='acc-task-cancel-btn'
								id={'acc-task-cancel-btn'}
								icon={<CancelIcon />}
								handleClick={handleCancelTask}
							/>
							<OKRButton
								className={`acc-task-save-btn ${
									(!props.editorText || props.editorText.trim() === '') && 'btn-disabled'
								}`}
								id={'acc-task-save-btn'}
								icon={<TickIcon />}
								handleClick={handleAddNewTask}
							/>
						</Box>
					) : (
						<></>
					)}

					<Box className='set-timeline-area'>
						<Box
							className={`calender-date ${
								taskDueDateError?.type === 'taskDueDate' && taskDueDateError?.helperText ? 'calender-date-error' : ''
							}`}
						>
							<Box className='timeline-field'>
								<Box className='calendar-btn'>
									<ReactDateRangePicker
										type={'OneOnOneTask'}
										calendarTitle={t('dueDateCalenderTitle')}
										startDateValue={null}
										selectedCycleDetails={curCycleData || {}}
										minimumDate={addTaskStartDateValue ? new Date(addTaskStartDateValue) : new Date()}
										maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
										handleDateSelection={(
											range: any,
											start: any,
											end: any,
											selectionType: any,
											isCycleChanged: any
										) => {
											range && setCompleteBy(range);
											start && handleAddTaskDueDateChange(start);
										}}
										isDateRangeTextFieldVisible={true}
										isOnlyDueDateVisible={false}
										allCycleDetails={[]}
										isCycleVisible={false}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.ONE}
										selectionType={'single'}
										selectedDateRange={completeByDate}
										setSelectedDateRange={setCompleteBy}
										placeholderText={t('selectedDate')}
										isDatePickerDisable={false}
										isResetButtonVisible={true}
										handleResetButtonClick={() => {
											handleResetButtonClick(-1, formDetails?.tasksDetails);
										}}
									/>

									{taskDueDateError?.type === 'taskDueDate' && taskDueDateError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {taskDueDateError?.helperText}
										</Typography>
									) : (
										<></>
									)}
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='global-task-row-head'>
				<Box className='status-switch'>
					<FormControlLabel
						control={<Switch name='isMyPostFilter' onChange={(e) => toggleGroupBySources(e)} />}
						label={t('groupBySources')}
					/>
				</Box>
				<Box className='global-task-head-right'>
					<GlobalTaskFilter
						{...props}
						t={t}
						handleFilterChanged={handleFilterChanged}
						handleCloseChip={handleCloseChip}
						clearFilter={clearFilter}
						appliedFilter={appliedFilter}
						filterCondition={filterCondition}
					/>

					<Box className='user-search'>
						<TextField
							className='search-text-field'
							id='user-src-field'
							placeholder={t('searchPeople')}
							fullWidth
							value={searchValue}
							onChange={(e) => handleSearchClicked(e)}
							onKeyDown={(e) => searchClicked(e)}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<SearchIcon />
									</InputAdornment>
								),
							}}
						/>
						{searchTextArray && (
							<Box className='user-search-chip'>
								<List>
									<ListItem>
										{searchTextArray.length > 20 ? (
											<Tooltip title={searchTextArray} arrow>
												<Chip
													label={searchTextArray.substring(0, 20) + '...'}
													onDelete={clearSearch}
													deleteIcon={
														<span>
															<CrossIcon />
														</span>
													}
												/>
											</Tooltip>
										) : (
											<Chip
												label={searchTextArray}
												onDelete={clearSearch}
												deleteIcon={
													<span>
														<CrossIcon />
													</span>
												}
											/>
										)}
									</ListItem>
								</List>
							</Box>
						)}
					</Box>
				</Box>
			</Box>
			{isGroupBySourceSelected ? (
				<Box className='sources-collapsible'>
					{loader && <LinearLoader />}
					{formDetails?.taskSourceDetails && formDetails?.taskSourceDetails.length ? (
						formDetails?.taskSourceDetails.map((item: any) => (
							<Box
								className={`sources-collapsible-body ${
									open.taskExpand && open.sourceId === item.sourceId ? 'expand-row' : ''
								}`}
							>
								<Box className='sources-collapsible-head'>
									<Box className='sources-collapsible-head-content'>
										<Box className='rotating-arrow' onClick={(e) => handleCollapseTask(e, item.sourceId)}>
											<RightArrowIcon />
										</Box>
										<Box>
											<Typography variant='h4'>
												{getGlobalTaskSourceDetails(item.sourceId)} ({item.taskCount})
											</Typography>
										</Box>
									</Box>
								</Box>
								<Collapse
									className='sources-collapsible-content'
									in={open.taskExpand && open.sourceId === item.sourceId}
									timeout='auto'
									unmountOnExit
								>
									<GlobalTasksList
										{...props}
										formDetails={formDetails}
										isGroupBySourceSelected={isGroupBySourceSelected}
										globalTaskRequest={globalTaskRequest}
										handleTaskUpdate={handleTaskUpdate}
										handleEditTaskOpen={handleEditTaskOpen}
										handleEditTaskClose={handleEditTaskClose}
										handleTaskChange={handleTaskChange}
										handleTaskOnEnterEdit={handleTaskOnEnterEdit}
										showLoadMore={showLoadMore}
										fetchGlobalTask={fetchGlobalTask}
										pageIndex={pageIndex}
										currentSort={currentSort}
										sortOrder={sortOrder}
										handleSortData={handleSortData}
										curCycleData={curCycleData}
										startDateValue={startDateValue}
										maxDateValue={maxDateValue}
										handleDueDateChangeInList={handleDueDateChangeInList}
										handleResetButtonClick={handleResetButtonClick}
										loader={loader}
										setLoader={setLoader}
									/>
								</Collapse>
							</Box>
						))
					) : (
						<Box className='welcome-content'></Box>
					)}
				</Box>
			) : (
				<>
					<GlobalTasksList
						{...props}
						formDetails={formDetails}
						isGroupBySourceSelected={isGroupBySourceSelected}
						globalTaskRequest={globalTaskRequest}
						handleTaskUpdate={handleTaskUpdate}
						handleEditTaskOpen={handleEditTaskOpen}
						handleEditTaskClose={handleEditTaskClose}
						handleTaskChange={handleTaskChange}
						handleTaskOnEnterEdit={handleTaskOnEnterEdit}
						showLoadMore={showLoadMore}
						fetchGlobalTask={fetchGlobalTask}
						pageIndex={pageIndex}
						currentSort={currentSort}
						sortOrder={sortOrder}
						handleSortData={handleSortData}
						curCycleData={curCycleData}
						startDateValue={startDateValue}
						maxDateValue={maxDateValue}
						handleDueDateChangeInList={handleDueDateChangeInList}
						changeDate={changeDate}
						setChangeDate={setChangeDate}
						handleResetButtonClick={handleResetButtonClick}
						loader={loader}
						setLoader={setLoader}
					/>
				</>
			)}
			<DialogComponent
				module='information'
				message={t('unSavedItemAlert')}
				modalOpen={showAlertDialog}
				handleCloseModal={handleDialogCancelClick}
			/>
		</>
	);
};
