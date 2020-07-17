import React, { useState, Fragment, useEffect } from 'react';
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
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import { getMonthDate, formatDate } from '../../config/utils';
import Contributors from './Contributors';
import DatePicker from '../Common/DatePicker';
import AssignContributor from './AssignContributor';

export default function AddKeyResult(props) {
	const { enqueueSnackbar } = useSnackbar();

	const { addKey } = props;
	const [checked, setChecked] = useState(true);
	const [errorObj, setErrorObj] = useState({ validKey: true, validDueDate: true });

	const handleDateChange = (date) => {
		setKeyDetail({ ...keyDetail, dueDate: formatDate(date) });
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
			setKeyDetail({
				...keyDetail,
			});
		}
	}, [addKey]);

	const addKeysForm = async (e) => {
		e.preventDefault();
		if (keyDetail.keyDescription.trim() === '') {
			setErrorObj({ validDueDate: true, validKey: false });
		} else if (!keyDetail.dueDate) {
			setErrorObj({ validKey: true, validDueDate: false });
		} else {
			await props.addKeyDetail(keyDetail);
			setErrorObj(() => ({ validKey: true, validDueDate: true }));
			setKeyDetail({
				keyId: 0,
				goalKeyId: 0,
				keyDescription: '',
				score: 0,
				dueDate: null,
				contributors: [],
				importedType: 0,
				importedId: 0,
				keyAdded: true,
				selectedUser: [...goal.selectedUser],
			});
		}
	};

	const { goal } = props;
	const [keyDetail, setKeyDetail] = useState({
		keyId: 0,
		goalKeyId: 0,
		keyDescription: '',
		score: 0,
		dueDate: null,
		contributors: [...goal.contributors],
		importedType: 0,
		importedId: 0,
		selectedUser: [...goal.selectedUser],
	});

	const onSelectedUser = (selected) => {
		const isExist = goal.selectedUser && goal.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		const isExistInKey =
			goal.myGoalsDetails &&
			goal.myGoalsDetails.find(
				(item) => item.selectedUser && item.selectedUser.find((user) => user.employeeId === selected[0].employeeId)
			);
		if (selected.length > 0 && !isExist && !isExistInKey) {
			const allUser = [...keyDetail.selectedUser, { ...keyDetail.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => item.employeeId);
			setKeyDetail(() => ({
				...keyDetail,
				selectedUser: allUser,
				contributors: allUserIds,
			}));
			if (addKey.type === 'editKey' || addKey.type === 'assignKr') {
				props.updateKeyDetail(allUserIds, 'contributors');
			}
		}
	};

	const handleKeyChange = (e) => {
		const value = e.target.value;
		setKeyDetail({ ...keyDetail, keyId: keyDetail.keyId + 1, keyDescription: value });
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
			props.updateKeyDetail([...userIds], 'contributors');
		}
		const data = `goalType=2&goalId=${keyDetail.goalKeyId}&employeeId=${employeeId}`;
		if (addKey.type !== 'addObjective') {
			const resp = await props.deleteContributor(data);
			if (resp.status === 200) {
				enqueueSnackbar('contributor removed successfully', { variant: 'success', autoHideDuration: 3000 });
			} else {
				enqueueSnackbar('Error while removing contributor', { variant: 'error', autoHideDuration: 3000 });
			}
		}
	};

	const getContributorAndDueDate = (item) => (
		<Box display='flex'>
			<Contributors type='add' contributors={item.selectedUser} />
			{getMonthDate(item.dueDate)}
		</Box>
	);

	const KeyContributor = () => {
		return (
			<Fragment>
				<FormControl className='assign-contributor' variant='outlined' style={{ width: '50%' }}>
					<AssignContributor {...props} goal={keyDetail} onSelectedUser={onSelectedUser} removeUser={removeUser} />
				</FormControl>
				<FormControl variant='outlined' style={{ width: '50%' }}>
					<div className='due-date' style={{ display: 'flex', justifyContent: 'center' }}>
						<DatePicker
							value={keyDetail.dueDate}
							handleDateChange={handleDateChange}
							name={'endDate'}
							maxDate={goal.endDate}
							error={!errorObj.validDueDate && !keyDetail.dueDate}
							helperText={!errorObj.validDueDate && !keyDetail.dueDate ? 'Please enter due date' : ''}
						/>
					</div>
				</FormControl>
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
					<Typography variant='body2'>{getMonthDate(goal.endDate)} Cycle: Q2, 2020</Typography>
				)}
			</div>
			{addKey.type === 'assignOkr' && (
				<Fragment>
					<FormControl className='assign-contributor' variant='outlined' style={{ width: '50%' }}>
						<AssignContributor
							{...props}
							goal={goal}
							onSelectedUser={props.onSelectedUserOkr}
							removeUser={props.removeUser}
						/>
					</FormControl>
					<FormControl variant='outlined' style={{ width: '50%' }}>
						<div className='due-date' style={{ display: 'flex', justifyContent: 'center' }}>
							<DatePicker
								value={goal.endDate}
								handleDateChange={props.handleDateChange}
								name={'endDate'}
								minDate={goal.startDate}
							/>
						</div>
					</FormControl>
				</Fragment>
			)}
			<div className='okr-keys'>
				<Fragment>
					<div className='okr-keys-cycle'>
						<Button
							disabled={addKey.type === 'editKey'}
							variant='contained'
							className={checked ? 'btn3 btn-collapsed' : 'btn3'}
							onClick={handleChange}
						>
							{`${goal.myGoalsDetails.length} Keys Result(s)`} <FeedbackRightArrow />
						</Button>
						{addKey.type !== 'assignOkr' && (
							<Typography variant='body2'>{getMonthDate(goal.endDate)} Cycle: Q2, 2020</Typography>
						)}
					</div>
					<Collapse in={checked}>
						<List>
							{addKey.type !== 'editKey' &&
								addKey.type !== 'assignKr' &&
								goal.myGoalsDetails.map((item) => (
									<ListItem key={item.keyId}>
										<ListItemText primary={item.keyDescription} secondary={getContributorAndDueDate(item)} />
									</ListItem>
								))}
							{addKey.type === 'assignKr' && (
								<Fragment>
									<ListItem key={keyDetail.goalKeyId}>
										<ListItemText primary={keyDetail.keyDescription} secondary={getContributorAndDueDate(keyDetail)} />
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
											helperText={
												keyDetail.keyDescription === '' && !errorObj.validKey ? 'Please enter key result' : ''
											}
										/>
									)}
									<KeyContributor />
								</ListItem>
							)}

							{(addKey.type === 'addObjective' || addKey.type === 'editOkr' || addKey.type === 'addKey') && (
								<ListItem>
									<div className='add-kr-btn'>
										<Button className='add-btn2' onClick={addKeysForm}>
											<ContributorAddIcon />
										</Button>
										<Link onClick={addKeysForm}>Add Key Result</Link>
									</div>
								</ListItem>
							)}
						</List>
					</Collapse>
				</Fragment>
			</div>
		</Fragment>
	);
}
