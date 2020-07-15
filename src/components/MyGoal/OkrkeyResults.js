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
import { getMonthDate, getFormatedDate } from '../../config/utils';
import GlobalSearch from '../Common/GlobalSearch';

export default function AddKeyResult(props) {
	const [checked, setChecked] = useState(true);
	const [addKeys, setAddKeys] = useState(false);
	const [dueDate, setDueDate] = useState(null);
	const [errorObj, setErrorObj] = useState({ validKey: true, validDueDate: true });

	const handleDateChange = (date) => {
		setKeyDetail({ ...keyDetail, dueDate: getFormatedDate(date) });
		setDueDate(date);
	};
	const handleChange = () => {
		setChecked((prev) => !prev);
	};
	const addKeysForm = (e) => {
		e.preventDefault();
		console.log(errorObj);
		if (keyDetail.keyDescription.trim() === '' && !addKeys) {
			setErrorObj({ validDueDate: true, validKey: false });
		} else if (!keyDetail.dueDate) {
			setErrorObj({ validKey: true, validDueDate: false });
		} else {
			setAddKeys(true);
			setErrorObj(() => ({ validKey: true, validDueDate: true }));
			props.addKeyDetail(keyDetail);
			setKeyDetail(() => ({
				keyId: 0,
				goalKeyId: 0,
				keyDescription: '',
				score: 0,
				dueDate: null,
				contributors: [],
				importedType: 0,
				importedId: 0,
			}));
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
	});

	const onSelectedUser = (selected) => {
		setKeyDetail(() => ({ ...keyDetail, contributors: [...selected.map((item) => item.employeeId)] }));
	};

	const handleKeyChange = (e) => {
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

							{(addKeys || goal.myGoalsDetails.length === 0) && (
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
										</FormControl>
										<div className='due-date'>
											<MuiPickersUtilsProvider utils={DateFnsUtils}>
												<KeyboardDatePicker
													autoOk
													disableToolbar
													variant='inline'
													format='MM/dd/yyyy'
													id='due-date'
													label='Due Date'
													value={dueDate}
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
