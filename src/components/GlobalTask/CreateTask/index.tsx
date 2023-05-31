import React, { useState } from 'react';
import { Box, InputAdornment, TextField } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { OKRButton } from '../../Common/OKRButton';
import { TaskQuickLinks } from '../TaskQuickLinks';
import { useDispatch, useSelector } from 'react-redux';
import { Enums } from '../../../config/enums';
import { getLocalStorageItem } from '../../../services/StorageService';
import { formatOneOnOneRequestDate } from '../../../config/utils';
import { createGlobalTask, updateGlobalTask } from '../../../action/globalTask';
import { useSnackbar } from 'notistack';

export const CreateTask: React.FC<any> = (props: any) => {
	const { isLaunchFormEdited, setIsLaunchFormEdited, loader, setLoader, allTaskList, setAllTaskList } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const defaultFormDetails = {
		taskName: '',
		priority: Enums.ONE,
		taskDueDate: null,
		assignedTo: Enums.ZERO,
		userDetails: null,
	};
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 60);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 120);

	const globalTaskReducer = useSelector((state: any) => state.globalTaskReducer);

	const [formDetails, setFormDetails] = useState<any>(defaultFormDetails);
	const [completeByDate, setCompleteBy] = useState<any>(null);

	const handleTaskNameChange = (e: any) => {
		try {
			const { value } = e?.target || {};
			setFormDetails({ ...formDetails, taskName: value && value.trim() ? value : '' });
			setIsLaunchFormEdited(true);
		} catch (error) {
			console.error(error);
			setFormDetails({ ...formDetails, taskName: '' });
		}
	};
	const handleCancelCreateTaskClick = (e: any) => {
		setFormDetails(defaultFormDetails);
		setIsLaunchFormEdited(false);
	};
	const handleSaveCreateTaskClick = async (e: any) => {
		try {
			setLoader(true);
			// console.log('CreateTask ===> handleSaveCreateTaskClick ===>', formDetails);
			const isEdit = false;
			const requestPayload = {
				taskName: formDetails?.taskName ? formDetails?.taskName.trim() : '',
				dueDate: formDetails?.taskDueDate ? formatOneOnOneRequestDate(formDetails?.taskDueDate) : null,
				taskType: Enums.FOUR,
				isCompleted: false,
				priority: formDetails?.priority || Enums.ONE,
				assignedTo: formDetails?.assignedTo || Enums.ZERO, // User employeeID === Added Smrita's EmpId for Testing
				goalTypeId: 0, // If KR assigned then 2
				goalId: 0, // need to send goalKeyId // 24441
			};
			let response: any = null;
			if (isEdit) {
				response = await dispatch(updateGlobalTask(requestPayload));
			} else {
				response = await dispatch(createGlobalTask(requestPayload));
			}
			setLoader(false);
			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entity } = response?.data || {};
				setFormDetails(defaultFormDetails);
				setIsLaunchFormEdited(false);
				if (entity) {
					if (allTaskList && allTaskList.length) {
						setAllTaskList([entity, ...allTaskList]);
					} else {
						setAllTaskList([entity]);
					}
				}
			} else {
				const responseAPI = response?.data?.messageList || {};
				const keys = Object.keys(responseAPI);
				const messages = keys && keys.length ? keys.map((item) => responseAPI[item]) : t('someErrorOccurred');
				enqueueSnackbar(messages, {
					variant: 'error',
					autoHideDuration: 3000,
				});
				return false;
			}
		} catch (error) {
			console.error(error);
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	};
	const handlePriorityChange = (e: any, taskType: number) => {
		try {
			setFormDetails({ ...formDetails, priority: taskType || Enums.ONE });
			setIsLaunchFormEdited(true);
		} catch (error) {
			console.error(error);
			setFormDetails({ ...formDetails, priority: Enums.ONE });
		}
	};
	const handleAddTaskDueDateChange = (value: any) => {
		try {
			setFormDetails({ ...formDetails, taskDueDate: value });
			setIsLaunchFormEdited(true);
		} catch (error) {
			console.error(error);
			setFormDetails({ ...formDetails, taskDueDate: null });
		}
	};
	const handleResetButtonClick = () => {
		setFormDetails({ ...formDetails, taskDueDate: null });
		setCompleteBy(null);
	};
	const onSelectedUser = (selectedUser: any) => {
		if (selectedUser && selectedUser?.employeeId) {
			setFormDetails({ ...formDetails, assignedTo: selectedUser?.employeeId || Enums.ZERO, userDetails: selectedUser });
			setIsLaunchFormEdited(true);
		}
	};
	const handleRemoveAssignee = (e: any) => {
		setFormDetails({ ...formDetails, assignedTo: Enums.ZERO, userDetails: null });
	};
	// console.log('CreateTask ===> formDetails ===>', formDetails);

	return (
		<Box className='create-task-block'>
			<Box className={`textfield-wrap ${formDetails?.taskName ? 'textfield-edit-mode' : ''}`}>
				<TextField
					className='add-text-field'
					name={'taskName'}
					value={formDetails?.taskName || ''}
					onChange={handleTaskNameChange}
					fullWidth
					placeholder={'Add task'}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<AddIconSvg />
							</InputAdornment>
						),
					}}
				/>
				<Box className='action-btn-wrap'>
					{formDetails?.taskName ? (
						<TaskQuickLinks
							{...props}
							formDetails={formDetails}
							setFormDetails={setFormDetails}
							handlePriorityChange={handlePriorityChange}
							handleAddTaskDueDateChange={handleAddTaskDueDateChange}
							curCycleData={curCycleData}
							startDateValue={startDateValue}
							maxDateValue={maxDateValue}
							completeByDate={completeByDate}
							setCompleteBy={setCompleteBy}
							handleResetButtonClick={handleResetButtonClick}
							onSelectedUser={onSelectedUser}
							handleRemoveAssignee={handleRemoveAssignee}
						/>
					) : null}
					{formDetails?.taskName ? (
						<Box className='textfield-action-btn'>
							<OKRButton
								className='cancel-btn'
								id={'cancel-btn'}
								icon={<CancelIcon />}
								handleClick={handleCancelCreateTaskClick}
							/>
							<OKRButton
								className='save-btn'
								id={'save-btn'}
								icon={<TickIcon />}
								handleClick={handleSaveCreateTaskClick}
							/>
						</Box>
					) : null}
				</Box>
			</Box>
		</Box>
	);
};
