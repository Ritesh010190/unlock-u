import React, { useState } from 'react';
import { Box, InputAdornment, TextField } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { OKRButton } from '../../Common/OKRButton';
import { TaskQuickLinks } from '../TaskQuickLinks';
import { useDispatch, useSelector } from 'react-redux';
import { Enums } from '../../../config/enums';

export const CreateTask: React.FC<any> = (props: any) => {
	const { isLaunchFormEdited, setIsLaunchFormEdited } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const defaultFormDetails = {
		taskName: '',
		priority: Enums.ONE,
	};

	const globalTaskReducer = useSelector((state: any) => state.globalTaskReducer);
	const [formDetails, setFormDetails] = useState<any>(defaultFormDetails);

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
			setFormDetails({ ...formDetails, taskName: '' });
		}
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
