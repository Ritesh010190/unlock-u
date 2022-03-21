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
import { DialogComponent } from '../../../Admin/CommonComponent/DialogComponent';
import { Enums } from '../../../../config/enums';

export const Cfr: React.FC<any> = (props) => {
	const { okr, kr, type, selectTab, getTasks, postNewTask } = props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = React.useState<Number>(0);
	const [allTasks, setAllTasks] = React.useState<any>([]);
	const [loader, setLoader] = React.useState<boolean>(false);
	const [taskText, setTaskText] = React.useState<string>('');
	const { enqueueSnackbar } = useSnackbar();
	const [openDeleteDialog, setOpenDeleteDialog] = React.useState<boolean>(false);

	console.log(type);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};

	React.useEffect(() => {
		if (selectTab === 'task') {
			setTabSelected(2);
		} else if (selectTab === 'notes') {
			setTabSelected(3);
		}
	}, [selectTab]);

	React.useEffect(() => {
		if (tabSelected === 2) {
			getAllTask();
		}
	}, [tabSelected]);

	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};

	const getAllTask = async () => {
		let data = `goalId=${okr.goalObjectiveId}&goalTypeId=${type}`
		setLoader(true);
		const response = await getTasks(data);
		if (Boolean(response) && response.data && response.data) {
			setAllTasks(response.data.entityList);
			setLoader(false);
		}
	}

	const handleCancelTask = () => {

	}

	const handleDeleteTask = () => {

	}

	const handleUpdateTask = () => {

	}

	const handleDialogCancelClick = () => {
		setOpenDeleteDialog(!openDeleteDialog);
	};

	const handleAddNewTask = async () => {
		let newTask = {
			"goalTypeId": type,
			"goalId": type === 1 && okr.goalObjectiveId,
			"taskName": "string",
			"isCompleted": false,
		}
		const response = await postNewTask(newTask);
		if (response.data.status === 200) {
			showApiMsgs(t('taskAdded'), 'success')
		}
	};

	return (
		<Box className='okr-drawer-content '>
			{loader && <LinearLoader />}
			<Box className='okr-drawer-content-inner'>
				<Box className='cfr-head'>
					<Box className='okr-name'>
						<Typography variant='h4'>{type === 2 ? t('keyResult') : t('objectiveName')}</Typography>
						<Typography>
							{type === 2 ? kr.keyDescription : okr.objectiveName}
						</Typography>
					</Box>
					<CfrTabs {...props} handleTabChange={handleTabChange} tabSelected={tabSelected} />
					{tabSelected === 0 ? (
						<>
							<AddText {...props} showAvatar={true} placeholderText={t('conversationPlaceholdarText')} />
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('commentsLabel')}</Typography>
							</Box>
						</>
					) : tabSelected === 1 ? (
						<>
							<AddText {...props} showAvatar={true} placeholderText={t('requestPlaceholdarText')} />
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('requestsLabel')}</Typography>
							</Box>
						</>
					) : tabSelected === 2 ? (
						<>
							<AddText
								{...props}
								handleSave={handleAddNewTask}
								handleCancel={handleCancelTask}
								showAvatar={false}
								placeholderText={t('addTaskPlaceholdarText')}
								setTaskText={setTaskText}
								taskText={taskText}
							/>
							<Box className='count-head'>
								<Typography variant='body2'>{t('taskCompletedText', { currentTask: 0, toalTask: 5 })}</Typography>
							</Box>
						</>
					) : tabSelected === 3 ? (
						<>
							<AddText {...props} showAvatar={false} placeholderText={t('notesPlaceholdarText')} />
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
							updateTask={handleUpdateTask}
							allTasks={allTasks}
							{...props}
						/>
					</CfrTabPanel>
					<CfrTabPanel value={tabSelected} index={3}>
						<Notes {...props} />
					</CfrTabPanel>
				</Box>
			</Box>

			{/* <DialogComponent
				module='confirmation'
				modalOpen={openDeleteDialog}
				handleCloseModal={handleDialogCancelClick}
				matchString={Enums.DELETE_TEXT}
				handleConfirmClick={handleConfirmClick}
				headingText={t('deleteUser')}
				subHeading={t('deleteUserSubHead')}
			/> */}
		</Box>
	);
};
