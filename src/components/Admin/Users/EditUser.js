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

export const EditUser = (props) => {
	const { editUsersStatus, handleDrawerClose, updateStatus, organizationList, roleList, userDetail } = props;
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [checkSaveType, setCheckSaveType] = useState(1);
	const userData = {
		employeeId: userDetail.employeeId,
		firstName: userDetail.firstName,
		lastName: userDetail.lastName,
		employeeCode: userDetail.employeeCode,
		emailId: userDetail.emailId,
		designation: userDetail.designation,
		roleId: userDetail.roleId,
		organizationId: userDetail.organizationId,
		reportingTo: userDetail.reportingTo,
		selectedUser: []
	};

	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			setFormData({ ...formData, reportingTo: selected[0].employeeCode, selectedUser: selected });
		} else {
			setFormData({ ...formData, reportingTo: "" });
		}
	};

	const [formData, setFormData] = useState(userData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(userData)) {
			setModalOpen(true);
		} else {
			handleDrawerClose('', editUsersStatus);
		}
	};
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleDrawerClose('', editUsersStatus);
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

	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		return data;
	};
	const submitRequest = (e, type) => {
		console.log('formData', formData);
		e.preventDefault();
		setIsFormSubmit(true);
		let data = formData;
		data = deleteJsonKey(data);
		if (checkValidation()) {
			setLoader(true);
			setCheckSaveType(type);
			props.editUsers(data);
		}
	};

	const resetData = () => {
		setIsFormSubmit(false);
		setFormData(userData);
	};
	useEffect(() => {
		if (editUsersStatus === 'success' || editUsersStatus === 'error') {
			setLoader(false);
			if (checkSaveType === 2) {
				handleDrawerClose('', editUsersStatus);
			}
			if (editUsersStatus === 'success') {
				resetData();
			} else {
				updateStatus();
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [editUsersStatus]);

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
						<Typography variant='h4'>{'Edit Users'}</Typography>
					</div>
					{loader && <LinearLoader data={props.editUsersStatus === 'success'} />}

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
														roleList.map((role) => (
															<MenuItem value={role.roleId}>{role.roleName}</MenuItem>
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
												disabled={props.editUsersStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{'Save & Add Another'}
											</Button>
											<Button
												disabled={props.editUsersStatus === 'pending'}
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
