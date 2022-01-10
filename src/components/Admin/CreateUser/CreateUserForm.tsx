import { Box, TextField, Typography, MenuItem, Select, FormLabel } from '@material-ui/core';
import { Autocomplete } from '@material-ui/lab';
import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../svg/CommonSvgIcon';
import { EmailIdIcon, EmployeeIDIcon, JobTitleIcon, NameIcon, RolePermissionIcon } from '../svg/formElementIcons';
import _ from 'lodash';
import { getLocalStorageItem } from '../../../services/StorageService';
import { Enums } from '../../../config/enums';
import { MultiSelect } from '../CommonComponent/MultiSelect';

export const CreateUserForm: React.FC<any> = (props) => {
	const {
		getDesignation,
		searchEmployee,
		getActiveRoles,
		rolesDataResult,
		userDetails,
		isEditForm,
		defaultUserDetails,
	} = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const regex = /(<([^>]+)>)/gi;
	const [designationList, setDesignationList] = useState<string[]>([]);
	const [reportingToOptions, setReportingToOptions] = useState<any>([]);
	const [reportingTo, setReportingTo] = useState<any>([]);
	const [selectedRole, setSelectedRole] = useState<number>(Enums.USER_ROLE_ID);
	const [teamsOptions, setTeamsOptions] = useState<any>([]);
	const [userTeam, setUserTeam] = useState<any>([]);
	const { t } = useTranslation();
	useEffect(() => {
		getActiveRoles();
	}, []);
	useEffect(() => {
		if (!isEditForm && rolesDataResult.length > 0) {
		}
	}, [rolesDataResult]);
	/**
	 * Designation on change funtion to initiate throttle call
	 * @param e event
	 */
	const handleDesignationThrottled = (e: any) => {
		e.preventDefault();
		const { value } = e.target;
		delayedQuery(value);
	};
	/**
	 * delay user typing and call api when user stops typing
	 */
	const delayedQuery = useCallback(
		_.debounce((q) => onDesignationChange(q), 800),
		[]
	);

	/**
	 * call designation api to fetch listing
	 * @param value string
	 */
	const onDesignationChange = async (value: string) => {
		if (value) {
			let resp = await getDesignation(`designation=${value}`);
			if (resp.data.status === 200) {
				setDesignationList(resp.data.entityList);
			}
		}
	};

	const searchReportingTo = async (value: string) => {
		if (value.length >= 3) {
			const resp = await searchEmployee(value, 1, 6, 1);
			let list = resp.data.entityList;
			list = list && list.filter((item: any) => item.employeeId !== userDetail.employeeId);
			if (list) {
				setReportingToOptions(
					list.map((userData: any) => {
						return {
							...userData,
							label: userData.firstName + ' ' + userData.lastName,
							value: userData.employeeId
						}
						return {
							id: userData.employeeId,
							label: userData.firstName + ' ' + userData.lastName,
							otherData: userData,
						};
					})
				);
			} else {
				setReportingToOptions([]);
			}
		}
	};

	return (
		<Fragment>
			<form className='drawer-form-fields' noValidate autoComplete='off'>
				<>
					<Box className='drawer-form-fields-group'>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<TextField
								id='firstName'
								className='field-col2'
								required
								label={
									<Fragment>
										<NameIcon />
										{t('firstNameLabel')}
									</Fragment>
								}
								placeholder={t('firstNameLabel')}
								//error={''}
								value={''}
								name={t('firstNameLabel')}
								helperText={''}
								//onChange={''}
								//onBlur={''}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('firstNameLabel'), disableUnderline: true }}
							/>
							<TextField
								id='lastName'
								className='field-col2'
								required
								label={
									<Fragment>
										<NameIcon />
										{t('lastNameLabel')}
									</Fragment>
								}
								placeholder={t('lastNameLabel')}
								//error={''}
								value={''}
								name={t('lastNameLabel')}
								helperText={''}
								//onChange={''}
								//onBlur={''}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('lastNameLabel'), disableUnderline: true }}
							/>
						</Box>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<TextField
								id='emailAddress'
								className='field-col2'
								required
								label={
									<Fragment>
										<EmailIdIcon />
										{t('emailAddressLabel')}
									</Fragment>
								}
								placeholder={t('emailAddressPlaceholder')}
								//error={''}
								value={''}
								name={t('emailAddressLabel')}
								helperText={''}
								//onChange={''}
								//onBlur={''}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('emailAddressPlaceholder'), disableUnderline: true }}
							/>
							<TextField
								id='employeeID'
								className='field-col2'
								label={
									<Fragment>
										<EmployeeIDIcon />
										{t('employeeIDLabel')}
									</Fragment>
								}
								placeholder={t('userEmployeeIDPlaceholder')}
								//error={''}
								value={''}
								name={t('employeeIDLabel')}
								helperText={''}
								//onChange={''}
								//onBlur={''}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('userEmployeeIDPlaceholder'), disableUnderline: true }}
							/>
						</Box>
					</Box>
					<Box className='drawer-form-fields-group'>
						<Box className='field-head'>
							<Typography variant='h4'>{t('assignJobMgrTeamLabel')}</Typography>
						</Box>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<Autocomplete
								freeSolo
								className='field-col2'
								classes={{ popper: 'autocomplete-popper' }}
								disableClearable
								options={designationList}
								renderInput={(params: any) => (
									<TextField
										{...params}
										label={
											<Fragment>
												<JobTitleIcon />
												{t('designationLabel')}
											</Fragment>
										}
										onChange={(e) => handleDesignationThrottled(e)}
										placeholder={t('designationLabel')}
										//error={}
										InputLabelProps={{
											shrink: true,
										}}
									/>
								)}
							/>
							<Box>
								<FormLabel>
									{t('reportingToLabel')}
								</FormLabel>
								<MultiSelect
									key={'employeeSelect'}
									{...props}
									selectedOptions={reportingTo}
									optionsList={reportingToOptions}
									onSelectOption={setReportingTo}
									customFilter={() => {}}
									placeHolder={t('searchAndSelectFromList')}
									noOptionsMessage={t('NoRecord')}
									fetchAsyncData={true}
									isSingleSelection={true}
									performSearch={searchReportingTo}
									closeMenuOnSelect={true}
									onlyLabelTemplate={true}
								/>
							</Box>
						</Box>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<Box>
								<FormLabel>
									{t('teamLabel')}
								</FormLabel>
								<MultiSelect
									key={'employeeSelect'}
									{...props}
									selectedOptions={reportingTo}
									optionsList={reportingToOptions}
									onSelectOption={setReportingTo}
									customFilter={() => {}}
									placeHolder={t('searchAndSelectFromList')}
									noOptionsMessage={t('NoRecord')}
									fetchAsyncData={true}
									isSingleSelection={true}
									performSearch={searchReportingTo}
									closeMenuOnSelect={true}
									onlyLabelTemplate={true}
								/>
							</Box>
						</Box>
					</Box>
					<Box className='drawer-form-fields-group'>
						<Box className='field-head'>
							<Typography variant='h4'>{t('assignRoleLabel')}</Typography>
						</Box>
						<Box className='drawer-input-field drawer-field-col1-bigsize'>
							<Select
								value={selectedRole}
								displayEmpty
								MenuProps={{
									anchorOrigin: {
										vertical: 'top',
										horizontal: 'left',
									},
									transformOrigin: {
										vertical: 'top',
										horizontal: 'left',
									},
									PopoverClasses: { paper: 'assign-role-menu' },
									getContentAnchorEl: null,
								}}
								onChange={(e: any) => {
									setSelectedRole(e.target.value);
								}}
								IconComponent={() => <RightArrowIcon />}
								className='field-col1 assign-role-select-box'
							>
								{rolesDataResult.map((roleData: any) => (
									<MenuItem value={roleData.roleId}>
										<Typography variant='h4'>{roleData.roleName}</Typography>
										<Typography variant='body2'>{roleData.roleDescription.replace(regex, '')}</Typography>
									</MenuItem>
								))}
							</Select>
							<Box className='field-col2 mng-permission-link'>
								<OKRButton
									icon={<RolePermissionIcon />}
									text={t('managePermissionsLabel')}
									className='btn-link'
								></OKRButton>
								<Typography variant='subtitle1'>{t('managePermissionsHelpText')}</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='note-text'>
						<Typography variant='subtitle1'>
							<strong>{t('note')}</strong> {t('emailNotify')}
						</Typography>
					</Box>
				</>
			</form>
		</Fragment>
	);
};
