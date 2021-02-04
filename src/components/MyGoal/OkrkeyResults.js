/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Typography, FormControl } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { getMonthDate, formatDate, createUUID, getFullName } from '../../config/utils';
import DatePicker from '../Common/DatePicker';
import AssignContributor from './AssignContributor';
import KeyList from './keyList';
import { useTranslation } from 'react-i18next';

const AddKeyResult = forwardRef((props, ref) => {
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const { addKey, setIsKeyResultAdded, setCheckUpdate, setIsDeleteKr, setDeleteKr, deleteKr } = props;
	const [errorObj, setErrorObj] = useState({ validKey: true, validDueDate: true });

	const handleDateChange = (date) => {
		setErrorObj(() => ({ validKey: true, validDueDate: true }));
		setKeyDetail({ ...keyDetail, dueDate: formatDate(date) });
		setCheckUpdate(true);
		if (addKey.type === 'editKey' || keyDetail.isEdit) {
			props.updateKeyDetail(formatDate(date), 'dueDate', keyDetail.keyToRemove, keyDetail, 1, true);
		}
	};

	useEffect(() => {
		if (addKey.type === 'editKey' || addKey.type === 'assignKr') {
			const keyDetail = goal.myGoalsDetails.find((item) => item.goalKeyId === addKey.id);
			setKeyDetail(keyDetail);
		}

		return () => {
			setIsDeleteKr(false);
			setErrorObj({ validKey: true, validDueDate: true });
		};
	}, [addKey]);

	useImperativeHandle(ref, () => ({
		callAddKeyForm(formSubmit) {
			addKeysForm(true, 1, formSubmit);
		},
		callUpdateKeyDetail(item, type) {
			updateKeyResult(item, type);
		},
		validations() {
			checkValidations();
		},
	}));

	const updateKeyResult = async (key, type) => {
		setIsDeleteKr(false);
		const keyToRemove = key.goalKeyId && key.goalKeyId > 0 ? 'goalKeyId' : 'keyId';
		if (type === 1) {
			const keyDetail = goal.myGoalsDetails.find((item) => item[keyToRemove] === key[keyToRemove]);
			setKeyDetail({ ...keyDetail, isEdit: true, keyToRemove });
			props.updateKeyDetail('', '', keyToRemove, key, type, true);
			setIsKeyResultAdded(false);
			setCheckUpdate(false);
		} else if (type === 2) {
			setIsDeleteKr(true);
			if (keyToRemove === 'goalKeyId') {
				setDeleteKr(true);
				props.setIsUpdate(true);

				const data = `goalType=2&goalId=${key.goalKeyId}&employeeId=${goal.employeeId}`;
				const resp = await props.deleteObjective(data);
				if (resp.status !== 200) {
					enqueueSnackbar(t('errorOnRemovingKr'), { variant: 'error', autoHideDuration: 3000 });
				} else if (resp.status === 200) {
					props.getAndUpdateObjective();
					//props.updateKeyDetail('', '', keyToRemove, key, type);
					enqueueSnackbar(t('krRemovedSuccess'), { variant: 'success', autoHideDuration: 3000 });
				}
			} else {
				props.updateKeyDetail('', '', keyToRemove, key, type);
				enqueueSnackbar(t('krRemovedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			}
			setIsKeyResultAdded(false);
			setKeyDetail({
				keyId: 0,
				goalKeyId: 0,
				keyDescription: '',
				score: 0,
				dueDate: formatDate(goal.endDate),
				contributors: [...goal.contributors],
				importedType: 0,
				importedId: 0,
				keyAdded: true,
				selectedUser: [...goal.selectedUser],
			});
		}
	};

	const checkValidations = () => {
		if (keyDetail.keyDescription.trim() === '') {
			setErrorObj({ validDueDate: true, validKey: false });
			return false;
		} else if (!keyDetail.dueDate || keyDetail.dueDate === 'Invalid date') {
			setErrorObj({ validKey: true, validDueDate: false });
			return false;
		}
		return true;
	};

	/** add keys */
	const addKeysForm = async (isKeyAdded, type, formSubmit) => {
		if (type === 1 && keyDetail.keyDescription.trim() === '' && goal.myGoalsDetails && goal.myGoalsDetails.length > 0) {
			setErrorObj(() => ({ validKey: true, validDueDate: true }));
			setIsKeyResultAdded(true);
		} else {
			if (checkValidations()) {
				if (keyDetail.isEdit) {
					await props.updateKeyDetail('', '', keyDetail.keyToRemove, keyDetail, 1, false);
				} else {
					await props.addKeyDetail({ ...keyDetail, highlight: true }, type, formSubmit);
				}
				setIsKeyResultAdded(isKeyAdded);
				setErrorObj(() => ({ validKey: true, validDueDate: true }));
				if (!Boolean(formSubmit)) {
					setKeyDetail({
						keyId: 0,
						goalKeyId: 0,
						keyDescription: '',
						score: 0,
						dueDate: formatDate(goal.endDate),
						contributors: [...goal.contributors],
						importedType: 0,
						importedId: 0,
						keyAdded: true,
						selectedUser: [...goal.selectedUser],
					});
				}
			}
		}
	};

	const { goal } = props;
	const [keyDetail, setKeyDetail] = useState({
		keyId: 0,
		goalKeyId: 0,
		keyDescription: '',
		score: 0,
		dueDate: formatDate(goal.endDate),
		contributors: [...goal.contributors],
		importedType: 0,
		importedId: 0,
		selectedUser: [...goal.selectedUser],
	});

	/** add contributor */
	const onSelectedUser = async (selected) => {
		const isExistInKey =
			keyDetail.selectedUser && keyDetail.selectedUser.find((user) => user.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExistInKey) {
			const KeyId = keyDetail.goalKeyId ? keyDetail.goalKeyId : 0;
			const sourceId = keyDetail.source && keyDetail.source > 0 ? keyDetail.source : KeyId;

			const apiData = `sourceType=2&sourceId=${sourceId}&employeeId=${selected[0].employeeId}`;
			const resp = await props.checkAlignStatus(apiData);
			const { entity } = resp.data;

			if (!entity) {
				setCheckUpdate(true);
				const allUser = [...keyDetail.selectedUser, selected[0]];
				const allUserIds = allUser.map((item) => item.employeeId);
				setKeyDetail(() => ({
					...keyDetail,
					selectedUser: allUser,
					contributors: allUserIds,
				}));
				if (addKey.type === 'editKey' || addKey.type === 'assignKr' || keyDetail.isEdit) {
					props.updateKeyDetail(allUserIds, 'contributors', keyDetail.keyToRemove, keyDetail, 1, true);
				}
			} else {
				enqueueSnackbar(`${getFullName(selected[0])} ${t('MyGoalAlreadyAlignedKR')}`, {
					variant: 'info',
					autoHideDuration: 3000,
				});
			}
		}
	};

	/** on input value change */
	const handleKeyChange = (e) => {
		const value = e.target.value;
		setKeyDetail({
			...keyDetail,
			keyId: !keyDetail.keyId || keyDetail.keyId === 0 ? createUUID() : keyDetail.keyId,
			keyDescription: value,
		});
		setCheckUpdate(true);
		setIsDeleteKr(false);
		if (addKey.type === 'editKey' || keyDetail.isEdit) {
			props.updateKeyDetail(value, 'keyDescription', keyDetail.keyToRemove, keyDetail, 1, true);
		}
	};

	/** remove contributor function */
	const removeKrUser = async ({ employeeId }) => {
		const keyToRemove = keyDetail.goalKeyId && keyDetail.goalKeyId > 0 ? 'goalKeyId' : 'keyId';
		const user = keyDetail.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = keyDetail.selectedUser
			.filter((item) => item.employeeId !== employeeId)
			.map((item) => item.employeeId);
		setKeyDetail({ ...keyDetail, selectedUser: user, contributors: [...userIds], keyToRemove: keyToRemove });

		if (
			addKey.type === 'addObjective' ||
			addKey.type === 'editObjective' ||
			addKey.type === 'editKey' ||
			addKey.type === 'assignKr' ||
			keyDetail.isEdit
		) {
			await props.setIsUpdate(true);
			await props.updateKeyDetail([...userIds], 'contributors', keyDetail.keyToRemove, keyDetail, 1, true, employeeId);
		}

		const data = `goalType=2&goalId=${keyDetail.goalKeyId}&employeeId=${employeeId}&status=0`;

		if (addKey.type !== 'addObjective') {
			const resp = await props.deleteContributor(data);
			if (resp.status === 200) {
				props.setCheckContributorRemove(true);
				enqueueSnackbar(t('contributorDeletedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else {
				enqueueSnackbar(t('contributorDeletedFail'), { variant: 'error', autoHideDuration: 3000 });
			}
		} else {
			enqueueSnackbar(t('contributorDeletedSuccess'), { variant: 'success', autoHideDuration: 3000 });
		}
	};

	return (
		<Fragment>
			<div className='okr-objective'>
				<Typography variant='h4' className=''>
					{goal.objectiveName}
				</Typography>
				{addKey.type === 'assignOkr' && (
					<Typography variant='body2'>
						{getMonthDate(goal.endDate)} {goal.dueCycle ? `Cycle: ${goal.dueCycle}` : ''}
					</Typography>
				)}
			</div>
			{addKey.type === 'assignOkr' && (
				<Fragment>
					{!goal.isPrivate && (
						<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
							<AssignContributor
								{...props}
								goal={goal}
								onSelectedUser={props.onSelectedUserOkr}
								removeUser={props.removeUser}
							/>
						</FormControl>
					)}
					<div className='due-date calender-date'>
						<DatePicker
							value={goal.endDate}
							handleDateChange={props.handleDateChange}
							name={'endDate'}
							minDate={goal.startDate}
						/>
					</div>
				</Fragment>
			)}
			<KeyList
				type='kr'
				goal={goal}
				addKey={addKey}
				keyDetail={keyDetail}
				handleKeyDateChange={handleDateChange}
				onSelectedUser={onSelectedUser}
				removeKrUser={removeKrUser}
				errorObj={errorObj}
				handleKeyChange={handleKeyChange}
				addKeysForm={addKeysForm}
				updateKeyResult={updateKeyResult}
				deleteKr={deleteKr}
				setIsUpdate={props.setIsUpdate}
				{...props}
			/>
		</Fragment>
	);
});

export default AddKeyResult;
