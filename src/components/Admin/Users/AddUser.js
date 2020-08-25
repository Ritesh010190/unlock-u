/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	TextField,
	InputLabel,
	Button, Link,
	Select,
	MenuItem,
} from '@material-ui/core';
import _ from 'lodash';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import GlobalSearch from '../../Common/GlobalSearch';
import { isValidEmail } from '../../../config/utils';
import { useSnackbar } from 'notistack';
import Autocomplete from "@material-ui/lab/Autocomplete";


export const AddUser = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const {
		addUsersStatus, addUsersError, handleDrawerClose, updateStatus, 
		organizationList, roleList, openDrawer,
	} = props;
	const designationList = [
		"sdsdsd",
		"Senior Analyst – Presales",
		"Senior Cloud Engineer",
		"Senior Consultant - Strategy  Business Developmen",
		"Senior Creative Designer",
		"Senior Data Scientist",
		"Senior DevOps Engineer",
		"Senior Engineer – Audio",
		"Senior Engineer – IT Tech Support",
		"Senior Executive - Accounts",
		"Senior Executive – Business Development",
		"Senior Executive – Digital Marketing",
		"Senior Executive – Front Desk",
		"Senior Executive – Marketing",
		"Senior Executive – Resourcing",
		"Senior Executive – Sales Operations",
		"Senior Executive – Talent Development",
		"Senior Graphic Designer",
		"Senior HTML Developer",
		"Senior iOS Developer",
		"Senior Lead QA",
		"Senior Learning Experience Architect",
		"Senior Learning Solution Architect",
		"Senior Manager - Accounts",
		"Senior Manager – Business Development",
		"Senior Manager – Human Resources",
		"Senior Manager - IT Systems and Networks",
		"Senior Manager - Marketing",
		"Senior Manager - Marketing Operations",
		"Senior Manager – Strategy  Client Partnerships",
		"Senior Manager- Operations",
		"Senior Media Developer",
		"Senior Media Programmer",
		"Senior Program Manager - Learning Talent and Training Delivery.",
		"Senior Project Manager",
		"Senior Project Manager-Learning",
		"Senior QA Engineer",
		"Senior Resource Manager",
		"Senior Software Engineer",
		"Senior System Support Engineer",
		"Senior Technical Lead",
		"Senior Technical Manager",
		"Senior UI Designer",
		"Senior UI Developer",
		"Senior UX/ UI Designer",
		"Senior Vice President",
		"Senior Vice President-Sales  Recruiting",
		"Senior Web Developer",
		"Senior\u00A0Media Programmer",
		"Senior\u00A0Training Coordinator",
		"Software Developer",
		"Software Engineer",
		"Solution Architect",
		"Sr. VP – Cloud Services",
		"Storyline Developer",
		"string",
		"System Administrator"
	  ];
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [checkSaveType, setCheckSaveType] = useState(1);
	const staticData = {
		firstName: '',
		lastName: '',
		employeeCode: '',
		emailId: '',
		designation: '',
		roleId: 3,
		organizationId: 0,
		reportingTo: 0,
		selectedUser: [],
	};

	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			setFormData({ ...formData, reportingTo: selected[0].employeeId, selectedUser: selected });
		} else {
			setFormData({ ...formData, reportingTo: 0 });
		}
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
		} else if (formData.emailId === '' || !isValidEmail(formData.emailId)) {
			return false;
		} else if (formData.organizationId === 0) {
			return false;
		}

		return true;
	};

	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		return data;
	};
	const submitRequest = (e, type) => {
		e.preventDefault();
		setIsFormSubmit(true);
		let data = formData;
		data = deleteJsonKey(data);
		if (checkValidation()) {
			setLoader(true);
			setCheckSaveType(type);
			props.addUsers(data);
		}
	};

	const resetData = () => {
		setIsFormSubmit(false);
		setFormData(staticData);
	};

	useEffect(() => {
		if (addUsersStatus === 'success') {
			setLoader(false);
			if (checkSaveType === 2) {
				handleDrawerClose('', addUsersStatus);
			} else if (checkSaveType === 1) {
				//this for to show success message imediately
				handleDrawerClose('', addUsersStatus, 1);
			}

			if (addUsersStatus === 'success') {
				resetData();
			} else {
				updateStatus();
			}
		} else if (addUsersStatus === 'error') {
			setLoader(false);
			//==== show server message ====//
			const responseAPI = addUsersError;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
			updateStatus();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addUsersStatus]);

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
						<Link onClick={(e) => openDrawer(e, 'bulkUpload')}>{'Bulk User Upload'}</Link>
					</div>
					{loader && <LinearLoader data={props.addUsersStatus === 'success'} />}

					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<Fragment>
										<div className='users-fields'>
											<TextField
												required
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
												required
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
												required
												className='users-fields-col2 employee-code'
												id='employee-code'
												label='Employee Id'
												placeholder='Type Employee Id...'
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
												required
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
												error={isFormSubmit && (formData.emailId === '' || !isValidEmail(formData.emailId))}
												helperText={
													isFormSubmit && !isValidEmail(formData.emailId)
														? 'Email Id is not valid'
														: isFormSubmit && formData.emailId === ''
														? 'Please enter Email Id'
														: ''
												}
											/>
										</div>

										<div className='users-fields'>
											{/* <TextField
												required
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
											/> */}
											<Autocomplete
												freeSolo
												disableClearable={true}
												options={designationList.map((options) => options)}
												renderInput={(params) => (
												<TextField
													{...params}
													label="Search input"
													margin="normal"
													variant="outlined"
												/>
												)}
											/>
											<FormControl className='users-fields-col2 role-name'>
												<InputLabel id='role-select-label'>Role</InputLabel>
												<Select
													labelId='role-select-label'
													id='role-select'
													value={formData.roleId}
													onChange={(e) => handleChange(e, 'roleId')}
													MenuProps={{
														anchorOrigin: {
															vertical: 'bottom',
															horizontal: 'left',
														},
														transformOrigin: {
															vertical: 'top',
															horizontal: 'left',
														},
														PopoverClasses: { paper: 'okr-drawer-dropdown' },
														getContentAnchorEl: null,
													}}
												>
													{roleList.map((role) => (
														<MenuItem key={`role${role.roleId}`} value={role.roleId}>{role.roleName}</MenuItem>
													))}
												</Select>
											</FormControl>
										</div>

										<div className='users-fields'>
											<FormControl className='org-select' style={{ width: '100%' }}>
												<InputLabel id='org-select-label'>Organization</InputLabel>
												<Select
													required
													labelId='org-select-label'
													id='org-select'
													value={formData.organizationId}
													onChange={(e) => handleChange(e, 'organizationId')}
													error={isFormSubmit && formData.organizationId === 0}
													helperText={isFormSubmit && formData.organizationId === 0 ? 'Please enter organization' : ''}
													MenuProps={{
														anchorOrigin: {
															vertical: 'bottom',
															horizontal: 'left',
														},
														transformOrigin: {
															vertical: 'top',
															horizontal: 'left',
														},
														PopoverClasses: { paper: 'okr-drawer-dropdown' },
														getContentAnchorEl: null,
													}}
												>
													{organizationList.map((org) => (
														<MenuItem value={org.organisationId}>{org.organisationName}</MenuItem>
													))}
												</Select>
											</FormControl>
										</div>
										<div className='users-fields'>
											<FormControl className='feedback-employee-search' variant='outlined'>
												<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
													Reporting To
												</InputLabel>
												<GlobalSearch
													onSelectedUser={onSelectedUser}
													{...props}
													module='feedback'
													defaultValue={formData.reportingTo}
												/>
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
										<div className="okr-form-notes">
											<Typography><strong>Note:</strong> Email notification will be sent to the user(s) once assigned!</Typography>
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
