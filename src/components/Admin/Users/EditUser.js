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
	FormHelperText,
} from '@material-ui/core';
import _ from 'lodash';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import GlobalSearch from '../../Common/GlobalSearch';
import { isValidEmail } from '../../../config/utils';
import { useSnackbar } from 'notistack';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { useTranslation } from 'react-i18next';

export const EditUser = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const {
		editUsersStatus,
		editUsersError,
		handleDrawerClose,
		updateStatus,
		organizationList,
		roleList,
		userDetail,
		designationList,
		open,
	} = props;
	const { t } = useTranslation();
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
		organizationId: userDetail.organisationId,
		reportingTo: userDetail.reportingTo,
		selectedUser: [],
	};

	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			setFormData({ ...formData, reportingTo: selected[0].employeeId, selectedUser: selected });
		} else {
			setFormData({ ...formData, reportingTo: 0, selectedUser: [] });
		}
	};

	const [formData, setFormData] = useState(userData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(userData) && !checkForUpdate()) {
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
			formData.designation === ''
		) {
			return false;
		} else if (formData.reportingTo === userDetail.employeeId) {
			return false;
		} else if (
			formData.selectedUser &&
			formData.selectedUser.length &&
			formData.selectedUser[0].reportingTo === userDetail.employeeId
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
		if (checkValidation()) {
			let data = formData;
			data = deleteJsonKey(data);
			setLoader(true);
			setCheckSaveType(type);
			props.editUsers(data);
		}
	};

	const resetData = () => {
		setIsFormSubmit(false);
		setFormData({
			employeeId: 0,
			firstName: '',
			lastName: '',
			employeeCode: '',
			emailId: '',
			designation: '',
			roleId: 0,
			organizationId: 0,
			reportingTo: 0,
		});
	};

	useEffect(() => {
		if (editUsersStatus === 'success') {
			setLoader(false);
			if (checkSaveType === 2) {
				handleDrawerClose('', editUsersStatus);
			} else if (checkSaveType === 1) {
				//this for to show success message imediately
				handleDrawerClose('', editUsersStatus, 1);
			}

			if (editUsersStatus === 'success') {
				resetData();
			} else {
				updateStatus();
			}
		} else if (editUsersStatus === 'error') {
			setLoader(false);
			//==== show server message ====//
			const responseAPI = editUsersError;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
			updateStatus();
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

		if (name === 'designation') {
			props.fetchDesignation(e);
		}
	};

	const checkForUpdate = () => {
		const { firstName, lastName, employeeCode, emailId, designation, roleId, organizationId, reportingTo } = userData;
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
						<Typography variant='h3'>{t('UsersEditUsers')}</Typography>
					</div>
					{loader && <LinearLoader data={props.editUsersStatus === 'success'} />}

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
												label={t('firstNameLabel')}
												placeholder={t('firstNamePlaceholder')}
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.firstName}
												onChange={(e) => handleChange(e, 'firstName')}
												error={isFormSubmit && formData.firstName === ''}
												helperText={isFormSubmit && formData.firstName === '' ? t('firstNameRequired') : ''}
											/>
											<TextField
												required
												className='users-fields-col2 last-name'
												id='last-name'
												label={t('lastNameLabel')}
												placeholder={t('lastNamePlaceholder')}
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.lastName}
												onChange={(e) => handleChange(e, 'lastName')}
												error={isFormSubmit && formData.lastName === ''}
												helperText={isFormSubmit && formData.lastName === '' ? t('lastNameRequired') : ''}
											/>
										</div>

										<div className='users-fields'>
											<TextField
												className='users-fields-col2 employee-code'
												id='employee-code'
												label={t('employeeIDLabel')}
												placeholder={t('employeeIDPlaceholder')}
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.employeeCode}
												onChange={(e) => handleChange(e, 'employeeCode')}
											/>
											<TextField
												required
												className='users-fields-col2 email-id'
												id='email-id'
												label={t('emailLabel')}
												placeholder={t('emailPlaceholder')}
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												inputProps={{ readOnly: true }}
												value={formData.emailId}
												onChange={(e) => handleChange(e, 'emailId')}
												error={isFormSubmit && formData.emailId === ''}
												helperText={
													isFormSubmit && formData.emailId !== '' && !isValidEmail(formData.emailId)
														? t('emailInvalid')
														: isFormSubmit && formData.emailId === ''
														? t('emailRequired')
														: ''
												}
											/>
										</div>

										<div className='users-fields'>
											<Autocomplete
												value={formData.designation}
												className='users-fields-col2 designation'
												freeSolo
												disableClearable
												onChange={(event, newValue) => {
													setFormData({ ...formData, designation: newValue });
												}}
												options={designationList.map((option) => option)}
												renderInput={(params) => (
													<TextField
														required
														{...params}
														label={t('designationLabel')}
														margin='normal'
														onChange={(e) => handleChange(e, 'designation')}
														value={formData.designation}
														error={isFormSubmit && formData.designation === ''}
														helperText={isFormSubmit && formData.designation === '' ? t('designationRequired') : ''}
													/>
												)}
											/>
											<FormControl className='users-fields-col2 role-name'>
												<InputLabel required>{t('roleLabel')}</InputLabel>
												<Select
													required
													value={formData.roleId}
													onChange={(e) => handleChange(e, 'roleId')}
													inputProps={{
														name: 'role',
														id: 'role-name',
													}}
												>
													{roleList &&
														roleList.length > 0 &&
														roleList.map((role) => <MenuItem value={role.roleId}>{role.roleName}</MenuItem>)}
												</Select>
											</FormControl>
										</div>

										<div className='users-fields'>
											<FormControl className='users-fields-col2 role-name'>
												<InputLabel>{t('organizationLabel')}</InputLabel>
												<Select
													required
													value={formData.organizationId}
													onChange={(e) => handleChange(e, 'organizationId')}
													error={isFormSubmit && formData.organizationId === ''}
													helperText={isFormSubmit && formData.organizationId === 0 ? t('UsersEditUsersSelectOrg') : ''}
													inputProps={{
														name: 'organization',
														id: 'organization-name',
													}}
												>
													{organizationList &&
														organizationList.length > 0 &&
														organizationList.map((org) => (
															<MenuItem value={org.organisationId}>{org.organisationName}</MenuItem>
														))}
												</Select>
												{isFormSubmit && formData.organizationId === 0 && (
													<FormHelperText>{t('organizationRequired')}</FormHelperText>
												)}
											</FormControl>
										</div>
										<div className='users-fields'>
											<FormControl className='feedback-employee-search rbt-input-single-icon' variant='outlined'>
												<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
													{t('reportingToLabel')}
												</InputLabel>
												<GlobalSearch
													onSelectedUser={onSelectedUser}
													{...props}
													module='addUser'
													defaultValue={formData.reportingTo}
												/>
												{formData.reportingTo === userDetail.employeeId && (
													<FormHelperText>{t('assignYourselfInvalid')}</FormHelperText>
												)}

												{formData.selectedUser &&
													formData.selectedUser.length > 0 &&
													formData.selectedUser[0].reportingTo === userDetail.employeeId && (
														<FormHelperText>
															{t('reportingToInvalid', { username: userDetail.firstName })}
														</FormHelperText>
													)}
											</FormControl>
										</div>

										<div className='okr-form-action'>
											<Button className='cancel-btn btn2' color='primary' onClick={handleDrawerConfirmation}>
												{t('cancelBtn')}
											</Button>
											<Button
												disabled={props.editUsersStatus === 'pending' || checkForUpdate()}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{t('saveAndExitBtn')}
											</Button>
										</div>
										<div className='okr-form-notes'>
											<Typography>
												<strong>{t('RoleEditNote')}:</strong> {t('emailNotify')}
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
