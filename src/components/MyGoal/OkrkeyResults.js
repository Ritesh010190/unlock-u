/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Typography, List, ListItem, FormControl, TextField, Button, Collapse, Link, Box } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { AddIconSvg, EditIcon, DeleteIcon } from '../../config/svg/CommonSvg';
import { getMonthDate, formatDate, createUUID, getFullName } from '../../config/utils';
import Contributors from './Contributors';
import DatePicker from '../Common/DatePicker';
import AssignContributor from './AssignContributor';

const AddKeyResult = forwardRef((props, ref) => {
	const { enqueueSnackbar } = useSnackbar();
	const { addKey, setIsKeyResultAdded, setCheckUpdate, setIsDeleteKr } = props;
	const [checked, setChecked] = useState(false);
	const [errorObj, setErrorObj] = useState({ validKey: true, validDueDate: true });

	const handleDateChange = (date) => {
		setErrorObj(() => ({ validKey: true, validDueDate: true }));
		setKeyDetail({ ...keyDetail, dueDate: formatDate(date) });
		setCheckUpdate(true);
		if (addKey.type === 'editKey' || keyDetail.isEdit) {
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
			setIsDeleteKr(false);
			setChecked(false);
			setErrorObj({ validKey: true, validDueDate: true });
		};
	}, [addKey]);

	useImperativeHandle(ref, () => ({
		callAddKeyForm() {
			addKeysForm(true);
		},
	}));

	const updateKeyResult = async (key, type) => {
		setIsDeleteKr(false);
		console.log(goal, key);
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
				const data = `goalType=2&goalId=${key.goalKeyId}&employeeId=${goal.employeeId}`;
				const resp = await props.deleteObjective(data);
				if (resp.status !== 200) {
					enqueueSnackbar('Error while removing Key Result', { variant: 'error', autoHideDuration: 3000 });
				}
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
			props.updateKeyDetail('', '', keyToRemove, key, type);
			enqueueSnackbar('Key Result removed successfully', { variant: 'success', autoHideDuration: 3000 });
		}
	};

	const addKeysForm = async (isKeyAdded) => {
		if (keyDetail.keyDescription.trim() === '') {
			setErrorObj({ validDueDate: true, validKey: false });
		} else if (!keyDetail.dueDate || keyDetail.dueDate === 'Invalid date') {
			setErrorObj({ validKey: true, validDueDate: false });
		} else {
			if (keyDetail.isEdit) {
				await props.updateKeyDetail('', '', keyDetail.keyToRemove, keyDetail, 1, false);
			} else {
				await props.addKeyDetail({ ...keyDetail, highlight: true });
			}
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
				if (addKey.type === 'editKey' || addKey.type === 'assignKr' || keyDetail.isEdit) {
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
			props.updateKeyDetail(value, 'keyDescription');
		}
	};

	const removeUser = async ({ employeeId }) => {
		const user = keyDetail.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = keyDetail.selectedUser
			.filter((item) => item.employeeId !== employeeId)
			.map((item) => item.employeeId);
		setKeyDetail({ ...keyDetail, selectedUser: user, contributors: [...userIds] });
		if (addKey.type === 'editKey' || addKey.type === 'assignKr' || keyDetail.isEdit) {
			props.updateKeyDetail([...userIds], 'contributors', employeeId);
		}
		const data = `goalType=2&goalId=${keyDetail.goalKeyId}&employeeId=${employeeId}&status=0`;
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

	const KeyContributor = () => {
		return (
			<Fragment>
				{!goal.isPrivate && (
					<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
						<AssignContributor {...props} goal={keyDetail} onSelectedUser={onSelectedUser} removeUser={removeUser} />
					</FormControl>
				)}
				<div className='due-date calender-date'>
					<DatePicker
						value={keyDetail.dueDate}
						handleDateChange={handleDateChange}
						format='MMMM d'
						name={'endDate'}
						maxDate={goal.endDate}
						error={!errorObj.validDueDate}
						helperText={!errorObj.validDueDate ? 'Please enter due date' : ''}
					/>
				</div>
			</Fragment>
		);
	};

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
			<div className='okr-keys'>
				<Fragment>
					<div className='okr-keys-cycle'>
						<Button
							disabled={addKey.type === 'editKey' || addKey.type === 'assignKr'}
							variant='contained'
							className={checked ? 'btn3 btn-collapsed' : 'btn3'}
							onClick={handleChange}
						>
							{`${goal.myGoalsDetails && goal.myGoalsDetails.length} Keys Result(s)`} <RightArrowIcon />
						</Button>
						{addKey.type !== 'assignOkr' && (
							<Typography variant='body2'>
								{getMonthDate(goal.endDate)} {goal.dueCycle ? `Cycle: ${goal.dueCycle}` : ''}
							</Typography>
						)}
					</div>

					<List>
						<Collapse className='okr-key-content' in={checked}>
							{addKey.type !== 'editKey' &&
								addKey.type !== 'assignKr' &&
								goal.myGoalsDetails &&
								goal.myGoalsDetails.map(
									(item) =>
										!item.isEdit && (
											<ListItem
												key={`${item.keyId}_${createUUID()}`}
												className={item.highlight ? 'newly-highlighted' : ''}
											>
												<Typography>{item.keyDescription}</Typography>
												<Box display='flex' alignItems='center' mb={2}>
													{getContributorAndDueDate(item)}
													{(addKey.type === 'addObjective' ||
														addKey.type === 'addKey' ||
														addKey.type === 'editOkr') && (
														<Fragment>
															<Button
																disabled={item.highlight}
																className='delete-btn'
																onClick={() => updateKeyResult(item, 1)}
															>
																<EditIcon />
															</Button>
															<Button
																disabled={item.highlight}
																className='edit-btn'
																onClick={() => updateKeyResult(item, 2)}
															>
																<DeleteIcon />
															</Button>
														</Fragment>
													)}
												</Box>
											</ListItem>
										)
								)}
						</Collapse>
						{addKey.type === 'assignKr' && (
							<Fragment>
								<ListItem key={keyDetail.goalKeyId}>
									<Typography>{keyDetail.keyDescription}</Typography>
									<Box display='flex' alignItems='center' mb={2}>
										{getContributorAndDueDate(keyDetail)}
									</Box>
									<KeyContributor />
								</ListItem>
							</Fragment>
						)}

						{addKey.type !== 'assignOkr' && addKey.type !== 'assignKr' && (
							<ListItem>
								{addKey.type !== 'assignKr' && (
									<TextField
										className='key-result-name'
										id='kr-name'
										placeholder='Type Key Result Name...'
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										value={keyDetail.keyDescription}
										onChange={(e) => handleKeyChange(e)}
										error={keyDetail.keyDescription === '' && !errorObj.validKey}
										helperText={keyDetail.keyDescription === '' && !errorObj.validKey ? 'Please enter key result' : ''}
									/>
								)}
								<KeyContributor />
							</ListItem>
						)}

						{(addKey.type === 'addObjective' || addKey.type === 'editOkr' || addKey.type === 'addKey') && (
							<ListItem>
								<div className='add-kr-btn'>
									<Button className='add-btn2' onClick={() => addKeysForm(false)}>
										<AddIconSvg />
									</Button>
									<Link onClick={() => addKeysForm(false)}>Add Key Result</Link>
								</div>
							</ListItem>
						)}
					</List>
				</Fragment>
			</div>
		</Fragment>
	);
});

export default AddKeyResult;
