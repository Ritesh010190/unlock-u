import React, { useState } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	TextField,
	InputLabel,
	ButtonGroup,
	Button,
	Select,
	MenuItem,
	Link,
	FormControlLabel,
	Checkbox,
} from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import AddKeyResult from './OkrkeyResults';
import { GoalModel } from '../../config/constant';

export const ObjectiveDrawer = (props) => {
	const { handleDrawerClose } = props;
	const [selectedDate, setSelectedDate] = useState(new Date('2020-07-09T21:11:54'));
	const [okrLink, setOkrLink] = useState('Align to Objectives');
	const [goal, setGoal] = useState(GoalModel);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [checkedType, setCheckedType] = useState(false);
	const [showKeyResult, setShowKeyResult] = useState(false);

	const handleDateChange = (date) => {
		setSelectedDate(date);
	};
	const handleLinkChange = (event) => {
		setOkrLink(event.target.value);
	};

	const submitRequest = () => {
		setIsFormSubmit(true);
		const data = [{ ...goal }];
		props.addMyGoals(data);
	};

	const handleChange = () => {};
	const showAddKeyResult = (showKey) => {
		setShowKeyResult(showKey);
	};
	const handleTypeChange = () => {
		setCheckedType(true);
	};

	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div className='okr-drawer-area'>
				<div className='drawer-head'>
					<Typography variant='h4'>{'Create New Objective	'}</Typography>
					<Select
						value={okrLink}
						onChange={handleLinkChange}
						className='drawer-okr-links'
						inputProps={{
							name: 'category',
							id: 'category-name',
						}}
					>
						<MenuItem value={'Align to Objectives'}>{'Align to Objectives'}</MenuItem>
						<MenuItem value={'Import Previous Objectives'}>{'Import Previous Objectives'}</MenuItem>
						<MenuItem value={'Create New Objective'}>{'Create New Objective'}</MenuItem>
					</Select>
				</div>
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-drawer-form-area'>
							<form className='okr-form-fields' noValidate autoComplete='off'>
								<div className='objective-field'>
									<TextField
										className='objective-name'
										id='obj-name'
										label='Objective Name'
										placeholder='Type Objective Name...'
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										error={isFormSubmit && goal.objectiveName === ''}
										helperText={isFormSubmit && goal.objectiveName === '' ? 'Please enter objective' : ''}
									/>
									<div className='objective-label'>
										<FormControlLabel
											control={
												<Checkbox checked={checkedType} onChange={handleTypeChange} name='private' color='primary' />
											}
											label='Private'
										/>
										<Typography variant='body2'>Select if you don't want this obj. to be visible to all.</Typography>
									</div>
								</div>
								<TextField
									className='objective-description'
									id='obj-description'
									name='obj-description'
									label='Objective Description'
									placeholder='Type your description here...'
									multiline
									rows={3}
									fullWidth
									InputLabelProps={{
										shrink: true,
									}}
								/>
								<FormControl className='objective-cycle' variant='outlined' style={{ width: '100%' }}>
									<InputLabel shrink htmlFor='obj-cycle'>
										Objective Cycle
									</InputLabel>
									<ButtonGroup color='primary' aria-label='outlined primary button group'>
										<Button>Quarterly</Button>
									</ButtonGroup>
								</FormControl>
								<div className='due-date'>
									<MuiPickersUtilsProvider utils={DateFnsUtils}>
										<KeyboardDatePicker
											disableToolbar
											variant='inline'
											format='MM/dd/yyyy'
											id='start-date'
											label='Start Date'
											value={selectedDate}
											onChange={handleDateChange}
											KeyboardButtonProps={{
												'aria-label': 'change date',
											}}
										/>
										<KeyboardDatePicker
											disableToolbar
											variant='inline'
											format='MM/dd/yyyy'
											id='end-date'
											label='End Date'
											value={selectedDate}
											onChange={() => handleDateChange}
											KeyboardButtonProps={{
												'aria-label': 'change date',
											}}
										/>
									</MuiPickersUtilsProvider>
								</div>
								<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
									<InputLabel shrink htmlFor='employee-search'>
										{'Assign a Contributor(s)'}
									</InputLabel>
								</FormControl>
								<div className='add-kr-btn' role='button' onClick={showAddKeyResult}>
									<Button className='add-btn2'>
										<ContributorAddIcon />
									</Button>
									<Link>Add Key Result</Link>
								</div>
								<div className='okr-form-action'>
									<Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 1)}>
										{'Save & Add Another'}
									</Button>
									<Button className='cancel-btn btn2' color='primary' onClick={(e) => submitRequest(e, 2)}>
										{'Save & Exit'}
									</Button>
								</div>
							</form>
						</div>
						<AddKeyResult />
					</div>
				</div>
			</div>
		</Drawer>
	);
};
