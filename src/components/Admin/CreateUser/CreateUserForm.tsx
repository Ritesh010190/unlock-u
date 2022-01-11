import { Box, TextField, Typography, MenuItem, Select, FormLabel } from '@material-ui/core';
import { Autocomplete } from '@material-ui/lab';
import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../svg/CommonSvgIcon';
import {
	EmailIdIcon,
	EmployeeIDIcon,
	JobTitleIcon,
	NameIcon,
	ReportingToIcon,
	RolePermissionIcon,
} from '../svg/formElementIcons';
import _ from 'lodash';
import { getLocalStorageItem } from '../../../services/StorageService';
import { Enums } from '../../../config/enums';
import { MultiSelect } from '../CommonComponent/MultiSelect';
import { userDataFields, USER_ROLE_ID } from '../../../config/users';

export const CreateUserForm: React.FC<any> = (props) => {
	const {
		getDesignation,
		searchEmployee,
		getActiveRoles,
		rolesDataResult,
		fetchOrganizationsList,
		listOrgResult,
		userFormData,
		setUserFormData,
		isEditForm,
	} = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const regex = /(<([^>]+)>)/gi;
	const [designationList, setDesignationList] = useState<string[]>([]);
	const [reportingToOptions, setReportingToOptions] = useState<any>([]);
	const [reportingTo, setReportingTo] = useState<any>([]);
	const [teamsOptions, setTeamsOptions] = useState<any>([]);
	const [userTeam, setUserTeam] = useState<any>([]);
	const [emptyRecords, setEmptyRecords] = useState<any>({
		reportingTo: false,
		team: false,
	});
	const { t } = useTranslation();
	useEffect(() => {
		if (!rolesDataResult || rolesDataResult.length === 0) {
			getActiveRoles();
		}
	}, [rolesDataResult]);
	useEffect(() => {
		if (!listOrgResult || listOrgResult.length === 0) {
			fetchOrganizationsList();
		}
		if (listOrgResult) {
			if (listOrgResult.entityList && listOrgResult.entityList.length > 0) {
				setTeamsOptions(
					listOrgResult.entityList.map((orgData: any) => {
						return {
							...orgData,
							label: orgData.organisationName,
							value: orgData.organisationId,
						};
					})
				);
			} else {
				setEmptyRecords({ ...emptyRecords, team: true });
			}
		}
	}, [listOrgResult]);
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
			if (list && list.length > 0) {
				setReportingToOptions(
					list.map((userData: any) => {
						return {
							...userData,
							label: userData.firstName + ' ' + userData.lastName,
							value: userData.employeeId,
						};
					})
				);
			} else {
				setEmptyRecords({ ...emptyRecords, reportingTo: true });
				setReportingToOptions([]);
			}
		}
	};

	const setUserFieldData = (field: string, value: any) => {
		setUserFormData({ ...userFormData, [field]: value });
	};
	const getUserFieldData = (field: string) => {
		return userFormData[field];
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
								value={getUserFieldData(userDataFields.firstName)}
								name={t('firstNameLabel')}
								helperText={''}
								onChange={(e) => {
									setUserFieldData(userDataFields.firstName, e.target.value);
								}}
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
								value={getUserFieldData(userDataFields.lastName)}
								name={t('lastNameLabel')}
								helperText={''}
								onChange={(e) => {
									setUserFieldData(userDataFields.lastName, e.target.value);
								}}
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
								onChange={(e) => {
									setUserFieldData(userDataFields.emailId, e.target.value);
								}}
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
								onChange={(e) => {
									setUserFieldData(userDataFields.employeeCode, e.target.value);
								}}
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
										placeholder={t('searchAddJobTitleText')}
										//error={}
										InputLabelProps={{
											shrink: true,
										}}
									/>
								)}
							/>
							<Box className='field-col2'>
								<FormLabel>
									<ReportingToIcon />
									{t('reportingToLabel')}
								</FormLabel>
								<MultiSelect
									key={'reportingTo'}
									selectedOptions={reportingTo}
									optionsList={reportingToOptions}
									onSelectOption={(value: any) => {
										setReportingTo(value);
										setReportingToOptions([]);
										setEmptyRecords({ ...emptyRecords, reportingTo: false });
									}}
									customFilter={() => {}}
									placeHolder={t('searchReportingTo')}
									noOptionsMessage={t('NoRecord')}
									showNoOptions={emptyRecords.reportingTo === true}
									fetchAsyncData={true}
									isSingleSelection={true}
									performSearch={searchReportingTo}
									closeMenuOnSelect={true}
									labelTemplate={'avatarLabel'}
									avtarLabelTemplate={true}
									selectClassName={'select-search-dropdown'}
									selectClassNamePrefix={'react-select'}
								/>
							</Box>
						</Box>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<Box className='field-col2'>
								<FormLabel>
									<NameIcon />
									{t('teamLabel')}
								</FormLabel>
								<MultiSelect
									key={'teamId'}
									selectedOptions={userTeam}
									optionsList={teamsOptions}
									onSelectOption={(value: any) => {
										setUserTeam(value);
									}}
									customFilter={(option: any, searchText: any) => {
										if (option.label.toLowerCase().includes(searchText.toLowerCase())) {
											return true;
										}
									}}
									placeHolder={t('assignTeam')}
									noOptionsMessage={t('NoRecord')}
									showNoOptions={emptyRecords.team === true}
									fetchAsyncData={false}
									isSingleSelection={true}
									performSearch={() => {}}
									closeMenuOnSelect={true}
									labelTemplate={'onlyLabel'}
									avtarLabelTemplate={true}
									selectClassName={'select-search-dropdown'}
									selectClassNamePrefix={'react-select'}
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
								value={userFormData.roleId}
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
									setUserFieldData(userDataFields.roleId, e.target.value);
								}}
								IconComponent={() => <RightArrowIcon />}
								className='field-col1 assign-role-select-box'
							>
								{rolesDataResult.map((roleData: any) => {
									return (
										<MenuItem value={roleData.roleId}>
											<Typography variant='h4'>{roleData.roleName}</Typography>
											<Typography variant='body2'>{roleData.roleDescription.replace(regex, '')}</Typography>
										</MenuItem>
									);
								})}
							</Select>
							{/* <Box className='field-col2 mng-permission-link'>
								<OKRButton
									icon={<RolePermissionIcon />}
									text={t('managePermissionsLabel')}
									className='btn-link'
								></OKRButton>
								<Typography variant='subtitle1'>{t('managePermissionsHelpText')}</Typography>
							</Box> */}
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
