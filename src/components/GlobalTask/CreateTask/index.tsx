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

export const CreateTask: React.FC<any> = (props: any) => {
	const { isLaunchFormEdited, setIsLaunchFormEdited } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const defaultFormDetails = {
		taskName: '',
		priority: Enums.ONE,
		taskDueDate: null,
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
	const handleSaveCreateTaskClick = (e: any) => {
		try {
			console.log('CreateTask ===> handleSaveCreateTaskClick ===>', formDetails);
			setFormDetails(defaultFormDetails);
			setIsLaunchFormEdited(false);
		} catch (error) {
			console.error(error);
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
	console.log('CreateTask ===> formDetails ===>', formDetails);

	return (
		<Box className='create-task-block'>
			<Box className='textfield-wrap textfield-edit-mode'>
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
