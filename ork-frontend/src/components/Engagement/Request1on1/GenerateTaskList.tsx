import * as React from 'react';
import { Avatar, Box, Button, Checkbox, FormControlLabel, TextField, Tooltip, Typography } from '@material-ui/core';
import { BorderCheckboxIcon, CalendarIcon, CheckedIcon, ErrorIcon } from '../../../config/svg/formElementIcons';
import { getMonthDateYear, getTime, getUserName } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { AddIconSvg, DashIcon, DeleteIcon } from '../../../config/svg/CommonSvg';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import { CrossIcon } from '../../../config/svg/CommonSvgIcon';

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
		openLaunchForm,
		handleAssignUserListChange,
		userDetail,
	} = props;
	// const [loadTask, setLoadTask] = React.useState<any>();
	// React.useEffect(() => {
	// 	setTimeout(() => {
	// 		setLoadTask(task);
	// 	}, 800);
	// });

	return (
		<Box className={`accomplish-task ${task.isCompleted && task.disabled ? 'edit-mode' : ''}`}>
			<Box className='one-on-one-task-row'>
				<Box className={`ans-box helperText-bottom`}>
					<Box className={`accomplish-ans-box ${isOther ? 'not-editable' : ''}`}>
						<Box
							className={`accomplish-task-box ${
								task.isCompleted ? 'completed-task' : task.disabled ? 'disabled' : ''
							} `}
							//style={task?.isError ? { border: '1px solid red', borderRadius: '6px 6px 0 6px' } : {}}
						>
							<>
								<FormControlLabel
									control={
										<Checkbox
											disabled={isOther || task.disabled || task?.assignedTo !== userDetail?.employeeId}
											className='task-checkbox'
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											checked={task.isCompleted}
											onChange={handleCompleteTask}
										/>
									}
									label='Task Checkbox'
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
							<Box className={`calender-date ${task?.isError ? 'eng-calender-date-error' : ''}`}>
								<Box className='timeline-field'>
									<Box className={`calendar-btn ${task?.isError ? 'show-red' : ''}`}>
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
										{task?.isError ? (
											<Typography
												id={`due_date_Copy_Error_${task?.taskId}_${taskIndex}`}
												style={{ display: 'none' }}
												className='error-field'
											>
												<ErrorIcon /> Please select a due date
											</Typography>
										) : null}
									</Box>
								</Box>
							</Box>
						</Box>
						{isOther ? (
							<></>
						) : task?.isCompleted ? (
							<Box className='assigned-user-box disabled'>
								<Box className='user-avatar assigned-user'>
									{task?.assignedTo === userDetail?.employeeId ? (
										<>
											{Boolean(userDetail?.imagePath) ? (
												<Avatar
													className='avatar-default'
													alt={`${userDetail?.firstName} ${userDetail?.lastName}`}
													src={userDetail?.imagePath}
												/>
											) : (
												<Avatar>
													{getUserName({
														fullName: '',
														firstName: userDetail?.firstName,
														lastName: userDetail?.lastName,
													})}
												</Avatar>
											)}
										</>
									) : (
										<>
											{Boolean(task?.assignedImagePath) ? (
												<Avatar
													className='avatar-default'
													alt={`${task?.assignedByFirstName} ${task?.assignedByLastName}`}
													src={task?.assignedByImagePath}
												/>
											) : (
												<Avatar>
													{getUserName({
														fullName: '',
														firstName: task?.assignedByFirstName,
														lastName: task?.assignedByLastName,
													})}
												</Avatar>
											)}
										</>
									)}
								</Box>
							</Box>
						) : (
							<Box className='assigned-user-box'>
								<Tooltip
									arrow
									title={
										!isOther && userDetail?.employeeId === task?.assignedBy
											? task?.assignedTo === userDetail?.employeeId
												? `${t('assignTo')}  ${openLaunchForm?.details?.firstName || ''} ${
														openLaunchForm?.details?.lastName || ''
												  }`
												: `${t('removeAssignee')}`
											: ''
									}
								>
									<Box
										className={`user-avatar assigned-user ${
											!isOther && userDetail?.employeeId === task?.assignedBy ? '' : 'assigned-tooltip'
										}`}
									>
										{task?.assignedTo === userDetail?.employeeId ? (
											<>
												{Boolean(userDetail?.imagePath) ? (
													<Avatar
														className='avatar-default'
														alt={`${userDetail?.firstName} ${userDetail?.lastName}`}
														src={userDetail?.imagePath}
													/>
												) : (
													<Avatar>
														{getUserName({
															fullName: '',
															firstName: userDetail?.firstName,
															lastName: userDetail?.lastName,
														})}
													</Avatar>
												)}
											</>
										) : (
											<>
												{Boolean(task?.assignedImagePath) ? (
													<Avatar
														className='avatar-default'
														alt={`${task?.assignedByFirstName} ${task?.assignedByLastName}`}
														src={task?.assignedByImagePath}
													/>
												) : (
													<Avatar>
														{getUserName({
															fullName: '',
															firstName: task?.assignedByFirstName,
															lastName: task?.assignedByLastName,
														})}
													</Avatar>
												)}
											</>
										)}
										{!isOther && userDetail?.employeeId === task?.assignedBy ? (
											<Typography component={'span'} className='hover-action'>
												{task?.assignedTo === userDetail?.employeeId ? (
													<Button
														onClick={(e: any) => {
															handleAssignUserListChange(taskIndex, true);
														}}
													>
														<AddIconSvg />
													</Button>
												) : (
													<Button
														onClick={(e: any) => {
															handleAssignUserListChange(taskIndex, false);
														}}
													>
														<CrossIcon />
													</Button>
												)}
											</Typography>
										) : (
											<></>
										)}
									</Box>
								</Tooltip>
								{/* )} */}
							</Box>
						)}
						{isOther || task.disabled ? (
							<></>
						) : (
							<OKRButton handleClick={handleDeleteTask} className='delete-btn' icon={<DeleteIcon />} />
						)}
					</Box>
				</Box>

				<Box className='assigned-by-box'>
					<Typography variant='body2'>
						{isOther && task?.assignedTo !== task?.assignedBy && (
							<>
								{t('assignedBy')}: {task?.assignedByFirstName} {task?.assignedByLastName}
							</>
						)}
						{!isOther && userDetail?.employeeId !== task?.assignedBy && (
							<>
								{t('assignedBy')}: {openLaunchForm?.details?.firstName} {openLaunchForm?.details?.lastName}
							</>
						)}
					</Typography>
				</Box>
			</Box>
		</Box>
	);
};
