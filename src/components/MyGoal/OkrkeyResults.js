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
} from '@material-ui/core';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import { getMonthDate, formatDate } from '../../config/utils';
import GlobalSearch from '../Common/GlobalSearch';

export default function AddKeyResult(props) {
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
			setKeyDetail(() => ({
				...keyDetail,
				selectedUser: [...keyDetail.selectedUser, { ...keyDetail.selectedUser, ...selected[0] }],
			}));
		}
	};

	const handleKeyChange = (e) => {
		setAddKeys(false);
		setKeyDetail({ ...keyDetail, keyId: keyDetail.keyId + 1, keyDescription: e.target.value });
	};
	return (
		<Fragment>
			<div className='okr-objective'>
				<Typography variant='body2' component='span'>
					{''}
				</Typography>
				<Typography className=''>{goal.objectiveName}</Typography>
			</div>
			<div className='okr-keys'>
				<Fragment>
					<div className='okr-keys-cycle'>
						<Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
							{`${goal.myGoalsDetails.length} Keys Result(s)`} <FeedbackRightArrow />
						</Button>
						<Typography variant='body2'>{getMonthDate(goal.endDate)} Cycle: Q2, 2020</Typography>
					</div>
					<Collapse in={checked}>
						<List>
							{goal.myGoalsDetails.map((item) => (
								<ListItem key={item.keyId}>
									<ListItemText primary={item.keyDescription} secondary={getMonthDate(item.dueDate)} />
								</ListItem>
							))}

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
										helperText={keyDetail.keyDescription === '' && !errorObj.validKey ? 'Please enter key result' : ''}
									/>
									<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
										<InputLabel shrink htmlFor='employee-search'>
											{'Assign a Contributor(s)'}
										</InputLabel>
										<GlobalSearch module={'myGoal'} multiple={true} onSelectedUser={onSelectedUser} {...props} />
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
							<ListItem>
								<div className='add-kr-btn'>
									<Button className='add-btn2' onClick={addKeysForm}>
										<ContributorAddIcon />
									</Button>
									<Link onClick={addKeysForm}>Add Key Result</Link>
								</div>
							</ListItem>
						</List>
					</Collapse>
				</Fragment>
			</div>
		</Fragment>
	);
}
