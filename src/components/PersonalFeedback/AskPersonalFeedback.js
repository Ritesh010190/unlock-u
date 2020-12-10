import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { Button, FormControl, TextField } from '@material-ui/core';
import AssignContributor from '../MyGoal/AssignContributor';
import { formatDate, getQuarterStartEnd, getFullName } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';

const AskPersonalFeedback = (props) => {
	const { type, tabValue, userDetail, handleDrawerConfirmation, setFormDataUpdated } = props;

	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();

	const [formData, setFormData] = useState({
		message: t('appreciateTimeOnetoOne'),
		submit: false,
		selectedUser: [],
	});
	const { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || 0;
	const staticData = {
		year: selectedYear,
		objectiveId: 0,
		goalObjectiveId: 0,
		employeeId: userDetail ? userDetail.employeeId : '',
		isPrivate: false,
		objectiveName: '',
		objectiveDescription: '',
		objectiveCycleId: cycleId,
		startDate: formatDate(new Date()),
		endDate: formatDate(cycleEndDate),
		importedType: 0,
		importedId: 0,
		contributors: [],
		myGoalsDetails: [],
		selectedUser: [],
	};
	const [goal, setGoal] = useState(staticData);

	const setMessageValue = (event) => {
		setFormDataUpdated(true);
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, message: event.target.value });
	};
	const submitRequest = (event, type) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 2) {
			handleDrawerConfirmation(event);
		} else {
			setFormData({ ...formData, submit: true });

			if (formData.message.trim() !== '') {
				feedbackRequest(event);
			}
		}
	};
	const feedbackRequest = (event) => {
		try {
			const requestData = {
				requestType: 4,
				requestedTo: Boolean(goal) && goal.contributors && goal.contributors.length ? goal.contributors : [],
				requestedFrom: userDetail ? userDetail.employeeId : '',
				onetoOneRemark: formData.message,
			};
			console.log(formData, goal, requestData);
		} catch (e) {
			console.error(e);
		}
	};
	const callbackRef = useCallback((inputElement) => {
		setTimeout(() => {
			if (inputElement) {
				//inputElement.focus();
			}
		}, 2000);
	}, []);

	const removeUser = async ({ employeeId }) => {
		const user = formData.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = formData.selectedUser.filter((item) => item.employeeId !== employeeId);

		setFormData({
			...formData,
			selectedUser: user,
			employeeIds: [...userIds.map((item) => item.employeeId)],
		});
	};
	const onSelectedUser = async (selected) => {
		const isExist =
			formData.selectedUser && formData.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const allUser = [...formData.selectedUser, { ...formData.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => item.employeeId);

			setFormData(() => ({
				...formData,
				selectedUser: allUser,
				employeeIds: allUserIds,
			}));
		}
	};

	return (
		<form className='okr-form-fields' noValidate autoComplete='off'>
			<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
				<AssignContributor {...props} goal={goal} onSelectedUser={onSelectedUser} removeUser={removeUser} addKey={''} />
			</FormControl>

			<TextField
				style={{ width: '100%' }}
				className='feedback-message'
				label='Message'
				multiline
				rows={4}
				placeholder={t('typeMessageHere')}
				value={formData.message}
				inputRef={callbackRef}
				onChange={setMessageValue}
				error={formData.submit && formData.message.trim() === ''}
				helperText={formData.submit && formData.message.trim() === '' ? t('enterValidMessage') : ''}
			/>
			<div className='okr-form-action feedback-action'>
				<Button className='submitBtn btn1' onClick={(event) => submitRequest(event, 1)} color='primary'>
					{t('send')}
				</Button>
				<Button className='cancel-btn btn2' onClick={(event) => submitRequest(event, 2)} color='primary'>
					{t('cancel')}
				</Button>
			</div>
		</form>
	);
};

export default AskPersonalFeedback;
