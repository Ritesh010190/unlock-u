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
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import AddKeyResult from './OkrkeyResults';
import { GoalModel } from '../../config/constant';
import { Fragment } from 'react';

export const ImportObjective = (props) => {
	const { handleDrawerClose } = props;
	const [okrLink, setOkrLink] = useState('Align to Objectives');
	const [goal, setGoal] = useState(GoalModel);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [checkedType, setCheckedType] = useState(false);
	const [showKeyResult, setShowKeyResult] = useState(false);

	const handleDateChange = (date, name) => {
		setGoal({ ...goal, [name]: date });
	};
	const handleLinkChange = (event) => {
		setOkrLink(event.target.value);
	};

	const submitRequest = () => {
		setIsFormSubmit(true);
		const data = [{ ...goal }];
		props.addMyGoals(data);
	};

	const handleChange = (e, name) => {
		e.preventDefault();
		const { target } = e;
		const isCheck = target.checked && target.checked ? true : false;
		setGoal({ ...goal, [name]: name === 'private' ? isCheck : target.value });
	};

	const showAddKeyResult = (showKey) => {
		setShowKeyResult(showKey);
	};

	const addKeyDetail = (detail) => {
		setGoal({ ...goal, myGoalsDetails: [{ ...goal.myGoalsDetails }, { ...detail }] });
	};

	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div className='okr-drawer-area'>
				<div className='drawer-head'>
					<Typography variant='h4'>{'Import Previous Objectives'}</Typography>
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
						<MenuItem value={'Create New Objective'}>{'Create New Objective'}</MenuItem>
						<MenuItem value={'Import Previous Objectives'}>{'Import Previous Objectives'}</MenuItem>
					</Select>
				</div>
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-drawer-form-area'>

						</div>
					</div>
				</div>
			</div>
		</Drawer>
	);
};
