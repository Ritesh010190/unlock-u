import React from 'react';
import { Avatar, Box, Checkbox, List, TextField, Tooltip, Typography } from '@material-ui/core';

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

export const TaskListDetails: React.FC<any> = (props: any) => {
	const {
		allTaskList,
		showLoadMore,
		pageIndexVal,
		fetchGlobalTask,
		loader,
		filterDetails,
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
	} = props;
	const { t } = useTranslation();
	const userDetail: any = getUserDetails();
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 60);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 120);

	const convertTaskDetailsForQuickLinks = (task: any) => {
		console.log(task);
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
		return defaultFormDetails;
	};

	console.log('TaskListDetails ===> allTaskList ===>', allTaskList);

	return (
		<Box className='task-list-panel-area full-rectangular-card'>
			{allTaskList && allTaskList.length === Enums.ZERO ? (
				<>No Data Found</>
			) : allTaskList && allTaskList.length ? (
				<>
					<Box className='task-list-panel-head'>
						<Typography variant='h6'>{`Tasks (${allTaskList.length})`}</Typography>
					</Box>
					{allTaskList?.map((task: any, index: number) => (
						<Box className='task-list-panel' key={`global_task_list_item_index_${index + 1}`}>
							<Box className='task-list-panel-left'>
								<Box className='task-name-box'>
									<Checkbox
										className='task-checkbox'
										icon={<BorderCheckboxIcon />}
										checkedIcon={<CheckedIcon />}
										checked={task?.isCompleted || false}
										// disabled={!task?.isEditEnable}
										aria-label='Task Checkbox'
									/>
									<Box className='task-name'>
										{/* <Typography
											onclick={(e: any) => {
												if (task?.isEditEnable) {
													handleTaskNameClick(e, task, index);
												}
											}}
										>
											{task?.taskName || ''}
										</Typography> */}
										<Box
											className={`task-name ${task?.isEditEnable && task?.isEditMode ? 'edit-mode-on' : ''}`}
											onClick={(event) => {
												task?.isEditEnable && handleTaskNameClick(event, task, index);
											}}
										>
											{task?.isEditEnable && task?.isEditMode ? (
												<Box className='edit-task-field'>
													<TextField
														ref={(ref) => ref && ref.focus()}
														rows={2}
														multiline
														disabled={task.isCompleted}
														value={task.taskName}
														autoFocus
														fullWidth
														onChange={(e) => handleTaskChange(e, index, task)}
														onKeyDown={(e) => handleTaskOnEnterEdit(e, index, task)}
														onFocus={(e) => {
															e.currentTarget.setSelectionRange(
																e.currentTarget.value.length,
																e.currentTarget.value.length
															);
															e.currentTarget.scrollTop = e.currentTarget.scrollHeight;
														}}
													/>
													<Box className='edit-task-actions'>
														<OKRButton
															className='edit-task-cancel'
															icon={<CancelIcon />}
															handleClick={(e) => {
																e.preventDefault();
																e.stopPropagation();
																handleEditTaskClose(e, index, task);
															}}
														/>
														<OKRButton
															className='edit-task-save'
															icon={<TickIcon />}
															disabled={task.taskName.trim() ? false : true}
															handleClick={(e: any) => {
																e.preventDefault();
																e.stopPropagation();
																handleTaskUpdate(task, false);
															}}
														/>
													</Box>
												</Box>
											) : (
												<Box className='task-after-edit'>
													<Typography>
														<Tooltip arrow title={task?.taskName || ''}>
															<span>{task?.taskName || ''}</span>
														</Tooltip>
													</Typography>
												</Box>
											)}
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									{task?.assignedBy?.employeeId && task?.assignedTo?.employeeId ? (
										<Box className='task-aligned-users'>
											{task?.assignedBy?.employeeId ? (
												<Box className='task-assigned-by'>
													<Tooltip arrow title={`${task?.assignedBy?.firstName} ${task?.assignedBy?.lastName}`}>
														{task?.assignedBy?.imagePath && task?.assignedBy?.imagePath.trim() !== '' ? (
															<Avatar src={task?.assignedBy?.imagePath} />
														) : task?.assignedBy?.firstName ? (
															<Avatar>{getUserName(task?.assignedBy)}</Avatar>
														) : (
															<></>
														)}
													</Tooltip>
													{task?.assignedBy?.employeeId !== task?.assignedTo?.employeeId ? (
														<Tooltip
															title={`Task requested by ${
																task?.assignedBy?.employeeId === userDetail?.employeeId
																	? 'you'
																	: task?.assignedBy?.firstName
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
											)}
											{task?.assignedTo?.employeeId && task?.assignedBy?.employeeId !== task?.assignedTo?.employeeId ? (
												<Box className='task-assigned-to'>
													<Tooltip arrow title={`${task?.assignedTo?.firstName} ${task?.assignedTo?.lastName}`}>
														{task?.assignedTo?.imagePath && task?.assignedTo?.imagePath.trim() !== '' ? (
															<Avatar src={task?.assignedTo?.imagePath} />
														) : task?.assignedTo?.firstName ? (
															<Avatar>{getUserName(task?.assignedTo)}</Avatar>
														) : (
															<></>
														)}
													</Tooltip>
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
							{task?.taskName ? (
								<TaskQuickLinks
									{...props}
									formDetails={convertTaskDetailsForQuickLinks(task)}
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
									handleKRLink={(e: any, selectedKR: any, task: any) => handleKRLinkOnEdit(e, selectedKR, task)}
									handleRemoveKR={(e: any) => handleRemoveKROnEdit(e, task)}
									isCreateTask={false}
								/>
							) : null}
						</Box>
					))}

					{/* <Box className='task-list-panel'>
						<Box className='task-list-panel-left'>
							<Box className='task-name-box'>
								<Checkbox
									className='task-checkbox'
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									aria-label='Task Checkbox'
								/>
								<Box className='task-name'>
									<Typography>
										Conducting user research through interviews, surveys, and usability tests is a critical part of this
										process.
									</Typography>
								</Box>
							</Box>
						</Box>
						<Box className='task-list-panel-right'>
							<Box className='user-avatar-group'>
								<AvatarGroup className='avatar-count-group' max={1}>
									<Avatar alt='User Avtar'>NS</Avatar>
									<Avatar alt='User Avtar Count'>RS</Avatar>
								</AvatarGroup>
							</Box>
						</Box>
					</Box> */}
					{showLoadMore ? (
						<Box className='load-more-link'>
							<Typography
								onClick={() => {
									fetchGlobalTask(pageIndexVal || 0, 0);
								}}
								component={'span'}
							>
								{loader ? (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								) : (
									t('Load More')
								)}
							</Typography>
						</Box>
					) : (
						<></>
					)}
				</>
			) : (
				<></>
			)}
		</Box>
	);
};
