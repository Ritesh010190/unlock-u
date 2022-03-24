import { Box, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { CfrTabPanel, CfrTabs } from './CfrTabs';
import '../../../../styles/cfr.scss';
import { AddText } from './AddText';
import { Conversation } from './Conversation';
import { Notes } from './Notes';
import { Tasks } from './Tasks';
import { useSnackbar } from 'notistack';
import LinearLoader from '../../../Common/Loader';
// import { DialogComponent } from '../../../Admin/CommonComponent/DialogComponent';
import { Enums } from '../../../../config/enums';
import { getCurrentUserDetails } from '../../../../config/utils';
import AlertDialog from '../../../Common/Dialog';

export const Cfr: React.FC<any> = (props) => {
	const { okr, kr, type, selectTab, getTasks, postNewTask, tasks, taskStatus, taskCompleted, deleteTask, setIsCfrUpdated } = props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = React.useState<Number>(0);
	const [allTasks, setAllTasks] = React.useState<any>([]);
	const [loader, setLoader] = React.useState<boolean>(false);
	const [taskText, setTaskText] = React.useState<string>('');
	const [taskCount, setTaskCount] = React.useState<any>({
		totalTask: 0,
		completedTask: 0,
	});
	const [deleteSelected, setDeleteSelected] = React.useState<any>({});
	const { enqueueSnackbar } = useSnackbar();
	const [openDeleteDialog, setOpenDeleteDialog] = React.useState<boolean>(false);
	const currentUser = getCurrentUserDetails();

	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};

	React.useEffect(() => {
		return () => {
			props.resetTasks();
		};
	}, []);

	React.useEffect(() => {
		if (selectTab === 'task') {
			setTabSelected(2);
		} else if (selectTab === 'notes') {
			setTabSelected(3);
		}
	}, [selectTab]);

	React.useEffect(() => {
		if (tabSelected === 2 && taskStatus !== 'success') {
			getAllTask();
		}
	}, [tabSelected]);

	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};

	React.useEffect(() => {
		if (tasks && tasks.length) {
			setTaskCount({
				...taskCount,
				totalTask: tasks.length,
				completedTask: tasks.filter((item: any) => item.isCompleted).length,
			});
			let addHisotryKey = tasks.map((item: any) => {
				return {
					...item,
					history: item.taskName,
<<<<<<< HEAD
				}
=======
				};
>>>>>>> 43979eb7ac7c4098de56f591d1717bc616f1f9a2
			});
			setAllTasks(addHisotryKey);
		} else if (!tasks && taskStatus === 'success') {
			setTaskCount({
				...taskCount,
				totalTask: 0,
				completedTask: 0,
			});
			setAllTasks([]);
		}
	}, [tasks]);

	React.useEffect(() => {
		if (taskStatus === 'pending') {
			setLoader(true);
		} else {
			setLoader(false);
		}
	}, [taskStatus]);

	const getAllTask = () => {
		let data = {};
		if (type === 1) {
			data = `goalId=${okr.goalObjectiveId}&goalTypeId=${type}`;
		} else if (type === 2) {
			data = `goalId=${kr.goalKeyId}&goalTypeId=${type}`;
		}
		getTasks(data);
	};

	const handleCancelTask = () => {
		setTaskText('');
	};

	const handleDeleteTask = (e: any, task: any) => {
		setDeleteSelected(task);
		setOpenDeleteDialog(!openDeleteDialog);
	};

	const handleConfirmClick = async () => {
		let data = `taskId=${deleteSelected.taskId}`;
		setLoader(true);
		const deleteTaskResponse = await deleteTask(data);
		if (Boolean(deleteTaskResponse) && deleteTaskResponse.data.status === 200) {
			setDeleteSelected({});
			setIsCfrUpdated(true);
			setOpenDeleteDialog(!openDeleteDialog);
			showApiMsgs(t('taskDeleted'), 'success');
			getAllTask();
		} else {
			showApiMsgs(t('someErrorOccurred'), 'error');
		}
	};

	const handleTaskUpdate = async (task: any) => {
		let tasksCopy = [...allTasks];
		let data = { taskId: task.taskId, taskName: task?.taskName.trim() };
		setLoader(true);
		let updateTaskResponse = await props.updateTask(data);
		if (Boolean(updateTaskResponse) && updateTaskResponse.data.status === 200) {
			showApiMsgs(t('taskUpdate'), 'success');
			getAllTask();
			let updateTask = tasksCopy.map((item: any) => {
				if (item.taskId === task.taskId) {
					item.isEditMode = false;
				}
				return item;
			});
			setAllTasks(updateTask);
		} else {
			showApiMsgs(t('someErrorOccurred'), 'error');
		}
	}
	const handleDialogCancelClick = (e: any, type: any) => {
		e.preventDefault();
		if (type === 2) {
			handleConfirmClick();
		}
		setOpenDeleteDialog(!openDeleteDialog);
	};

	const handleAddNewTask = async () => {
		let newTask = {
			goalTypeId: type,
			goalId: type === 1 ? okr.goalObjectiveId : kr.goalKeyId,
			taskName: taskText,
			isCompleted: false,
		};
		setLoader(true);
		const response = await postNewTask(newTask);
		if (Boolean(response) && response.data.status === 200) {
			showApiMsgs(t('taskAdded'), 'success');
			setTaskText('');
			getAllTask();
			setIsCfrUpdated(true);
		} else {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages} `, 'error');
		}
	};

	const handleCompleteTask = async (e: any, task: any) => {
		const currentTasks = [...allTasks];
		const { checked } = e.target;

		let updateTask = currentTasks.map((item: any) => {
			if (item.taskId === task.taskId) {
				return {
					...item,
					isCompleted: checked,
				};
			} else {
				return {
					...item,
				};
			}
		});

		let postData = { taskId: task.taskId, isCompleted: checked };
		setLoader(true);
		setAllTasks(updateTask);
		const taskCompleteResponse = await taskCompleted(postData);
		if (Boolean(taskCompleteResponse) && taskCompleteResponse.data.status === 200) {
			showApiMsgs(t('taskUpdate'), 'success');
			getAllTask();
		}
	};

	const handleTaskChange = (e: any, index: number) => {
		const tasksCopy = [...allTasks];
		const { value } = e.target;
		tasksCopy[index].taskName = value;
		tasksCopy[index].isEditMode = true;
		setAllTasks(tasksCopy);
	};

	const handleCancelUpdate = (e: any, index: number) => {
		const tasksCopy = [...allTasks];
		tasksCopy[index].taskName = tasksCopy[index].history;
		tasksCopy[index].isEditMode = false;
		setAllTasks(tasksCopy);
	};

	const canEditOrModify = () => {
		if (currentUser) {
			return false;
		}
		return true;
	};

	return (
		<Box className='okr-drawer-content '>
			{loader && <LinearLoader />}
			<Box className='okr-drawer-content-inner'>
				<Box className='cfr-head'>
					<Box className='okr-name'>
						<Typography variant='h4'>{type === 2 ? t('keyResultName') : t('objectiveName')}</Typography>
						<Typography>{type === 2 ? kr.keyDescription : okr.objectiveName}</Typography>
					</Box>
					<CfrTabs taskCount={taskCount} {...props} handleTabChange={handleTabChange} tabSelected={tabSelected} />
					{tabSelected === 0 ? (
						<>
							<AddText
								{...props}
								tabSelected={tabSelected}
								showEditor={true}
								showAvatar={true}
								placeholderText={t('conversationPlaceholdarText')}
								setTaskText={setTaskText}
								taskText={taskText}
							/>
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('commentsLabel')}</Typography>
							</Box>
						</>
					) : tabSelected === 1 ? (
						<>
							<AddText
								{...props}
								tabSelected={tabSelected}
								showEditor={true}
								showAvatar={true}
								placeholderText={t('requestPlaceholdarText')}
							/>
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('requestsLabel')}</Typography>
							</Box>
						</>
					) : tabSelected === 2 ? (
						<>
							{canEditOrModify() && (
								<AddText
									{...props}
									handleSave={handleAddNewTask}
									handleCancel={handleCancelTask}
									showAvatar={false}
									placeholderText={t('addTaskPlaceholdarText')}
									setTaskText={setTaskText}
									taskText={taskText}
								/>
							)}
							<Box className='count-head'>
<<<<<<< HEAD
								{tabSelected !== 2 ? (
									(type === 2 && kr.totalTask > 0) ? (
										<Typography variant='body2'>{t('taskCompletedText', { currentTask: kr.completedTask, toalTask: kr.totalTask })}</Typography>
									) : (type === 1 && okr.totalTask > 0) ? (
										<Typography variant='body2'>{t('taskCompletedText', { currentTask: okr.completedTask, toalTask: okr.totalTask })}</Typography>
									) : ''
								) : (taskCount.totalTask > 0) ?
									(<Typography variant='body2'>{t('taskCompletedText', { currentTask: taskCount.completedTask, toalTask: taskCount.totalTask })}</Typography>)
									: ''
								}
=======
								{taskCount.totalTask > 0 && (
									<Typography variant='body2'>
										{t('taskCompletedText', { currentTask: taskCount.completedTask, toalTask: taskCount.totalTask })}
									</Typography>
								)}
>>>>>>> 43979eb7ac7c4098de56f591d1717bc616f1f9a2
							</Box>
						</>
					) : tabSelected === 3 ? (
						<>
							<AddText
								{...props}
								tabSelected={tabSelected}
								showEditor={true}
								showAvatar={false}
								placeholderText={t('notesPlaceholdarText')}
							/>
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('notesLabel')}</Typography>
							</Box>
						</>
					) : (
						<></>
					)}
				</Box>
				<Box className='tabs-panel-content'>
					<CfrTabPanel value={tabSelected} index={0}>
						<Conversation {...props} />
					</CfrTabPanel>
					<CfrTabPanel value={tabSelected} index={1}>
						<Box className='tab-panel-inner'>Feedback</Box>
					</CfrTabPanel>
					<CfrTabPanel value={tabSelected} index={2}>
						<Tasks
							handleDeleteTask={handleDeleteTask}
							handleTaskUpdate={handleTaskUpdate}
							handleCompleteTask={handleCompleteTask}
							allTasks={allTasks}
							handleTaskChange={handleTaskChange}
							handleCancelUpdate={handleCancelUpdate}
							canEdit={canEditOrModify()}
							{...props}
						/>
					</CfrTabPanel>
					<CfrTabPanel value={tabSelected} index={3}>
						<Notes {...props} />
					</CfrTabPanel>
				</Box>
			</Box>

			{openDeleteDialog && (
				<AlertDialog
					module='deleteMyObjective'
					message={t('taskDeleteMessage')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={openDeleteDialog}
				/>
			)}
		</Box>
	);
};
