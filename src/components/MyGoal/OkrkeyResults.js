import React, { useState, Fragment } from 'react';
import {
	Typography,
	List,
	ListItem,
	ListItemText,
	FormControl,
	InputLabel,
	TextField,
	Button,
	Collapse,
	Link,
	Avatar,
	Box,
} from '@material-ui/core';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import { getMonthDate, formatDate, getUserName } from '../../config/utils';
import GlobalSearch from '../Common/GlobalSearch';
import Contributors from './Contributors';

export default function AddKeyResult(props) {
	const { addKey } = props;
	const [checked, setChecked] = useState(true);
	const [addKeys, setAddKeys] = useState(false);
	const [errorObj, setErrorObj] = useState({ validKey: true, validDueDate: true });

	const handleDateChange = (date) => {
		setKeyDetail({ ...keyDetail, dueDate: formatDate(date) });
	};

	const handleChange = () => {
		setChecked((prev) => !prev);
	};
	const addKeysForm = async (e) => {
		setAddKeys(() => false);
		e.preventDefault();
		// setKeyDetail({ ...keyDetail, contributors: [...goal.selectedUser.map((item) => item.employeeId)] });
		if (keyDetail.keyDescription.trim() === '') {
			setErrorObj({ validDueDate: true, validKey: false });
		} else if (!keyDetail.dueDate) {
			setErrorObj({ validKey: true, validDueDate: false });
		} else {
			await props.addKeyDetail(keyDetail);
			setAddKeys(true);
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
		contributors: [],
		importedType: 0,
		importedId: 0,
		selectedUser: [...goal.selectedUser],
	});

	const onSelectedUser = (selected) => {
		const isExist = goal.selectedUser && goal.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const allUser = [...keyDetail.selectedUser, { ...keyDetail.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => item.employeeId);
			setKeyDetail(() => ({
				...keyDetail,
				selectedUser: allUser,
				contributors: allUserIds,
			}));
		}
	};

	const handleKeyChange = (e) => {
		setAddKeys(false);
		setKeyDetail({ ...keyDetail, keyId: keyDetail.keyId + 1, keyDescription: e.target.value });
	};

	const removeUser = ({ employeeId }) => {
		setKeyDetail({
			...keyDetail,
			selectedUser: keyDetail.selectedUser.filter((item) => item.employeeId !== employeeId),
		});
	};

	const getContributorAndDueDate = (item) => (
		<Box display='flex'>
			<Contributors type='add' contributors={item.selectedUser} />
			{getMonthDate(item.dueDate)}
		</Box>
	);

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
						<InputLabel shrink htmlFor='employee-search'>
							{'Assign a Contributor(s)'}
						</InputLabel>
						<GlobalSearch module={'myGoal'} onSelectedUser={props.onSelectedUserOkr} {...props} />
						<div className='contributors-chip'>
							<List>
								{goal.selectedUser &&
									goal.selectedUser.length > 0 &&
									goal.selectedUser.map((item) => (
										<ListItem>
											{item.imagePath ? <Avatar src={item.imagePath} /> : <Avatar>{getUserName(item)}</Avatar>}
											<Typography>{`${item.firstName} ${item.lastName}`}</Typography>
											<Button className='cancel-btn' onClick={() => removeUser(item)}>
												X
											</Button>
										</ListItem>
									))}
							</List>
						</div>
					</FormControl>
					<FormControl variant='outlined' style={{ width: '50%' }}>
						<div className='due-date' style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
							<MuiPickersUtilsProvider utils={DateFnsUtils}>
								<KeyboardDatePicker
									disablePast
									disableToolbar
									autoOk
									variant='inline'
									format='MM/dd/yyyy'
									id='end-date'
									label='Due Date'
									value={goal.endDate ? goal.endDate : null}
									onChange={(e) => props.handleDateChange(e, 'endDate')}
									KeyboardButtonProps={{
										'aria-label': 'change date',
									}}
									minDate={goal.startDate}
								/>
							</MuiPickersUtilsProvider>
						</div>
					</FormControl>
				</Fragment>
			)}
			<div className='okr-keys'>
				<Fragment>
					<div className='okr-keys-cycle'>
						<Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
							{`${goal.myGoalsDetails.length} Keys Result(s)`} <FeedbackRightArrow />
						</Button>
						{addKey.type !== 'assignOkr' && (
							<Typography variant='body2'>{getMonthDate(goal.endDate)} Cycle: Q2, 2020</Typography>
						)}
					</div>
					<Collapse in={checked}>
						<List>
							{goal.myGoalsDetails.map((item) => (
								<ListItem key={item.keyId}>
									<ListItemText primary={item.keyDescription} secondary={getContributorAndDueDate(item)} />
								</ListItem>
							))}

							{addKey.type !== 'assignOkr' && (
								<ListItem>
									<form className='okr-form-fields' noValidate autoComplete='off'>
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
										<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
											<InputLabel shrink htmlFor='employee-search'>
												{'Assign a Contributor(s)'}
											</InputLabel>
											<GlobalSearch module={'myGoal'} multiple={true} onSelectedUser={onSelectedUser} {...props} />
											<div className='contributors-chip'>
												<List>
													{keyDetail.selectedUser &&
														keyDetail.selectedUser.length > 0 &&
														keyDetail.selectedUser.map((item) => (
															<ListItem>
																{item.imagePath ? (
																	<Avatar src={item.imagePath} />
																) : (
																	<Avatar>{getUserName(item)}</Avatar>
																)}
																<Typography>{`${item.firstName} ${item.lastName}`}</Typography>
																<Button className='cancel-btn' onClick={() => removeUser(item)}>
																	X
																</Button>
															</ListItem>
														))}
												</List>
											</div>
										</FormControl>
										<div className='due-date'>
											<MuiPickersUtilsProvider utils={DateFnsUtils}>
												<KeyboardDatePicker
													autoOk
													disableToolbar
													disablePast
													variant='inline'
													format='MM/dd/yyyy'
													id='due-date'
													label='Due Date'
													maxDate={goal.endDate}
													maxDateMessage={'Key Due date can not be greater than Objective end date'}
													value={keyDetail.dueDate}
													onChange={handleDateChange}
													KeyboardButtonProps={{
														'aria-label': 'change date',
													}}
													error={!errorObj.validDueDate && !keyDetail.dueDate}
													helperText={!errorObj.validDueDate && !keyDetail.dueDate ? 'Please enter due date' : ''}
												/>
											</MuiPickersUtilsProvider>
										</div>
									</form>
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
