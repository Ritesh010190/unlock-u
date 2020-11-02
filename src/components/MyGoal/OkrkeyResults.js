/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect, forwardRef, useImperativeHandle } from 'react';
import {
	Typography,
	List,
	ListItem,
	ListItemText,
	FormControl,
	TextField,
	Button,
	Collapse,
	Link,
	Box,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { getMonthDate, formatDate, createUUID, getFullName } from '../../config/utils';
import Contributors from './Contributors';
import DatePicker from '../Common/DatePicker';
import AssignContributor from './AssignContributor';
import KeyList from './keyList';

const AddKeyResult = forwardRef((props, ref) => {
	const { enqueueSnackbar } = useSnackbar();

	const { addKey, setIsKeyResultAdded, setCheckUpdate } = props;
	const [checked, setChecked] = useState(false);
	const [errorObj, setErrorObj] = useState({ validKey: true, validDueDate: true });
	const handleDateChange = (date) => {
		setErrorObj(() => ({ validKey: true, validDueDate: true }));
		setKeyDetail({ ...keyDetail, dueDate: formatDate(date) });
		setCheckUpdate(true);
		if (addKey.type === 'editKey') {
			props.updateKeyDetail(formatDate(date), 'dueDate');
		}
	};

	const handleChange = () => {
		setChecked((prev) => !prev);
	};

	useEffect(() => {
		if (addKey.type === 'editKey' || addKey.type === 'assignKr') {
			const keyDetail = goal.myGoalsDetails.find((item) => item.goalKeyId === addKey.id);
			setKeyDetail(keyDetail);
		}

		return () => {
			setChecked(false);
			setErrorObj({ validKey: true, validDueDate: true });
		};
	}, [addKey]);

	useImperativeHandle(ref, () => ({
		callAddKeyForm() {
			addKeysForm(true);
		},
	}));

	const addKeysForm = async (isKeyAdded) => {
		if (keyDetail.keyDescription.trim() === '') {
			setErrorObj({ validDueDate: true, validKey: false });
		} else if (!keyDetail.dueDate || keyDetail.dueDate === 'Invalid date') {
			setErrorObj({ validKey: true, validDueDate: false });
		} else {
			await props.addKeyDetail(keyDetail);
			setIsKeyResultAdded(isKeyAdded);
			setErrorObj(() => ({ validKey: true, validDueDate: true }));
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
			setChecked(true);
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

	const onSelectedUser = async (selected) => {
		// const isExist = goal.selectedUser && goal.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		const isExistInKey =
			keyDetail.selectedUser && keyDetail.selectedUser.find((user) => user.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExistInKey) {
			const sourceId = keyDetail.source && keyDetail.source > 0 ? keyDetail.source : 0;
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
				if (addKey.type === 'editKey' || addKey.type === 'assignKr') {
					props.updateKeyDetail(allUserIds, 'contributors');
				}
			} else {
				enqueueSnackbar(`${getFullName(selected[0])} is already aligned with this Key Result`, {
					variant: 'info',
					autoHideDuration: 3000,
				});
			}
		}
	};

	const handleKeyChange = (e) => {
		const value = e.target.value;
		setKeyDetail({ ...keyDetail, keyId: keyDetail.keyId + 1, keyDescription: value });
		setCheckUpdate(true);
		if (addKey.type === 'editKey') {
			props.updateKeyDetail(value, 'keyDescription');
		}
	};

	const removeUser = async ({ employeeId }) => {
		const user = keyDetail.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = keyDetail.selectedUser
			.filter((item) => item.employeeId !== employeeId)
			.map((item) => item.employeeId);
		setKeyDetail({ ...keyDetail, selectedUser: user, contributors: [...userIds] });
		if (addKey.type === 'editKey' || addKey.type === 'assignKr') {
			props.updateKeyDetail([...userIds], 'contributors', employeeId);
		}
		const data = `goalType=2&goalId=${keyDetail.goalKeyId}&employeeId=${employeeId}`;
		if (addKey.type !== 'addObjective') {
			const resp = await props.deleteContributor(data);
			if (resp.status === 200) {
				props.setCheckContributorRemove(true);
				enqueueSnackbar('contributor removed successfully', { variant: 'success', autoHideDuration: 3000 });
			} else {
				enqueueSnackbar('Error while removing contributor', { variant: 'error', autoHideDuration: 3000 });
			}
		}
	};

	const getContributorAndDueDate = (item) => (
		<Fragment>
			<Contributors type='add' contributors={item.selectedUser} />
			<Typography variant='body2'>{getMonthDate(item.dueDate)}</Typography>
		</Fragment>
	);

	return (
		<Fragment>
			<div className='okr-objective'>
				<Typography variant='body2' component='span'>
					{''}
				</Typography>
				<Typography className=''>{goal.objectiveName}</Typography>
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
				handleDateChange={handleDateChange}
				onSelectedUser={onSelectedUser}
				removeUser={removeUser}
				errorObj={errorObj}
				handleKeyChange={handleKeyChange}
				addKeysForm={addKeysForm}
			/>
		</Fragment>
	);
});

export default AddKeyResult;
