import * as React from 'react';
import { Box, Checkbox, TextField, Typography } from '@material-ui/core';
import { BorderCheckboxIcon, CalendarIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { getMonthDateYear, getTime } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { DeleteIcon } from '../../../config/svg/CommonSvg';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';

export const GenerateTaskList: React.FC<any> = (props: any) => {
	const {
		isOther,
		t,
		task,
		taskIndex,
		handleCompleteTask,
		handleCancelUpdate,
		handleBlurTask,
		handleTaskOnEnterEdit,
		handleDeleteTask,
		handleEditMode,
		handleTaskChange,
		handleTaskUpdate,
		startDateValue,
		maxDateValue,
		curCycleData,
		handleDueDateChangeInList,
	} = props;
	// const [loadTask, setLoadTask] = React.useState<boolean>(false);
	// React.useEffect(() => {
	// 	setTimeout(() => {
	// 		setLoadTask(task);
	// 	}, 800);
	// });
	return (
		<Box className={`accomplish-task ${task.isCompleted && task.disabled ? 'edit-mode' : ''}`}>
			<Box className='one-on-one-task-row'>
				<Box className={`ans-box`}>
					<Box className={`accomplish-ans-box ${isOther ? 'not-editable' : ''}`}>
						<Box
							className={`accomplish-task-box ${task.isCompleted ? 'completed-task' : task.disabled ? 'disabled' : ''}`}
						>
							<>
								<Checkbox
									disabled={isOther || task.disabled}
									className='task-checkbox'
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									aria-label='Task Checkbox'
									checked={task.isCompleted}
									onChange={handleCompleteTask}
								/>
								{/* {!task.openEditMode && !isOther ? (
									<Typography onClick={(e) => handleEditMode(e, taskIndex)}>{task.taskName}</Typography>
								) : (   )}*/}
								<TextField
									className={`accomplish-answer ${task.isEditMode ? 'accomplish-ans-edit' : ''}`}
									placeholder={t('Add Task')}
									disabled={isOther || task.disabled || task.isCompleted}
									value={task.taskName}
									multiline
									inputProps={{ maxLength: 150 }}
									onChange={(e) => handleTaskChange(e, taskIndex)}
									onBlur={(e) => handleBlurTask(e, taskIndex)}
									onKeyDown={(e) => handleTaskOnEnterEdit(e, task, taskIndex)}
								/>
							</>

							{isOther ? (
								<></>
							) : task?.isEditMode ? (
								<Box className='accomplish-task-actions'>
									<OKRButton
										className='acc-task-cancel-btn'
										id='acc-task-cancel-btn'
										icon={<CancelIcon />}
										handleClick={(e: any) => {
											handleCancelUpdate(e, taskIndex);
										}}
									/>
									<OKRButton
										className='acc-task-save-btn'
										id='acc-task-save-btn'
										icon={<TickIcon />}
										disabled={task?.taskName && task?.taskName.trim() && task?.dueDate ? false : true}
										handleClick={(e: any) => {
											handleTaskUpdate(e, task, taskIndex);
										}}
									/>
								</Box>
							) : (
								<></>
							)}
						</Box>

						<Box className={`set-timeline-area ${task.isCompleted || isOther ? 'no-cal-icon' : ''}`}>
							<Box className='calender-date'>
								<Box className='timeline-field'>
									<Box className='calendar-btn'>
										{isOther || task.disabled || task.isCompleted ? (
											<OKRButton
												disabled={true}
												tooltipClassName='tooltip-layout3'
												text={task?.dueDate ? getMonthDateYear(task?.dueDate) : getMonthDateYear(new Date())}
												icon={<CalendarIcon />}
											/>
										) : (
											<ReactDateRangePicker
												type={'OneOnOneTask'}
												startDateValue={task?.dueDate || null}
												selectedCycleDetails={curCycleData || {}}
												minimumDate={startDateValue ? new Date(startDateValue) : new Date()}
												maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
												handleDateSelection={(range: any, start: any) => {
													start && handleDueDateChangeInList(start, taskIndex, range);
												}}
												isDateRangeTextFieldVisible={true}
												isOnlyDueDateVisible={false}
												allCycleDetails={[]}
												isCycleVisible={false}
												isEndOfMonthVisible={false}
												numberOfCalendars={Enums.ONE}
												selectionType={'single'}
												selectedDateRange={task?.momentDueDate || null}
												setSelectedDateRange={(range: any) => {
													// console.log('setSelectedDateRange ===>', range);
												}}
												placeholderText={t('selectedDate')}
												isDatePickerDisable={false}
											/>
										)}
									</Box>
								</Box>
							</Box>
						</Box>

						{/* <Box className='timestamp'>
							<Typography variant='body2'>
								<>
									{task.isCompleted ? (
										<>Completed {task.isUpdatingMode ? '...' : getTime(task.completedDate)}</>
									) : (
										<>Created {getTime(task.createdOn)}</>
									)}
								</>
							</Typography>
						</Box> */}

						{isOther || task.disabled ? (
							<></>
						) : (
							<OKRButton handleClick={handleDeleteTask} className='delete-btn' icon={<DeleteIcon />} />
						)}
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
