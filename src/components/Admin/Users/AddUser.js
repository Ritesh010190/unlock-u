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
	FormControlLabel,
	Radio,
	RadioGroup,
	InputAdornment,
} from '@material-ui/core';
import _ from 'lodash';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { UploadIcon } from '../../../config/svg/Action';
import GlobalSearch from '../../Common/GlobalSearch';
import { getAPIErrorResponseMessages, isValidEmail } from '../../../config/utils';
import { useTranslation } from 'react-i18next';
import { AdUserDomain } from '../../../config/constant';

export const AddUser = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const {
		addUsersStatus,
		handleDrawerClose,
		updateStatus,
		organizationList,
		roleList,
		openDrawer,
		designationList,
		open,
		currentItem,
		licenseDetails,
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
		addAdInviteUser: process.env.REACT_APP_ISADDUSER_HIDE == 'false' ? 1 : 2,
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
			!isValidEmail(formData.addAdInviteUser === 1 ? formData.emailId + AdUserDomain : formData.emailId) ||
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
			const addUsersPromise = data.addAdInviteUser === 1 ? props.addAdUsers(data) : props.addUsers(data);
			addUsersPromise
				.then((response) => {
					if (response.data && response.data.status === 200) {
						setLoader(false);

						if (type === 2) {
							handleDrawerClose('', 'success');
						} else if (type === 1) {
							//this for to show success message imediately
							// handleDrawerClose('', 'success', 1);
						}
						if (props.isOrganization) {
							props.fetchOrganization();
						}
						resetData();
					} else {
						setLoader(false);
						const responseAPI =
							Boolean(response) && response.data && response.data.messageList ? response.data.messageList : '';
						enqueueSnackbar(`${getAPIErrorResponseMessages(responseAPI, t('errorWhileAddingUser'))} `, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				})
				.catch((error) => {
					setLoader(false);
					const responseAPI = Boolean(error) && error.data && error.data.messageList ? error.data.messageList : '';
					enqueueSnackbar(`${getAPIErrorResponseMessages(responseAPI, t('errorWhileAddingUser'))} `, {
						variant: 'error',
						autoHideDuration: 5000,
					});
				});
		}
	};

	const resetData = () => {
		let formDataAddAdInviteUser = formData.addAdInviteUser; // saving selected value
		setIsFormSubmit(false);
		setFormData({ ...staticData, addAdInviteUser: formDataAddAdInviteUser });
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

	const handleRadioChange = (e, name) => {
		const { target } = e;
		setFormData({ ...formData, [name]: target.value, emailId: '' });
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
						<RadioGroup
							row
							aria-label='addAdInviteUser'
							name='addAdInviteUser'
							value={`${formData.addAdInviteUser}`}
							onChange={(e) => handleRadioChange(e, 'addAdInviteUser')}
						>
							{process.env.REACT_APP_ISADDUSER_HIDE == 'false' && (
								<FormControlLabel value={'1'} control={<Radio />} label={t('addUserLabel')} />
							)}
							<FormControlLabel value={'2'} control={<Radio />} label={t('inviteUserLabel')} />
						</RadioGroup>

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
							{props.addUserType === 'users' && licenseDetails.availableLicense < 5 && (
								<div className='okr-form-notes'>
									<Typography>
										<strong>{`${t('RoleEditNote')}:`}</strong>{' '}
										{t('availableLicenses', { availableLicenses: licenseDetails.availableLicense })}
									</Typography>
								</div>
							)}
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
												className='users-fields-col12 employee-code'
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
										</div>

										<div className='users-fields-col12 email-id'>
											<TextField
												required
												className='user-fields-col1 email-id'
												InputProps={
													`${formData.addAdInviteUser}` == '1'
														? { endAdornment: <InputAdornment position='end'>{AdUserDomain}</InputAdornment> }
														: {}
												}
												id='email-id'
												label={`${formData.addAdInviteUser}` == '1' ? t('userNameLabel') : t('emailLabel')}
												placeholder={
													`${formData.addAdInviteUser}` == '1' ? t('userNamePlaceholder') : t('emailPlaceholder')
												}
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.emailId}
												onChange={(e) => handleChange(e, 'emailId')}
												error={
													isFormSubmit &&
													(formData.emailId === '' ||
														!isValidEmail(
															`${formData.addAdInviteUser}` == '1' ? formData.emailId + AdUserDomain : formData.emailId
														))
												}
												helperText={
													isFormSubmit &&
													formData.emailId !== '' &&
													!isValidEmail(
														`${formData.addAdInviteUser}` == '1' ? formData.emailId + AdUserDomain : formData.emailId
													)
														? `${formData.addAdInviteUser}` == '1'
															? t('userNameInvalid')
															: t('emailInvalid')
														: isFormSubmit && formData.emailId === ''
														? `${formData.addAdInviteUser}` == '1'
															? t('userNameRequired')
															: t('emailRequired')
														: ''
												}
											/>
											{/* {`${formData.addAdInviteUser}` == '1' && <label>{AdUserDomain}</label>} */}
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
												value={formData.designation}
												renderInput={(params) => (
													<TextField
														{...params}
														required
														label={t('designationLabel')}
														onChange={(e) => handleChange(e, 'designation')}
														value={formData.designation}
														error={isFormSubmit && formData.designation === ''}
														helperText={isFormSubmit && formData.designation === '' ? t('designationRequired') : ''}
													/>
												)}
											/>

											<FormControl className='users-fields-col2 role-name'>
												<InputLabel id='role-select-label' required>
													{t('roleLabel')}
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
														PopoverClasses: { paper: 'okr-default-dropdown' },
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
													{t('organizationLabel')}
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
														PopoverClasses: { paper: 'okr-default-dropdown' },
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
													<FormHelperText>{t('organizationRequired')}</FormHelperText>
												)}
											</FormControl>
										</div>
										<div className='users-fields'>
											<FormControl className='feedback-employee-search rbt-input-single-icon' variant='outlined'>
												<InputLabel shrink htmlFor='ask-feedback-from'>
													{t('reportingToLabel')}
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
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{t('saveAndExitBtn')}
											</Button>
											<Button
												disabled={props.addUsersStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{t('saveAndAddBtn')}
											</Button>
										</div>
										<div className='okr-form-notes'>
											<Typography>
												<strong>{`${t('RoleEditNote')}:`}</strong> {t('emailNotify')}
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
