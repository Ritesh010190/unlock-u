import * as React from 'react';
import { Box, Checkbox, TextField, Typography } from '@material-ui/core';
import { BorderCheckboxIcon, CalendarIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { getMonthDateYear, getTime } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { DeleteIcon } from '../../../config/svg/CommonSvg';

export const GenerateTaskList: React.FC<any> = (props: any) => {
	const {
		isOther,
		t,
		task,
		taskIndex,
		handleCompleteTask,
		handleCancelUpdate,
		handleBlurTask,
		handleTaskOnEnter,
		handleDeleteTask,
		handleEditMode,
		handleTaskChange,
	} = props;

	return (
		<Box className='accomplish-task'>
			<Box className='one-on-one-task-row'>
				<Box className='ans-box'>
					<Box className={`accomplish-ans-box ${isOther ? 'not-editable' : ''}`}>
						<Box
							className={`accomplish-task-box ${task.isCompleted ? 'completed-task' : task.disabled ? 'disabled' : ''}`}
						>
							<Box
								className={`task-box ${!isOther ? 'task-view-only' : ''} ${task.isEditMode ? 'task-is-active' : ''}`}
							>
								<Checkbox
									disabled={isOther || task.disabled}
									className='task-checkbox'
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									aria-label='Task Checkbox'
									checked={task.isCompleted}
									onChange={handleCompleteTask}
								/>
								{!task.openEditMode && !isOther ? (
									<Typography onClick={(e) => handleEditMode(e, taskIndex)}>{task.taskName}</Typography>
								) : (
									<TextField
										className={`accomplish-answer ${task.isEditMode || isOther ? 'accomplish-ans-edit' : ''}`}
										placeholder={t('Add Task')}
										autoFocus
										multiline
										disabled={isOther}
										value={task.taskName}
										inputProps={{ maxLength: 150 }}
										onChange={(e) => handleTaskChange(e, taskIndex)}
										onBlur={(e) => handleBlurTask(e, taskIndex)}
										onKeyDown={(e) => handleTaskOnEnter(e, task)}
									/>
								)}
							</Box>

							{isOther ? (
								<></>
							) : task?.openEditMode && task?.taskName && task?.taskName.trim() ? (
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
										// handleClick={(e) => {
										// 	handleTaskUpdate(task);
										// }}
									/>
								</Box>
							) : (
								<></>
							)}
						</Box>

						<Box className='set-timeline-area'>
							<Box className='calender-date'>
								<Box className='timeline-field'>
									<Box className='calendar-btn'>
										<OKRButton
											disabled={isOther}
											tooltipClassName='tooltip-layout3'
											text={task?.dueDate ? getMonthDateYear(task?.dueDate) : getMonthDateYear(new Date())}
											icon={<CalendarIcon />}
										/>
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
