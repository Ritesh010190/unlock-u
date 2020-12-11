import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { Button, FormControl, TextField, Typography } from '@material-ui/core';
import AssignContributor from '../MyGoal/AssignContributor';

const AskPersonalFeedback = (props) => {
	const {
		tabValue,
		setTabValue,
		userDetail,
		handleDrawerConfirmation,
		setFormDataUpdated,
		askDetailsPersonalFeedback,
		askPersonalFeedback,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const staticData = {
		raisedTypeId: 1,
		raisedForId: [],
		feedbackById: userDetail ? userDetail.employeeId : '',
		feedbackOnTypeId: 3,
		requestRemark: t('askingForMsgPF'),
		selectedUser: [],
		submit: false,
	};
	const [formData, setFormData] = useState(staticData);
	const [askPFList, setAskPFList] = useState([]);

	useEffect(() => {
		fetchAskFeedback(false);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const setMessageValue = (event) => {
		setFormDataUpdated(true);
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, requestRemark: event.target.value });
	};
	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		delete data['submit'];
		return data;
	};
	const submitRequest = async (event, type) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 2) {
			handleDrawerConfirmation(event);
		} else {
			setFormData({ ...formData, submit: true });

			if (formData.requestRemark.trim() !== '' && formData.raisedForId.length > 0) {
				deleteJsonKey(formData);
				const response = await askPersonalFeedback(formData);
				if (response.data.status === 200) {
					enqueueSnackbar(t('askingForSuccess'), {
						variant: 'success',
						autoHideDuration: 5000,
					});
					setTabValue(1);
					setFormData(staticData);
					fetchAskFeedback(false);
				} else {
					enqueueSnackbar(t('askingForFail'), {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			}
		}
	};
	const removeUser = async ({ employeeId }) => {
		const user = formData.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = formData.selectedUser.filter((item) => item.employeeId !== employeeId);

		setFormData({
			...formData,
			selectedUser: user,
			raisedForId: [...userIds.map((item) => item.employeeId)],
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
				raisedForId: allUserIds,
			}));
		}
	};
	const fetchAskFeedback = async (sort) => {
		const response = await askDetailsPersonalFeedback(`employeeId=${userDetail.employeeId}&sortOrder=${sort}`);
		if (response.data.status === 200) {
			setAskPFList(response.data.entityList);
		}
	};

	return (
		<Fragment>
			{tabValue === 0 ? (
				<form className='okr-form-fields' noValidate autoComplete='off'>
					<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
						<AssignContributor
							{...props}
							goal={formData}
							onSelectedUser={onSelectedUser}
							removeUser={removeUser}
							addKey={''}
							fieldLabel={t('askingForLabelPF')}
						/>
						{formData.raisedForId.length === 0 && formData.submit && (
							<Typography variant='caption' color='error'>
								{t('selectEmployee')}
							</Typography>
						)}
					</FormControl>

					<TextField
						style={{ width: '100%' }}
						className='feedback-message'
						label={t('askingForMsgLabelPF')}
						multiline
						rows={4}
						placeholder={t('typeMessageHere')}
						value={formData.requestRemark}
						onChange={setMessageValue}
						error={formData.submit && formData.requestRemark.trim() === ''}
						helperText={formData.submit && formData.requestRemark.trim() === '' ? t('enterValidMessage') : ''}
					/>
					<div className='okr-form-action feedback-action'>
						<Button
							className='submitBtn btn1'
							disabled={formData.requestRemark.trim() === '' || formData.raisedForId.length === 0}
							onClick={(event) => submitRequest(event, 1)}
							color='primary'
						>
							{t('send')}
						</Button>
						<Button className='cancel-btn btn2' onClick={(event) => submitRequest(event, 2)} color='primary'>
							{t('cancel')}
						</Button>
					</div>
				</form>
			) : (
				<Fragment>
					{askPFList && askPFList.length > 0 ? (
						askPFList.map((data) => (
							<ul>
								<li>First Name: {data.firstName}</li>
								<li>Last Name: {data.lastName}</li>
								<li>Designation: {data.designation}</li>
								<li>Status: {data.status}</li>
							</ul>
						))
					) : (
						<Typography></Typography>
					)}
				</Fragment>
			)}
		</Fragment>
	);
};

export default AskPersonalFeedback;
