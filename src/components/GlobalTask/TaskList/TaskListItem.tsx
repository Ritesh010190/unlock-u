import React, { FC } from 'react';
import { Avatar, Box, Checkbox, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DeleteIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { AvatarGroup } from '@material-ui/lab';
import { TickIcon, UserAvtarIcon } from '../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../config/enums';
import { formatOneOnOneRequestDate, getUserDetails, getUserName } from '../../../config/utils';
import { AlignNewArrow } from '../../../config/svg/ArrowSvg';
import { CancelIcon } from '../../../config/svg/Action';
import { TaskQuickLinks } from '../TaskQuickLinks';
import moment from 'moment';
import { getLocalStorageItem } from '../../../services/StorageService';
import { useSelector } from 'react-redux';
import { TaskDelegatePopper } from '../TaskDelegatePopper';

export const TaskListItem: FC<any> = (props) => {
	const {
		handleTaskNameClick,
		handleTaskChange,
		handleTaskOnEnterEdit,
		handleEditTaskClose,
		handleTaskUpdate,
		handlePriorityChangeOnEdit,
		handleAddTaskDueDateChangeOnEdit,
		handleResetButtonClickOnEdit,
		onSelectedUserOnEdit,
		handleRemoveAssigneeOnEdit,
		handleKRLinkOnEdit,
		handleRemoveKROnEdit,
		handleCompleteTaskOnEdit,
		handleDeleteTaskOnEdit,
		defaultRecentUserList,
		setIsCreateLinkPopupOpen,
		callingFrom,
		highlightRedirectedTask = false,
		index,
		task,
	} = props;
	const { t } = useTranslation();
	const userDetail: any = getUserDetails();
	const { krList } = useSelector((state: any) => state.okrReducer);
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 60);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 120);

	const convertTaskDetailsForQuickLinks = (task: any, userFlag: boolean) => {
		const defaultFormDetails = {
			taskName: task?.taskName || '',
			priority: task?.priorityId || Enums.ONE,
			taskDueDate: task?.dueDate ? new Date(task?.dueDate) : null,
			assignedTo: userFlag
				? task?.assignedTo && task?.assignedTo?.employeeId
					? task?.assignedTo?.employeeId
					: Enums.ZERO
				: Enums.ZERO,
			userDetails: userFlag ? task?.assignedTo || null : null,
			goalTypeId: task?.goalTypeId, // task?.goalTypeId === Enums.TWO ? task?.goalTypeId : Enums.ZERO,
			goalId:
				task?.goalLinkDetails?.isActive === false
					? Enums.ZERO
					: task?.goalTypeId === Enums.ZERO
					? Enums.ZERO
					: task?.goalId || Enums.ZERO,
			linkedKRDetails: task?.goalLinkDetails
				? {
						...task?.goalLinkDetails,
				  }
				: null,
			createdOn: task?.createdOn || null,
			completeDate: task?.completeDate || null,
			taskType: task?.taskType || '',
			taskTypeId: task?.taskTypeId || 0,
			requestLinkDetails: task?.requestLinkDetails || null,
			dueDateText: task?.dueDateText || '',
			isOverDue: task?.isOverDue || false,
			overDueText: task?.overDueText || '',
			isEditEnable: task?.isCompleted ? false : task?.isEditEnable || false,
		};

		return defaultFormDetails;
	};

	return (
		<Box
			className={`task-list-panel ${highlightRedirectedTask === task?.taskId ? 'highlight-task' : ''}`}
			key={`global_task_list_item_index_${index + 1}`}
			id={`global_task_list_item_index_${task?.taskId}`}
		>
			<Box className='task-list-panel-left'>
				<Box className='task-name-box textfield-wrap'>
					<Checkbox
						className='task-checkbox'
						icon={<BorderCheckboxIcon />}
						checkedIcon={<CheckedIcon />}
						checked={task?.isCompleted || false}
						disabled={!task?.isEditEnable}
						aria-label='Task Checkbox'
						onChange={(e: any) => handleCompleteTaskOnEdit(e, task)}
					/>

					<Box
						className={`task-name ${task?.isEditEnable && task?.isEditMode ? 'edit-mode-on' : ''}`}
						onClick={(event) => {
							task?.assignedBy?.employeeId === userDetail?.employeeId && handleTaskNameClick(event, task, index);
						}}
					>
						{task?.isEditEnable && task?.isEditMode ? (
							<Box className='edit-task-field'>
								<TextField
									ref={(ref) => ref && ref.focus()}
									maxRows={3}
									inputProps={{ maxLength: 150 }}
									multiline
									disabled={
										task?.assignedBy?.employeeId === userDetail?.employeeId ? (task.isCompleted ? true : false) : true
									}
									value={task.taskName}
									autoFocus
									fullWidth
									onChange={(e) => handleTaskChange(e, index, task)}
									onKeyDown={(e) => handleTaskOnEnterEdit(e, index, task)}
									onFocus={(e) => {
										e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length);
										e.currentTarget.scrollTop = e.currentTarget.scrollHeight;
									}}
								/>
							</Box>
						) : (
							<Box className='task-after-edit'>
								{/* <Typography>
									{task?.assignedBy?.employeeId && task?.assignedTo?.employeeId ? (
										task?.assignedBy?.employeeId !== task?.assignedTo?.employeeId ? (
											<Tooltip
												arrow
												title={`${task?.assignedBy?.firstName} ${task?.assignedBy?.lastName} delegated the task to ${task?.assignedTo?.firstName} ${task?.assignedTo?.lastName}`}
											>
												<span>{task?.taskName || ''}</span>
											</Tooltip>
										) : (
											<Tooltip arrow title={`Delegated to me`}>
												<span>{task?.taskName || ''}</span>
											</Tooltip>
										)
									) : (
										<></>
									)}
								</Typography> */}
								<Typography>{task?.taskName || ''}</Typography>
							</Box>
						)}
					</Box>

					{task?.taskName ? (
						<Box className='action-btn-wrap'>
							<TaskQuickLinks
								{...props}
								krList={krList}
								formDetails={convertTaskDetailsForQuickLinks(task, true)}
								setFormDetails={() => {}}
								handlePriorityChange={(e: any, taskType: number) => handlePriorityChangeOnEdit(e, taskType, task)}
								handleAddTaskDueDateChange={(value: any, range: any) =>
									handleAddTaskDueDateChangeOnEdit(value, range, task)
								}
								curCycleData={curCycleData}
								startDateValue={startDateValue}
								maxDateValue={maxDateValue}
								completeByDate={task?.dueDate ? moment(new Date(task?.dueDate)) : null}
								setCompleteBy={() => {}}
								handleResetButtonClick={() => handleResetButtonClickOnEdit(task)}
								onSelectedUser={(user: any) => onSelectedUserOnEdit(user, task)}
								handleRemoveAssignee={(e: any) => handleRemoveAssigneeOnEdit(e, task)}
								handleKRLink={(e: any, selectedKR: any) => handleKRLinkOnEdit(e, selectedKR, task)}
								handleRemoveKR={(e: any) => handleRemoveKROnEdit(e, task)}
								isCreateTask={false}
								isActionable={task?.assignedBy?.employeeId === userDetail?.employeeId ? true : false} // task?.isEditEnable
								setIsCreateLinkPopupOpen={setIsCreateLinkPopupOpen}
								callingFrom={callingFrom}
								isKRandDueDateRemove={
									callingFrom === 'GlobalTask' || callingFrom === 'KrTask'
										? task?.taskTypeId === Enums.ONE ||
										  task?.taskTypeId === Enums.TWO ||
										  task?.taskTypeId === Enums.THREE
											? true
											: task?.assignedBy?.employeeId === userDetail?.employeeId
											? false
											: true
										: task?.assignedBy?.employeeId === userDetail?.employeeId
										? false
										: true
								}
							/>
							{task?.isEditEnable && task?.isEditMode ? (
								<Box className='textfield-action-btn'>
									<OKRButton
										className='cancel-btn'
										icon={<CancelIcon />}
										handleClick={(e) => {
											e.preventDefault();
											e.stopPropagation();
											handleEditTaskClose(e, index, task);
										}}
									/>
									<OKRButton
										className='save-btn'
										icon={<TickIcon />}
										disabled={task.taskName.trim() ? false : true}
										handleClick={(e: any) => {
											e.preventDefault();
											e.stopPropagation();
											handleTaskUpdate(task, false, index);
										}}
									/>
								</Box>
							) : (
								<></>
							)}
						</Box>
					) : (
						<></>
					)}
				</Box>
			</Box>
			<Box className='task-list-panel-right'>
				<Box className='user-avatar-group'>
					{task?.assignedBy?.employeeId && task?.assignedTo?.employeeId ? (
						<Box className='task-aligned-users'>
							{task?.assignedBy?.employeeId !== task?.assignedTo?.employeeId ? (
								<Box className='task-assigned-by'>
									<Tooltip
										arrow
										title={`${task?.assignedBy?.firstName} ${task?.assignedBy?.lastName} delegated the task to ${task?.assignedTo?.firstName} ${task?.assignedTo?.lastName}`}
									>
										{task?.assignedBy?.imagePath && task?.assignedBy?.imagePath.trim() !== '' ? (
											<Avatar
												src={task?.assignedBy?.imagePath}
												className={task?.assignedBy?.isActive ? '' : 'disable-user'}
											/>
										) : task?.assignedBy?.firstName ? (
											<Avatar className={task?.assignedBy?.isActive ? '' : 'disable-user'}>
												{getUserName(task?.assignedBy)}
											</Avatar>
										) : (
											<></>
										)}
									</Tooltip>

									<Box className='align-arrow'>
										<AlignNewArrow />
									</Box>
								</Box>
							) : (
								<Box className='task-assigned-by'>
									<Tooltip arrow title={`Delegated to me`}>
										{task?.assignedBy?.imagePath && task?.assignedBy?.imagePath.trim() !== '' ? (
											<Avatar
												src={task?.assignedBy?.imagePath}
												className={task?.assignedBy?.isActive ? '' : 'disable-user'}
											/>
										) : task?.assignedBy?.firstName ? (
											<Avatar className={task?.assignedBy?.isActive ? '' : 'disable-user'}>
												{getUserName(task?.assignedBy)}
											</Avatar>
										) : (
											<></>
										)}
									</Tooltip>
								</Box>
							)}
							{/* {task?.assignedBy?.employeeId ? (
								<Box className='task-assigned-by'>
									<Tooltip arrow title={`${task?.assignedBy?.firstName} ${task?.assignedBy?.lastName}`}>
										{task?.assignedBy?.imagePath && task?.assignedBy?.imagePath.trim() !== '' ? (
											<Avatar
												src={task?.assignedBy?.imagePath}
												className={task?.assignedBy?.isActive ? '' : 'disable-user'}
											/>
										) : task?.assignedBy?.firstName ? (
											<Avatar className={task?.assignedBy?.isActive ? '' : 'disable-user'}>
												{getUserName(task?.assignedBy)}
											</Avatar>
										) : (
											<></>
										)}
									</Tooltip>
									{task?.assignedBy?.employeeId !== task?.assignedTo?.employeeId ? (
										<Tooltip
											title={`Delegated by ${
												task?.assignedBy?.employeeId === userDetail?.employeeId ? 'you' : task?.assignedBy?.firstName
											}`}
											arrow
											placement='bottom-start'
										>
											<span className='align-arrow'>
												<AlignNewArrow />
											</span>
										</Tooltip>
									) : (
										<></>
									)}
								</Box>
							) : (
								<></>
							)} */}
							{task?.assignedTo?.employeeId && task?.assignedBy?.employeeId !== task?.assignedTo?.employeeId ? (
								<>
									<Box className='task-assigned-to'>
										<TaskDelegatePopper
											formDetails={convertTaskDetailsForQuickLinks(task, true)}
											onSelectedUser={(user: any) => onSelectedUserOnEdit(user, task)}
											handleRemoveAssignee={(e: any) => handleRemoveAssigneeOnEdit(e, task)}
											defaultRecentUserList={defaultRecentUserList}
											popperPosition={'bottom-end'}
											isActionable={
												task?.isCompleted
													? false
													: task?.isEditEnable &&
													  Boolean(task?.assignedBy?.employeeId === userDetail?.employeeId) &&
													  task?.assignedBy?.isActive
											}
											isCreateTask={false}
											setIsCreateLinkPopupOpen={setIsCreateLinkPopupOpen}
										/>
									</Box>
								</>
							) : task?.isEditEnable ? (
								<>
									<Box className='task-assigned-to'>
										<TaskDelegatePopper
											formDetails={convertTaskDetailsForQuickLinks(task, false)}
											onSelectedUser={(user: any) => onSelectedUserOnEdit(user, task)}
											handleRemoveAssignee={(e: any) => handleRemoveAssigneeOnEdit(e, task)}
											defaultRecentUserList={defaultRecentUserList}
											popperPosition={'bottom-end'}
											isActionable={
												task?.isCompleted
													? false
													: task?.isEditEnable &&
													  Boolean(task?.assignedBy?.employeeId === userDetail?.employeeId) &&
													  task?.assignedBy?.isActive
											}
											isCreateTask={false}
											setIsCreateLinkPopupOpen={setIsCreateLinkPopupOpen}
										/>
									</Box>
								</>
							) : (
								<></>
							)}
						</Box>
					) : (
						<></>
					)}
				</Box>
				{task?.isEditEnable ? (
					<Box className='task-list-actions'>
						<OKRButton
							handleClick={(e: any) => {
								handleDeleteTaskOnEdit(e, task);
							}}
							className='delete-btn'
							icon={<DeleteIcon />}
							title={t('delete')}
						/>
					</Box>
				) : (
					<></>
				)}
			</Box>
		</Box>
	);
};
