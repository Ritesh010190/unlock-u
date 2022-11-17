import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Box,
	Checkbox,
	List,
	ListItem,
	TextField,
	Typography,
	InputAdornment,
	ClickAwayListener,
	Tooltip,
	Chip,
} from '@material-ui/core';
import { OKRButton } from '../../../components/Common/OKRButton';
import { DeleteIcon, LinkIcon, UnLinkIcon } from '../../../config/svg/CommonSvg';
import { CheckedIcon, BorderCheckboxIcon } from '../../../config/svg/formElementIcons';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { NoRecord } from '../Cfr/NoRecord';
import NotesImg from '../../../images/no-found-notes.svg';
import AlertDialog from '../../Common/Dialog';
import {
	getCurrentUserDetails,
	getRandomBackgroundColor,
	getRandomColor,
	getTime,
	getUserName,
} from '../../../config/utils';
import { AddText } from '../Cfr/AddText';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';
import { Enums } from '../../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { getKrListing } from '../../../action/myGoal';
import _ from 'lodash';

export const WeeklyTasks: React.FC<any> = (props) => {
	const {
		setIsCfrUpdated,
		getTasks,
		type,
		okr,
		kr,
		tabSelected,
		taskStatus,
		tasks,
		isDataSaving,
		setIsDataSaving,
		showApiMsgs,
		isTaskEdited,
		setShowDialog,
		isPastCycle,
		setAllTasks,
		allTasks,
		canCheckInEdit,
	} = props;
	const { t } = useTranslation();
	const [openKrList, setOpenKrList] = useState<boolean>(false);
	const [openDeleteDialog, setOpenDeleteDialog] = React.useState<boolean>(false);
	const [deleteSelected, setDeleteSelected] = React.useState<any>({});
	const [taskText, setTaskText] = React.useState<string>('');
	const [taskCount, setTaskCount] = React.useState<any>({ totalTask: 0 });
	const [editorText, setEditorText] = React.useState<string>('');
	const currentUser = getCurrentUserDetails();
	const dispatch = useDispatch();
	const { krList, krListDataStatus } = useSelector((state: any) => state.okrReducer);
	const [linkedKr, setLinkedKr] = useState<any>({});
	const [createTaskValue, setCreateTaskValue] = useState<string>('');
	const [krListing, setKrListing] = useState<any>([]);
	const [krListingCopy, setKrListingCopy] = useState<any>([]);
	const [showKrLink, setShowKrLink] = useState<boolean>(false);
	const [isKRLinked, setIsKRLinked] = useState<boolean>(false);

	useEffect(() => {
		if (props.dashboardCurrentTab === 3) {
			dispatch(getKrListing());
		}
	}, [props.dashboardCurrentTab]);

	useEffect(() => {
		if (krList.length) {
			let krListCopy = JSON.parse(JSON.stringify(krList));
			setKrListing(krList);
			setKrListingCopy(krListCopy);
		}
	}, [krList]);

	React.useEffect(() => {
		if (isTaskEdited) {
			setShowDialog(true);
			setTaskText('');
		}
	}, [taskText]);

	const handleListClick = (e: any) => {
		setShowDialog(true);
	};

	React.useEffect(() => {
		return () => {
			props.resetTasks();
		};
	}, []);

	React.useEffect(() => {
		if (allTasks && allTasks.length) {
			let totalTasksCompleted = allTasks.filter((item: any) => item.isCompleted).length;
			setTaskCount({ totalTask: allTasks.length, taskCompleted: totalTasksCompleted });
		} else {
			setTaskCount({ totalTask: 0, taskCompleted: 0 });
		}
	}, [allTasks]);

	const handleCancelTask = () => {
		setEditorText('');
		setLinkedKr({});
		setKrListing(krListingCopy);
		setOpenKrList(false);
	};

	const handleCompleteTask = async (e: any, task: any) => {
		const currentTasks = [...allTasks];
		const { checked } = e.target;

		let updateTask = currentTasks.map((item: any) => {
			if (item.taskId === task.taskId) {
				return {
					...item,
					isCompleted: checked,
					isUpdatingMode: true,
				};
			} else {
				return {
					...item,
				};
			}
		});

		let postData = { taskId: task.taskId, isCompleted: checked };
		setIsDataSaving(true);
		setAllTasks(updateTask);
		props.showLoader(true);
		const taskCompleteResponse = await props.taskCompleted(postData);
		props.showLoader(false);
		if (Boolean(taskCompleteResponse) && taskCompleteResponse.data.status === 200) {
			showApiMsgs(t('taskUpdate'), 'success');
			// getAllTask();
		}
	};

	const canEditOrModify = () => {
		if (currentUser) {
			return false;
		}
		return true;
	};

	const handleTaskUpdate = async (task: any) => {
		let tasksCopy = [...allTasks];
		let data = {
			taskId: task.taskId,
			taskName: task?.taskName.trim(),
			goalId: task?.krLinked?.goalKeyId ? task?.krLinked?.goalKeyId : 0,
		};
		setIsDataSaving(true);
		props.showLoader(true);
		setIsKRLinked(false);
		let updateTaskResponse = await props.updateTask(data);
		props.showLoader(false);
		if (Boolean(updateTaskResponse) && updateTaskResponse.data.status === 200) {
			showApiMsgs(t('taskUpdate'), 'success');
			props.fetchCheckInData();
			let updateTask = tasksCopy.map((item: any) => {
				if (item.taskId === task.taskId) {
					item.isEditMode = false;
				}
				return item;
			});
			setAllTasks(updateTask);
		} else {
			const responseAPI = updateTaskResponse.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages} `, 'error');
			setIsDataSaving(false);
		}
	};

	const handleTaskOnEnter = (e: any, task: any) => {
		if (e.keyCode === 13 && task && task.taskName.trim() !== '') {
			handleTaskUpdate(task);
		} else if (e.keyCode === 191) {
			setKrListing(krListingCopy);
		}
	};

	const handleTaskChange = (e: any, index: number) => {
		const tasksCopy = [...allTasks];
		const { value } = e.target;
		tasksCopy[index].taskName = value;
		tasksCopy[index].isEditMode = true;
		tasksCopy.map((task: any) => {
			if (!task.isEditMode) {
				task.disabled = true;
			}
		});
		if (value.slice(-2) === ' /' && !tasksCopy[index]?.krLinked?.goalKeyId && _.isEmpty(tasksCopy[index]?.krLinked)) {
			tasksCopy[index].showKrList = true;
		} else if (tasksCopy[index].showKrList) {
			let lastIndex = tasksCopy[index].taskName.lastIndexOf(' /');
			let searchKrVal = tasksCopy[index].taskName.substring(lastIndex, tasksCopy[index].taskName.length);
			searchKrVal = searchKrVal.split(' /')[1];
			if (searchKrVal) {
				let filterList = krListingCopy.filter((kr: any) => {
					if (kr.keyDescription.toLowerCase().includes(searchKrVal.toLowerCase())) {
						return kr;
					}
				});
				setKrListing(filterList);
			} else {
				setKrListing(krListingCopy);
			}
		}
		setAllTasks(tasksCopy);
	};

	const handleCancelUpdate = (e: any, index: number) => {
		const tasksCopy = [...allTasks];
		tasksCopy[index].taskName = tasksCopy[index].history;
		tasksCopy[index].isEditMode = false;
		tasksCopy[index].openEditMode = false;
		if (tasksCopy[index].goalId === 0) {
			tasksCopy[index].krLinked = {};
		}
		tasksCopy[index].openEditMode = false;
		tasksCopy.map((task: any) => {
			task.disabled = false;
		});
		setAllTasks(tasksCopy);
	};

	const handleAddNewTask = async () => {
		let newTask = {
			goalTypeId: Enums.TWO,
			goalId: linkedKr.goalKeyId,
			taskName: editorText,
			isCompleted: false,
			taskType: 2,
			startDate: props.selectedDate.startDate,
		};
		setIsDataSaving(true);
		props.showLoader(true);
		setEditorText('');
		setLinkedKr({});
		const response = await props.postNewTask(newTask);
		props.showLoader(false);
		if (Boolean(response) && response.data.status === 200) {
			showApiMsgs(t('taskAdded'), 'success');
			setTaskText('');
			props.fetchCheckInData();
		} else {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages} `, 'error');
			setIsDataSaving(false);
		}
	};

	const handleDialogCancelClick = (e: any, type: any) => {
		e.preventDefault();
		if (type === 2) {
			handleConfirmClick();
		}
		setOpenDeleteDialog(!openDeleteDialog);
	};

	const handleConfirmClick = async () => {
		let data = `taskId=${deleteSelected.taskId}`;
		setIsDataSaving(true);
		props.showLoader(true);
		const deleteTaskResponse = await props.deleteTask(data);
		if (Boolean(deleteTaskResponse) && deleteTaskResponse.data.status === 200) {
			props.showLoader(false);
			setDeleteSelected({});
			setOpenDeleteDialog(!openDeleteDialog);
			showApiMsgs(t('taskDeleted'), 'success');
			props.fetchCheckInData();
		} else {
			showApiMsgs(t('someErrorOccurred'), 'error');
		}
	};

	const getAllTask = () => {
		let data = {};
		if (type === 1) {
			data = `goalId=${okr.goalObjectiveId}&goalTypeId=${type}`;
		} else if (type === 2) {
			data = `goalId=${kr.goalKeyId}&goalTypeId=${type}`;
		}
		getTasks(data);
	};

	const handleDeleteTask = (e: any, task: any) => {
		setDeleteSelected(task);
		setOpenDeleteDialog(!openDeleteDialog);
	};

	const handleEditMode = (e: any, index: number) => {
		const tasksCopy = [...allTasks];
		if (!tasksCopy[index].isCompleted) {
			tasksCopy[index].openEditMode = true;
			setAllTasks(tasksCopy);
		}
	};

	const handleBlurTask = (e: any, index: any) => {
		const tasksCopy = [...allTasks];
		if (tasksCopy[index].openEditMode && !tasksCopy[index].isEditMode) {
			tasksCopy[index].openEditMode = false;
		}
		setAllTasks(tasksCopy);
	};

	const handleEnterClick = (e: any) => {
		if (e.keyCode === 13 && taskText !== '') {
			handleAddNewTask();
		} else if (e.keyCode === 191) {
			setKrListing(krListingCopy);
		}
	};

	const handleKrListClickAway = () => {
		setOpenKrList(false);
	};

	const handleKrListClickAwayList = () => {
		const tasksCopy = [...allTasks];
		tasksCopy.map((task: any) => {
			task.showKrList = false;
		});
		setAllTasks(tasksCopy);
	};

	const handleKRLink = (e: any, kr: any) => {
		setLinkedKr(kr);
		let lastIndex = editorText.lastIndexOf(' /');
		setOpenKrList(false);
		setEditorText(editorText.substring(0, lastIndex));
		setKrListing(krListingCopy);
	};

	const handleTaskOnChange = (e: any) => {
		const { value } = e.target;
		setEditorText(value);
		if (value.slice(-2) === ' /' && !linkedKr?.goalKeyId) {
			setOpenKrList(true);
		}
	};

	const handleOpenLinking = (type: any, task: any, index: any) => {
		if (type === 'task') {
			const tasksCopy = [...allTasks];
			tasksCopy[index].showKrList = false;
			tasksCopy.map((task: any) => {
				task.showKrLinked = false;
			});
			tasksCopy[index].showKrLinked = true;
			setAllTasks(tasksCopy);
		} else {
			setShowKrLink(true);
		}
	};

	const handleKrLinkClickAway = (type?: any, task?: any, index?: any) => {
		if (type === 'task') {
			const tasksCopy = [...allTasks];
			tasksCopy[index].showKrList = false;
			tasksCopy.map((task: any) => {
				task.showKrLinked = false;
			});
			setAllTasks(tasksCopy);
		} else {
			setShowKrLink(false);
		}
	};

	const handleLinkKrToTask = (e: any, index: number, kr: any) => {
		const tasksCopy = [...allTasks];
		tasksCopy[index].krLinked = kr;
		let lastIndex = tasksCopy[index].taskName.lastIndexOf(' /');
		tasksCopy[index].taskName = tasksCopy[index].taskName.substring(0, lastIndex);
		tasksCopy[index].showKrList = false;
		setAllTasks(tasksCopy);
		setKrListing(krListingCopy);
	};

	const handleUnlinked = (e: any, task: any, index?: any) => {
		if (!task) {
			setLinkedKr({});
			setShowKrLink(false);
		} else {
			const tasksCopy = [...allTasks];
			tasksCopy[index].krLinked = {};
			tasksCopy[index].showKrList = false;
			setAllTasks(tasksCopy);
			handleTaskUpdate(task);
		}
	};

	useEffect(() => {
		if (editorText && openKrList && !linkedKr?.keyDescription) {
			let lastIndex = editorText.lastIndexOf(' /');
			let searchKrVal = editorText.substring(lastIndex, editorText.length);
			searchKrVal = searchKrVal.split(' /')[1];
			if (searchKrVal) {
				let filterList = krListingCopy.filter((kr: any) => {
					if (kr.keyDescription.toLowerCase().includes(searchKrVal.toLowerCase())) {
						return kr;
					}
				});
				setKrListing(filterList);
			} else {
				// setShowKrLink(false);
				setKrListing(krListingCopy);
			}
		}
	}, [editorText]);

	return (
		<>
			{canEditOrModify() ? (
				<Box className='ans-box'>
					<TextField
						className={`accomplish-answer ${editorText ? 'accomplish-ans-edit' : ''}`}
						id='accomplish-answer'
						placeholder='Type “/” to link with Key Result'
						value={editorText}
						onChange={handleTaskOnChange}
						InputProps={{
							endAdornment: linkedKr?.keyDescription ? (
								''
							) : (
								<InputAdornment position='start'>Type "/” to link</InputAdornment>
							),
						}}
						onKeyDown={handleEnterClick}
					/>
					{editorText && (
						<Box className='accomplish-task-actions'>
							<OKRButton
								className='acc-task-cancel-btn'
								id={'acc-task-cancel-btn'}
								icon={<CancelIcon />}
								handleClick={(e) => {
									e.preventDefault();
									e.stopPropagation();
									handleCancelTask();
								}}
							/>
							<OKRButton
								className={`acc-task-save-btn ${(!editorText || editorText.trim() === '') && 'btn-disabled'}`}
								id={'acc-task-save-btn'}
								icon={<TickIcon />}
								// disabled={showEditor && disableBtn === true}
								handleClick={(e: any) => {
									handleAddNewTask();
								}}
							/>
						</Box>
					)}

					{linkedKr && linkedKr?.keyDescription ? (
						<Box
							className='linked-kr-chip-box'
							onMouseEnter={(e) => handleOpenLinking(e, 'create', '')}
							onMouseLeave={handleKrLinkClickAway}
						>
							<Box className='linked-kr-chip'>
								<LinkIcon />
								{linkedKr?.keyDescription.length > 25
									? `${linkedKr?.keyDescription?.substring(0, 22)}...`
									: linkedKr?.keyDescription}
							</Box>
							{showKrLink && (
								<ClickAwayListener onClickAway={handleKrLinkClickAway}>
									<Box className='link-to-kr-list linked-kr-popup'>
										<Box className='my-kr-title'>
											<Typography>Linked Key Result</Typography>
										</Box>
										<Box className='my-kr-list-box'>
											<Box className='my-kr-list-title'>
												<Typography>{linkedKr.keyDescription}</Typography>
												<Tooltip arrow title='Unlink'>
													<Box className='my-kr-list-unlink-btn' onClick={(e) => handleUnlinked(e, null)}>
														<UnLinkIcon />
													</Box>
												</Tooltip>
											</Box>
											<Box className='my-kr-info'>
												{linkedKr.teamName && (
													<Box className='teams-chips'>
														<Tooltip title={linkedKr.teamName} arrow>
															<Chip
																style={{
																	backgroundColor: getRandomBackgroundColor(linkedKr?.backGroundColorCode),
																	color: getRandomColor(linkedKr?.colorCode),
																	cursor: 'pointer',
																}}
																label={getUserName({
																	firstName: '',
																	lastName: '',
																	fullName: linkedKr.teamName || '',
																})}
															/>
														</Tooltip>
													</Box>
												)}
												<Box className='my-kr-date'>
													<Typography variant='h6'>{linkedKr?.dueCycle}</Typography>
												</Box>
											</Box>
										</Box>
									</Box>
								</ClickAwayListener>
							)}
						</Box>
					) : (
						<></>
					)}
					{openKrList && krListing.length > 0 && (
						<ClickAwayListener onClickAway={handleKrListClickAway}>
							<Box className='link-to-kr-list'>
								<Box className='my-kr-title'>
									<Typography>My Key Result</Typography>
								</Box>
								{krListing.map((item: any, index: number) => (
									<Box
										className='my-kr-list-box'
										key={item.goalKeyId}
										id={`my-kr-${index}`}
										onClick={(e) => handleKRLink(e, item)}
									>
										<Typography>{item.keyDescription}</Typography>
										<Box className='my-kr-info'>
											{item.teamName && (
												<Box className='teams-chips'>
													<Tooltip title={item.teamName} arrow>
														<Chip
															style={{
																backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																color: getRandomColor(item?.colorCode),
																cursor: 'pointer',
															}}
															label={getUserName({
																firstName: '',
																lastName: '',
																fullName: item.teamName || '',
															})}
														/>
													</Tooltip>
												</Box>
											)}
											<Box className='my-kr-date'>
												<Typography variant='h6'>{item.dueCycle}</Typography>
											</Box>
										</Box>
									</Box>
								))}
							</Box>
						</ClickAwayListener>
					)}
				</Box>
			) : isPastCycle ? (
				<Box className='task-help-text'>
					<Typography className='helper-text'>{t('tasksNotPermitted')}</Typography>
				</Box>
			) : null}

			<Box className='count-head'>
				{taskCount.totalTask === 0 ? (
					<Box className='count-head-no-task'>
						<Typography variant='h6'>{t('noTaskCreated')}</Typography>
					</Box>
				) : (
					<Box className='count-head-text'>
						<Typography variant='h6'>
							{t('taskCompletedText', { currentTask: taskCount.taskCompleted, totalTask: taskCount.totalTask })}
						</Typography>
					</Box>
				)}
			</Box>
			{allTasks && allTasks.length > 0 && (
				<Box className='accomplish-task'>
					{allTasks.map((task: any, index: number) => (
						<Box className='ans-box'>
							{taskText && <Box className='overlayTask' onClick={handleListClick}></Box>}
							<Box className='accomplish-ans-box'>
								<Box
									className={`accomplish-task-box ${
										task.isCompleted ? 'completed-task' : task.disabled ? 'disabled' : ''
									}`}
								>
									{!isPastCycle ? (
										<>
											<Checkbox
												className='task-checkbox'
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												aria-label='Task Checkbox'
												checked={task.isCompleted}
												disabled={!canCheckInEdit() || task.isEditMode || task.disabled}
												onChange={(e) => handleCompleteTask(e, task)}
											/>
											<TextField
												disabled={!canCheckInEdit() || task.disabled}
												className='accomplish-answer'
												id='accomplish-answer'
												placeholder='Type “/” to link with Key Result'
												value={task.taskName}
												onChange={(e) => handleTaskChange(e, index)}
												InputProps={{
													endAdornment:
														task?.krLinked?.keyDescription || task?.isCompleted || !task?.isEditMode ? (
															''
														) : (
															<InputAdornment position='start'>Type "/” to link</InputAdornment>
														),
												}}
												onBlur={(e) => handleBlurTask(e, index)}
												onKeyDown={(e) => handleTaskOnEnter(e, task)}
											/>
											{task?.krLinked && task?.krLinked?.goalKeyId ? (
												<Box
													className='linked-kr-chip-box'
													onMouseEnter={(e) => handleOpenLinking('task', task, index)}
													onMouseLeave={(e) => handleKrLinkClickAway('task', task, index)}
												>
													<Box className='linked-kr-chip'>
														<LinkIcon />
														{task?.krLinked?.keyDescription.length > 25
															? `${task?.krLinked?.keyDescription?.substring(0, 22)}...`
															: task?.krLinked?.keyDescription}
													</Box>
													{task?.showKrLinked && (
														<ClickAwayListener onClickAway={(e) => handleKrLinkClickAway('task', task, index)}>
															<Box className='link-to-kr-list linked-kr-popup'>
																<Box className='my-kr-title'>
																	<Typography>Linked Key Result</Typography>
																</Box>
																<Box className='my-kr-list-box'>
																	<Box className='my-kr-list-title'>
																		<Typography>{task.krLinked.keyDescription}</Typography>
																		<Tooltip arrow title='Unlink'>
																			<Box
																				className='my-kr-list-unlink-btn'
																				onClick={(e) => handleUnlinked(e, task, index)}
																			>
																				<UnLinkIcon />
																			</Box>
																		</Tooltip>
																	</Box>
																	<Box className='my-kr-info'>
																		{task.krLinked.teamName && (
																			<Box className='teams-chips'>
																				<Tooltip title={task.krLinked.teamName} arrow>
																					<Chip
																						style={{
																							backgroundColor: getRandomBackgroundColor(
																								task.krLinked?.backGroundColorCode
																							),
																							color: getRandomColor(task.krLinked?.colorCode),
																							cursor: 'pointer',
																						}}
																						label={getUserName({
																							firstName: '',
																							lastName: '',
																							fullName: task.krLinked.teamName || '',
																						})}
																					/>
																				</Tooltip>
																			</Box>
																		)}
																		<Box className='my-kr-date'>
																			<Typography variant='h6'>{task.krLinked?.dueCycle}</Typography>
																		</Box>
																	</Box>
																</Box>
															</Box>
														</ClickAwayListener>
													)}
												</Box>
											) : (
												<></>
											)}
											{task.showKrList && krListing.length > 0 && (
												<ClickAwayListener onClickAway={handleKrListClickAwayList}>
													<Box className='link-to-kr-list'>
														<Box className='my-kr-title'>
															<Typography>My Key Result</Typography>
														</Box>
														{krListing.map((item: any, krIndex: number) => (
															<Box
																className='my-kr-list-box'
																key={item.goalKeyId}
																id={`my-kr-${krIndex}`}
																onClick={(e) => handleLinkKrToTask(e, index, item)}
															>
																<Typography>{item.keyDescription}</Typography>
																<Box className='my-kr-info'>
																	{item.teamName && (
																		<Box className='teams-chips'>
																			<Tooltip title={item.teamName} arrow>
																				<Chip
																					style={{
																						backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																						color: getRandomColor(item?.colorCode),
																						cursor: 'pointer',
																					}}
																					label={getUserName({
																						firstName: '',
																						lastName: '',
																						fullName: item.teamName || '',
																					})}
																				/>
																			</Tooltip>
																		</Box>
																	)}
																	<Box className='my-kr-date'>
																		<Typography variant='h6'>{item.dueCycle}</Typography>
																	</Box>
																</Box>
															</Box>
														))}
													</Box>
												</ClickAwayListener>
											)}
										</>
									) : (
										<Box>
											<Typography>{task.taskName}</Typography>
										</Box>
									)}
									{canEditOrModify() && !isPastCycle && task?.isEditMode ? (
										<Box className='accomplish-task-actions'>
											<OKRButton
												className='acc-task-cancel-btn'
												id='acc-task-cancel-btn'
												icon={<CancelIcon />}
												handleClick={(e) => {
													handleCancelUpdate(e, index);
												}}
											/>
											<OKRButton
												className='acc-task-save-btn'
												id='acc-task-save-btn'
												icon={<TickIcon />}
												handleClick={(e) => {
													handleTaskUpdate(task);
												}}
											/>
										</Box>
									) : isPastCycle ? (
										<></>
									) : null}
								</Box>

								{canEditOrModify() && !task?.isCompleted && !task.disabled && !isPastCycle ? (
									<OKRButton
										handleClick={(e) => handleDeleteTask(e, task)}
										className='delete-btn'
										icon={<DeleteIcon />}
									/>
								) : isPastCycle ? (
									<></>
								) : null}
							</Box>
							{/* <Box className='timestamp'>
								<Typography variant='body2'>
									{task.isCompleted ? (
										<>Completed {task.isUpdatingMode ? '...' : getTime(task.completedDate)}</>
									) : (
										<>Created {getTime(task.createdOn)}</>
									)}
								</Typography>
							</Box> */}
						</Box>
					))}
				</Box>
				// <List className='task-lists'>
				// 	{taskText && <Box className='overlayTask' onClick={handleListClick}></Box>}
				// 	{allTasks.map((task: any, index: number) => (
				// 		<ListItem key={index} className={task.isCompleted ? 'completed-task' : task.disabled ? 'disabled' : ''}>
				// 			<Box
				// 				className={`task-box ${
				// 					!canEditOrModify() ? 'task-view-only' : task.isEditMode ? 'task-is-active' : ''
				// 				}`}
				// 			>
				// 				<Box className={`task-text-field ${!isPastCycle && 'quick-hover'}`}>
				// 					{!isPastCycle && (
				// 						<Checkbox
				// 							className='task-checkbox'
				// 							icon={<BorderCheckboxIcon />}
				// 							checkedIcon={<CheckedIcon />}
				// 							aria-label='Task Checkbox'
				// 							checked={task.isCompleted}
				// 							disabled={!canEditOrModify() || task.isEditMode || task.disabled}
				// 							onChange={(e) => handleCompleteTask(e, task)}
				// 						/>
				// 					)}
				// 					<>
				// 						{!isPastCycle ? (
				// 							<>
				// 								<TextField
				// 									disabled={!canEditOrModify() || task.isCompleted}
				// 									onChange={(e) => handleTaskChange(e, index)}
				// 									value={task.taskName}
				// 									autoFocus
				// 									multiline
				// 									rows={2}
				// 									inputProps={{ maxLength: 150 }}
				// 									onBlur={(e) => handleBlurTask(e, index)}
				// 									onKeyDown={(e) => handleTaskOnEnter(e, task)}
				// 								/>

				// 								<TextField
				// 									disabled={(!canEditOrModify() || task.isCompleted) && !task.openEditMode}
				// 									className='accomplish-answer'
				// 									id='accomplish-answer'
				// 									placeholder='Type “/” to link with Key Result'
				// 									multiline
				// 									autoFocus
				// 									value={task.taskName}
				// 									onChange={(e) => handleTaskChange(e, index)}
				// 									InputProps={{
				// 										endAdornment: task?.krLinked?.keyDescription ? (
				// 											''
				// 										) : (
				// 											<InputAdornment position='start'>Type "/” to link</InputAdornment>
				// 										),
				// 									}}
				// 									onBlur={(e) => handleBlurTask(e, index)}
				// 									onKeyDown={(e) => handleTaskOnEnter(e, task)}
				// 								/>
				// 								{task?.krLinked && task?.krLinked?.goalKeyId ? (
				// 									<Box className='linked-kr-chip-box'>
				// 										<Box className='linked-kr-chip' onClick={(e) => handleOpenLinking('task', task, index)}>
				// 											<LinkIcon />
				// 											{task.krLinked?.keyDescription}
				// 										</Box>
				// 										{task?.showKrLinked && (
				// 											<ClickAwayListener onClickAway={(e) => handleKrLinkClickAway('task', task, index)}>
				// 												<Box className='link-to-kr-list linked-kr-popup'>
				// 													<Box className='my-kr-title'>
				// 														<Typography>Linked Key Result</Typography>
				// 													</Box>
				// 													<Box className='my-kr-list-box'>
				// 														<Box className='my-kr-list-title'>
				// 															<Typography>{task.krLinked.keyDescription}</Typography>
				// 															<Box
				// 																className='my-kr-list-unlink-btn'
				// 																onClick={(e) => handleUnlinked(e, task, index)}
				// 															>
				// 																<UnLinkIcon />
				// 															</Box>
				// 														</Box>
				// 														<Box className='my-kr-info'>
				// 															{task.krLinked.teamName && (
				// 																<Box className='teams-chips'>
				// 																	<Tooltip title={task.krLinked.teamName} arrow>
				// 																		<Chip
				// 																			style={{
				// 																				backgroundColor: getRandomBackgroundColor(
				// 																					task.krLinked?.backGroundColorCode
				// 																				),
				// 																				color: getRandomColor(task.krLinked?.colorCode),
				// 																				cursor: 'pointer',
				// 																			}}
				// 																			label={getUserName({
				// 																				firstName: '',
				// 																				lastName: '',
				// 																				fullName: task.krLinked.teamName || '',
				// 																			})}
				// 																		/>
				// 																	</Tooltip>
				// 																</Box>
				// 															)}
				// 															<Box className='my-kr-date'>
				// 																<Typography variant='h6'>{task.krLinked?.dueCycle}</Typography>
				// 															</Box>
				// 														</Box>
				// 													</Box>
				// 												</Box>
				// 											</ClickAwayListener>
				// 										)}
				// 									</Box>
				// 								) : (
				// 									<></>
				// 								)}
				// 								{task.showKrList && krListing.length && (
				// 									<ClickAwayListener onClickAway={handleKrListClickAway}>
				// 										<Box className='link-to-kr-list'>
				// 											<Box className='my-kr-title'>
				// 												<Typography>My Key Result</Typography>
				// 											</Box>
				// 											{krListing.map((item: any, krIndex: number) => (
				// 												<Box
				// 													className='my-kr-list-box'
				// 													key={item.goalKeyId}
				// 													id={`my-kr-${krIndex}`}
				// 													onClick={(e) => handleLinkKrToTask(e, index, item)}
				// 												>
				// 													<Typography>{item.keyDescription}</Typography>
				// 													<Box className='my-kr-info'>
				// 														{item.teamName && (
				// 															<Box className='teams-chips'>
				// 																<Tooltip title={item.teamName} arrow>
				// 																	<Chip
				// 																		style={{
				// 																			backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
				// 																			color: getRandomColor(item?.colorCode),
				// 																			cursor: 'pointer',
				// 																		}}
				// 																		label={getUserName({
				// 																			firstName: '',
				// 																			lastName: '',
				// 																			fullName: item.teamName || '',
				// 																		})}
				// 																	/>
				// 																</Tooltip>
				// 															</Box>
				// 														)}
				// 														<Box className='my-kr-date'>
				// 															<Typography variant='h6'>{item.dueCycle}</Typography>
				// 														</Box>
				// 													</Box>
				// 												</Box>
				// 											))}
				// 										</Box>
				// 									</ClickAwayListener>
				// 								)}
				// 							</>
				// 						) : (
				// 							<Box>
				// 								<Typography>{task.taskName}</Typography>
				// 							</Box>
				// 						)}
				// 						{canEditOrModify() && !isPastCycle ? (
				// 							<Box className='task-edit-actions'>
				// 								<OKRButton
				// 									className='task-edit-cancel'
				// 									id='task-edit-cancel'
				// 									icon={<CancelIcon />}
				// 									handleClick={(e) => {
				// 										handleCancelUpdate(e, index);
				// 									}}
				// 								/>
				// 								<OKRButton
				// 									className='task-edit-save'
				// 									id='task-edit-save'
				// 									icon={<TickIcon />}
				// 									handleClick={(e) => {
				// 										handleTaskUpdate(task);
				// 									}}
				// 								/>
				// 							</Box>
				// 						) : isPastCycle ? (
				// 							<></>
				// 						) : null}
				// 					</>
				// 				</Box>
				// 				<Box className='timestamp'>
				// 					<Typography variant='body2'>
				// 						{/* {taskStatus === 'success' && */}
				// 						<>
				// 							{task.isCompleted ? (
				// 								<>Completed {task.isUpdatingMode ? '...' : getTime(task.completedDate)}</>
				// 							) : (
				// 								<>Created {getTime(task.createdOn)}</>
				// 							)}
				// 						</>
				// 						{/* } */}
				// 					</Typography>
				// 				</Box>
				// 			</Box>
				// 			{canEditOrModify() && !task.disabled && !isPastCycle ? (
				// 				<OKRButton
				// 					handleClick={(e) => handleDeleteTask(e, task)}
				// 					className='delete-btn'
				// 					icon={<DeleteIcon />}
				// 				/>
				// 			) : isPastCycle ? (
				// 				<></>
				// 			) : null}
				// 		</ListItem>
				// 	))}
				// </List>
			)}
			{props.taskStatus === 'success' && allTasks.length === 0 && (
				<Box className='tab-panel-inner no-record-available'>
					<NoRecord
						{...props}
						noRecordHead={t('noTaskHead')}
						noRecordMsg={canEditOrModify() ? t('noTaskMessage') : ''}
						noRecordImg={NotesImg}
						noImgWidth={148}
					/>
				</Box>
			)}

			{openDeleteDialog && (
				<AlertDialog
					module='deleteMyObjective'
					message={t('taskDeleteMessage')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={openDeleteDialog}
				/>
			)}
		</>
	);
};
