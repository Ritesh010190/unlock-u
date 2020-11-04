/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect } from 'react';
import { useSnackbar } from 'notistack';
import Autocomplete from '@material-ui/lab/Autocomplete';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	TextField,
	InputLabel,
	Button,
	Link,
	Select,
	MenuItem,
	FormHelperText,
} from '@material-ui/core';
import _ from 'lodash';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { UploadIcon } from '../../../config/svg/Action';
import GlobalSearch from '../../Common/GlobalSearch';
import { isValidEmail } from '../../../config/utils';
import { useTranslation } from 'react-i18next';

export const AddUser = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const {
		addUsersStatus,
		addUsersError,
		handleDrawerClose,
		updateStatus,
		organizationList,
		roleList,
		openDrawer,
		designationList,
		open,
		currentItem,
	} = props;
	const { t } = useTranslation();

	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const staticData = {
		firstName: '',
		lastName: '',
		employeeCode: '',
		emailId: '',
		designation: '',
		roleId: 3,
		organizationId: currentItem && currentItem.organisationId ? currentItem.organisationId : 0,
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
		if (JSON.stringify(formData) !== JSON.stringify(staticData) && !checkForUpdate()) {
			setModalOpen(true);
		} else {
			handleDrawerClose('', 'cancel');
		}
	};
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleDrawerClose('', 'cancel');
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
		if (
			formData.firstName === '' ||
			formData.lastName === '' ||
			formData.emailId === '' ||
			!isValidEmail(formData.emailId) ||
			formData.organizationId === 0 ||
			formData.designation === ''
		) {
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
			props
				.addUsers(data)
				.then((response) => {
					if (response.data && response.data.status === 200) {
						setLoader(false);

						if (type === 2) {
							handleDrawerClose('', 'success');
						} else if (type === 1) {
							//this for to show success message imediately
							handleDrawerClose('', 'success', 1);
						}
						if (props.isOrganization) {
							props.fetchOrganization();
						}
						resetData();
					} else {
						const responseAPI = addUsersError;
						const keys = Object.keys(responseAPI);
						let messages = keys.map((item) => responseAPI[item]);
						if (messages === '') {
							messages = 'Some error occured while adding user';
						}
						enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
					}
				})
				.catch(() => {
					const responseAPI = addUsersError;
					const keys = Object.keys(responseAPI);
					let messages = keys.map((item) => responseAPI[item]);
					if (messages === '') {
						messages = 'Some error occured while adding user';
					}
					enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
				});
		}
	};

	const resetData = () => {
		setIsFormSubmit(false);
		setFormData(staticData);
	};

	useEffect(() => {
		if (addUsersStatus === 'success') {
		} else if (addUsersStatus === 'error') {
			setLoader(false);
			//==== show server message ====//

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

		if (name === 'designation') {
			props.fetchDesignation(e);
		}
	};

	const checkForUpdate = () => {
		const { firstName, lastName, employeeCode, emailId, designation, roleId, organizationId, reportingTo } = staticData;
		if (
			firstName !== formData.firstName ||
			lastName !== formData.lastName ||
			employeeCode !== formData.employeeCode ||
			designation !== formData.designation ||
			roleId !== formData.roleId ||
			emailId !== formData.emailId ||
			organizationId !== formData.organizationId ||
			reportingTo !== formData.reportingTo
		) {
			return false;
		}

		return true;
	};

	return (
		<Fragment>
			<Drawer
				className='okr-drawer'
				anchor='right'
				open={open}
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>

				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{t('addUserLabel')}</Typography>
						{props.showBulkUpload && (
							<Link className='bulk-upload-btn' onClick={(e) => openDrawer(e, 'bulkUpload')}>
								<UploadIcon />
								{t('bulkUserUploadLabel')}
							</Link>
						)}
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
													isFormSubmit && formData.emailId !== '' && !isValidEmail(formData.emailId)
														? 'Email Id is not valid'
														: isFormSubmit && formData.emailId === ''
														? 'Please enter Email Id'
														: ''
												}
											/>
										</div>

										<div className='users-fields'>
											<Autocomplete
												freeSolo
												className='users-fields-col2 designation'
												disableClearable
												options={designationList && designationList.map((option) => option)}
												onChange={(e, newValue) => {
													setFormData({ ...formData, designation: newValue });
												}}
												renderInput={(params) => (
													<TextField
														{...params}
														required
														label='Designation'
														onChange={(e) => handleChange(e, 'designation')}
														value={formData.designation}
														error={isFormSubmit && formData.designation === ''}
														helperText={isFormSubmit && formData.designation === '' ? 'Please enter designation' : ''}
													/>
												)}
											/>

											<FormControl className='users-fields-col2 role-name'>
												<InputLabel id='role-select-label' required>
													Role
												</InputLabel>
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
													{roleList &&
														roleList.map((role) => (
															<MenuItem key={`role${role.roleId}`} value={role.roleId}>
																{role.roleName}
															</MenuItem>
														))}
												</Select>
											</FormControl>
										</div>

										<div className='users-fields'>
											<FormControl className='org-select' style={{ width: '100%' }}>
												<InputLabel id='org-select-label' required>
													Organization
												</InputLabel>
												<Select
													required
													labelId='org-select-label'
													id='org-select'
													value={formData.organizationId}
													onChange={(e) => handleChange(e, 'organizationId')}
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
													{organizationList &&
														organizationList.length > 0 &&
														organizationList.map((org) => (
															<MenuItem value={org.organisationId}>{org.organisationName}</MenuItem>
														))}
												</Select>
												{isFormSubmit && formData.organizationId === 0 && (
													<FormHelperText>Please select organization</FormHelperText>
												)}
											</FormControl>
										</div>
										<div className='users-fields'>
											<FormControl className='feedback-employee-search' variant='outlined'>
												<InputLabel shrink htmlFor='ask-feedback-from'>
													Reporting To
												</InputLabel>
												<GlobalSearch
													onSelectedUser={onSelectedUser}
													{...props}
													module='addUser'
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
												{t('saveAndAddBtn')}
											</Button>
											<Button
												disabled={props.addUsersStatus === 'pending'}
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{t('saveAndExitBtn')}
											</Button>
										</div>
										<div className='okr-form-notes'>
											<Typography>
												<strong>Note:</strong> Email notification will be sent to the user(s) once assigned!
											</Typography>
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
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
