/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	TextField,
	InputLabel,
	Button,
	Select,
	MenuItem,
} from '@material-ui/core';
import _ from 'lodash';
import { useSnackbar } from 'notistack';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import GlobalSearch from '../../Common/GlobalSearch';

export const AddUser = (props) => {
	const { addUsersStatus, handleDrawerClose, organizationList } = props;
	console.log('organizationList', organizationList)
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const staticData = {
		firstName: "",
		lastName: "",
		employeeCode: "",
		emailId: "",
		designation: "",
		roleId: 0,
		organizationId: 0,
		reportingTo: "",
		selectedUser: []
	};

	const onSelectedUser = (selected) => {
		setFormData({ ...formData, reportingTo: selected[0].employeeId, selectedUser: selected });
	};

	const [formData, setFormData] = useState(staticData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(staticData)) {
			setModalOpen(true);
		} else {
			handleDrawerClose('', addUsersStatus);
		}
	};
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleDrawerClose('', addUsersStatus);
		}
		setModalOpen(false);
	};

	const checkWordCounter = (value) => {
		if (_.size(_.words(value.trim())) >= 35) {
			return false;
		}
		return true;
	};

	const checkValidation = () => {
		if (formData.firstName === '') {
			return false;
		} else if (formData.lastName === '') {
			return false;
		} else if (formData.emailId === '') {
			return false;
		}

		return true;
	};

	const submitRequest = (e, type) => {
		e.preventDefault();
		setIsFormSubmit(true);
		let data = formData;
		if (checkValidation()) {
			setLoader(true);
			//setCheckSaveType(type);
			props.addUsers(data);
		}
	};

	const handleChange = (e, name) => {
		e.preventDefault();
		const { target } = e;

		if (name === 'firstName' && !checkWordCounter(target.value)) {
			return false;
		} else if (name === 'lastName' && !checkWordCounter(target.value)) {
			return false;
		} else if (name === 'emailId' && !checkWordCounter(target.value)) {
			return false;
		} else {
			setFormData({ ...formData, [name]: target.value });
		}
	};

	return (
		<Fragment>
			<Drawer className='okr-drawer' anchor='right' open={true}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>

				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{'Add Users'}</Typography>
					</div>
					{loader && <LinearLoader data={props.addUsersStatus === 'success'} />}

					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<Fragment>
										<div className='users-fields'>
											<TextField
												className='users-fields-col2 first-name'
												id='first-name'
												label='First Name'
												placeholder='Type First Name...'
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.firstName}
												onChange={(e) => handleChange(e, 'firstName')}
												error={isFormSubmit && formData.firstName === ''}
												helperText={isFormSubmit && formData.firstName === '' ? 'Please enter First Name' : ''}
											/>
											<TextField
												className='users-fields-col2 last-name'
												id='last-name'
												label='Last Name'
												placeholder='Type Last Name...'
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.lastName}
												onChange={(e) => handleChange(e, 'lastName')}
												error={isFormSubmit && formData.lastName === ''}
												helperText={isFormSubmit && formData.lastName === '' ? 'Please enter Last Name' : ''}
											/>
										</div>

										<div className='users-fields'>
											<TextField
												className='users-fields-col2 employee-code'
												id='employee-code'
												label='Employee Code'
												placeholder='Type Employee Code...'
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.employeeCode}
												onChange={(e) => handleChange(e, 'employeeCode')}
												error={isFormSubmit && formData.employeeCode === ''}
												helperText={isFormSubmit && formData.employeeCode === '' ? 'Please enter Employee Code' : ''}
											/>
											<TextField
												className='users-fields-col2 email-id'
												id='email-id'
												label='Email Id'
												placeholder='Type Email Id...'
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.emailId}
												onChange={(e) => handleChange(e, 'emailId')}
												error={isFormSubmit && formData.emailId === ''}
												helperText={isFormSubmit && formData.emailId === '' ? 'Please enter Email Id' : ''}
											/>
										</div>

										<div className='users-fields'>
											<TextField
												className='users-fields-col2 designation'
												id='designation'
												label='Designation'
												placeholder='Type Designation...'
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.designation}
												onChange={(e) => handleChange(e, 'designation')}
												error={isFormSubmit && formData.designation === ''}
												helperText={isFormSubmit && formData.designation === '' ? 'Please enter designation' : ''}
											/>
											<FormControl className="users-fields-col2 role-name">
												<InputLabel id="demo-simple-select-label">Role</InputLabel>
												<Select
													labelId="demo-simple-select-label"
													id="demo-simple-select"
													value={formData.roleId}
													onChange={(e) => handleChange(e, 'roleId')}
													MenuProps={{
														anchorOrigin: {
															vertical: "bottom",
															horizontal: "left"
														},
														transformOrigin: {
															vertical: "top",
															horizontal: "left"
														},
														getContentAnchorEl: null
													}}
												>
													{
														organizationList.map((org) => (
															<MenuItem value={org.organisationId}>{org.organisationName}</MenuItem>
														))
													}
												</Select>
											</FormControl>
										</div>
										
										<div className='users-fields'>
											<FormControl className="users-fields-col2 role-name">
												<InputLabel id="demo-simple-select-label">Organization</InputLabel>
												<Select
													labelId="demo-simple-select-label"
													id="demo-simple-select"
													value={formData.organizationId}
													onChange={(e) => handleChange(e, 'organizationId')}
													MenuProps={{
														anchorOrigin: {
															vertical: "bottom",
															horizontal: "left"
														},
														transformOrigin: {
															vertical: "top",
															horizontal: "left"
														},
														getContentAnchorEl: null
													}}
												>
													{
														organizationList.map((org) => (
															<MenuItem value={org.organisationId}>{org.organisationName}</MenuItem>
														))
													}
												</Select>
											</FormControl>
										</div>
										<div className='users-fields'>
											<FormControl className='feedback-employee-search' variant='outlined'>
												<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>Reporting To</InputLabel>
												<GlobalSearch module={'feedback'} onSelectedUser={onSelectedUser} {...props} />
												{!formData.selectedUser && formData.submit ? (
													<Typography variant='caption' color='error'>
														{'Please select employee'}
													</Typography>
												) : (
													''
												)}
											</FormControl>
										</div>

										<div className='okr-form-action'>
											<Button
												disabled={props.addUsersStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{'Save & Add Another'}
											</Button>
											<Button
												disabled={props.addUsersStatus === 'pending'}
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{'Save & Exit'}
											</Button>
										</div>
									</Fragment>
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>
			{modalOpen && (
				<AlertDialog
					module='myGoal'
					message={'You have unsaved items. Are you sure you want cancel it?'}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
