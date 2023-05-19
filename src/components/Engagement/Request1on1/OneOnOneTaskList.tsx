import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Avatar, Box, Button, InputAdornment, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { ErrorIcon } from '../../../config/svg/formElementIcons';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import noRecordImg from '../../../images/no-found-notes.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { Enums } from '../../../config/enums';
import { getLocalStorageItem } from '../../../services/StorageService';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { GenerateTaskList } from './GenerateTaskList';
import { CrossIcon } from '../../../config/svg/CommonSvgIcon';
import { getUserName } from '../../../config/utils';

export const OneOnOneTaskList: React.FC<any> = (props: any) => {
	const {
		isOther = false,
		openLaunchForm,
		formDetails,
		handleTaskOnChange,
		handleTaskOnEnterCreate,
		handleCancelTask,
		handleAddNewTask,
		handleAddTaskDueDateChange,
		completeByDate,
		setCompleteBy,
		taskDueDateError,
		taskNameError,
		handleCompleteTask,
		handleDeleteTask,
		handleEditMode,
		handleBlurTask,
		handleTaskChange,
		handleTaskOnEnterEdit,
		handleDueDateChangeInList,
		handleCancelUpdate,
		handleTaskUpdate,
		taskListHeight,
		userDetail,
		handleAssignUserOnChange,
		isUserAssigned,
		handleAssignUserListChange,
	} = props;
	const { t } = useTranslation();
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 12);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	return (
		<>
			{isOther ? (
				<></>
			) : (
				<Box className='one-on-one-task-row task-head-row assigned-user-task' >
					<Box className='ans-box helperText-bottom'>
						<TextField
							fullWidth
							className={`accomplish-answer ${
								formDetails?.taskName && formDetails?.taskName?.trim() && formDetails?.taskDueDate
									? 'accomplish-ans-edit'
									: ''
							}`}
							name={'taskName'}
							multiline
							placeholder={t('Create a Task')}
							value={formDetails?.taskName}
							onChange={handleTaskOnChange}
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
						/>
						{formDetails?.taskName && formDetails?.taskName?.trim() && formDetails?.taskDueDate ? (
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
									// disabled={showEditor && disableBtn === true}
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
											startDateValue={null}
											selectedCycleDetails={curCycleData || {}}
											minimumDate={startDateValue ? new Date(startDateValue) : new Date()}
											// minimumDate={
											// 	userDetail && userDetail?.organisationCreatedOnDate
											// 		? new Date(userDetail?.organisationCreatedOnDate)
											// 		: startDateValue
											// 		? new Date(startDateValue)
											// 		: new Date()
											// }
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
						<Box className='assigned-user-box'>
							<Tooltip
								arrow
								title={
									isUserAssigned
										? `${t('removeAssignee')}`
										: `${t('assignTo')} ${openLaunchForm?.details?.firstName || ''} ${
												openLaunchForm?.details?.lastName || ''
										  }`
								}
							>
								<Box className={`user-avatar ${isUserAssigned ? 'assigned-user' : 'no-assigned-user'}`}>
									{isUserAssigned ? (
										Boolean(openLaunchForm?.details?.imagePath) ? (
											<Avatar
												className='avatar-default'
												alt={`${openLaunchForm?.details?.firstName} ${openLaunchForm?.details?.lastName}`}
												src={openLaunchForm?.details?.imagePath}
											/>
										) : (
											<Avatar>{getUserName(openLaunchForm?.details)}</Avatar>
										)
									) : Boolean(userDetail?.imagePath) ? (
										<Avatar
											className='avatar-default'
											alt={`${userDetail?.firstName} ${userDetail?.lastName}`}
											src={userDetail?.imagePath}
										/>
									) : (
										<Avatar>{getUserName(userDetail)}</Avatar>
									)}

									<Typography component={'span'} className='hover-action'>
										{isUserAssigned ? (
											<Button
												onClick={() => {
													handleAssignUserOnChange(false, `${userDetail?.employeeId}`);
												}}
											>
												<CrossIcon />
											</Button>
										) : (
											<Button
												onClick={() => {
													handleAssignUserOnChange(
														true,
														openLaunchForm?.details?.isReciver
															? openLaunchForm?.details?.requestedFrom
															: openLaunchForm?.details?.requestedTo
													);
												}}
											>
												<AddIconSvg />
											</Button>
										)}
									</Typography>
								</Box>
							</Tooltip>
						</Box>
					</Box>
				</Box>
			)}
			{!isOther &&
			formDetails?.tasksDetails &&
			formDetails?.tasksDetails?.myTasks &&
			formDetails?.tasksDetails?.myTasks.length ? (
				<>
					<Box className='count-head'>
						<Box className='count-head-text'>
							<Typography variant='h6'>
								{t('taskCompletedText', {
									currentTask: formDetails?.tasksDetails?.myTasks.filter((item: any) => item.isCompleted)?.length,
									totalTask: formDetails?.tasksDetails?.myTasks.length,
								})}
							</Typography>
						</Box>
					</Box>
					<Box
						className={`task-list-wrap task-list-self ${
							formDetails?.tasksDetails?.myTasks && formDetails?.tasksDetails?.myTasks.length > 5 ? 'scroll-active' : ''
						}`}
						style={{ maxHeight: taskListHeight.myHeight }}
						
					>
						{formDetails?.tasksDetails?.myTasks.map((record: any, index: number) => (
							<GenerateTaskList
								t={t}
								isOther={isOther}
								task={record}
								taskIndex={index}
								startDateValue={startDateValue}
								maxDateValue={maxDateValue}
								curCycleData={curCycleData}
								openLaunchForm={openLaunchForm}
								userDetail={userDetail}
								handleTaskOnEnterEdit={(e: any, task: any, taskIndex: number) =>
									handleTaskOnEnterEdit(e, task, taskIndex, formDetails?.tasksDetails?.myTasks)
								}
								handleTaskUpdate={handleTaskUpdate}
								handleCancelUpdate={(e: any, taskIndex: number) =>
									handleCancelUpdate(e, taskIndex, formDetails?.tasksDetails?.myTasks)
								}
								handleBlurTask={(e: any, taskIndex: number) =>
									handleBlurTask(e, taskIndex, formDetails?.tasksDetails?.myTasks)
								}
								handleEditMode={(e: any, taskIndex: number) =>
									handleEditMode(e, taskIndex, formDetails?.tasksDetails?.myTasks)
								}
								handleDeleteTask={(e: any) => {
									handleDeleteTask(e, record, openLaunchForm?.details || formDetails);
								}}
								handleTaskChange={(e: any, taskIndex: number) =>
									handleTaskChange(e, taskIndex, formDetails?.tasksDetails?.myTasks)
								}
								handleDueDateChangeInList={(e: any, taskIndex: number, dateRange: any) =>
									handleDueDateChangeInList(e, taskIndex, dateRange, formDetails?.tasksDetails?.myTasks)
								}
								handleCompleteTask={(e: any) =>
									handleCompleteTask(
										e,
										record,
										formDetails?.tasksDetails?.myTasks,
										openLaunchForm?.details || formDetails
									)
								}
								handleAssignUserListChange={(taskIndex: number, isUserAssigned: boolean) =>
									handleAssignUserListChange(taskIndex, formDetails?.tasksDetails?.myTasks, isUserAssigned)
								}
							/>
						))}
					</Box>
				</>
			) : (!isOther && !formDetails?.tasksDetails) ||
			  (!isOther && formDetails?.tasksDetails?.myTasks && formDetails?.tasksDetails?.myTasks.length === 0) ? (
				<Box className='count-head'>
					<Box className='count-head-no-task'>
						<Box className='no-task-img'>
							<AnimatedIcon
								className='no-record-img'
								width={'100'}
								type='image/svg+xml'
								alt={'No Task'}
								imagePath={noRecordImg}
							/>
						</Box>
						<Box className='no-task-content'>
							<Typography variant='h6'>{t('noTaskDes')}</Typography>
							{/* <Typography variant='h6'>{t('noTaskDes')}</Typography> */}
						</Box>
					</Box>
				</Box>
			) : (
				<></>
			)}
			{isOther &&
			formDetails?.tasksDetails &&
			formDetails?.tasksDetails?.otherTasks &&
			formDetails?.tasksDetails?.otherTasks.length ? (
				<>
					<Box className='count-head'>
						<Box className='count-head-text'>
							<Typography variant='h6'>
								{t('taskCompletedText', {
									currentTask: formDetails?.tasksDetails?.otherTasks.filter((item: any) => item.isCompleted)?.length,
									totalTask: formDetails?.tasksDetails?.otherTasks.length,
								})}
							</Typography>
							{/* <Typography variant='h6'>{t('taskCompletedText', { currentTask: 1, totalTask: 10 })}</Typography> */}
						</Box>
					</Box>
					<Box
						className={`task-list-wrap task-list-wrap-other ${
							formDetails?.tasksDetails?.otherTasks && formDetails?.tasksDetails?.otherTasks.length > 5
								? 'scroll-active'
								: ''
						}`}
						style={{ maxHeight: taskListHeight.otherHeight }}
					>
						{formDetails?.tasksDetails?.otherTasks.map((record: any) => (
							<GenerateTaskList t={t} isOther={isOther} task={record} userDetail={userDetail} />
						))}
					</Box>
				</>
			) : (isOther && !formDetails?.tasksDetails) ||
			  (isOther && formDetails?.tasksDetails?.otherTasks && formDetails?.tasksDetails?.otherTasks.length === 0) ? (
				<Box className='count-head'>
					<Box className='count-head-no-task'>
						<Box className='no-task-img'>
							<AnimatedIcon
								className='no-record-img'
								width={'100'}
								type='image/svg+xml'
								alt={'No Task'}
								imagePath={noRecordImg}
							/>
						</Box>
						<Box className='no-task-content'>
							<Typography variant='h6'>{t('noTaskCreated')}</Typography>
							{/* <Typography variant='h6'>{t('noTaskDes')}</Typography> */}
						</Box>
					</Box>
				</Box>
			) : (
				<></>
			)}
		</>
	);
};
