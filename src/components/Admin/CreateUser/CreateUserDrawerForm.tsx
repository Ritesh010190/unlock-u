import { Box, Tabs, Tab, TextField, Typography, MenuItem, Select } from '@material-ui/core';
import { Autocomplete } from '@material-ui/lab';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../svg/CommonSvgIcon';
import { EmailIdIcon, EmployeeIDIcon, JobTitleIcon, NameIcon, RolePermissionIcon } from '../svg/formElementIcons';

export const CreateUserDrawerForm: React.FC<any> = (props) => {
	const { selectedAddNewUserTab, handleTabChange } = props;
	const { t } = useTranslation();
	const handleChange = (e: any) => {
		e.preventDefault();
		const { target } = e;
	};
	const designation = [
		{ title: 'The Shawshank Redemption', year: 1994 },
		{ title: 'The Godfather', year: 1972 },
	];
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('createUserLabel')} value={0} {...a11yProps(0)} />
				<Tab label={t('uploadMultipleUserLabel')} value={1} {...a11yProps(1)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{selectedAddNewUserTab === 0 && (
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
										options={designation.map((option) => option.title)}
										renderInput={(params: any) => (
											<TextField
												{...params}
												label={
													<Fragment>
														<JobTitleIcon />
														{t('designationLabel')}
													</Fragment>
												}
												onChange={(e) => handleChange(e)}
												placeholder={t('designationLabel')}
												//error={}
												InputLabelProps={{
													shrink: true,
												}}
											/>
										)}
									/>
								</Box>
							</Box>
							<Box className='drawer-form-fields-group'>
								<Box className='field-head'>
									<Typography variant='h4'>{t('assignRoleLabel')}</Typography>
								</Box>
								<Box className='drawer-input-field drawer-field-col1-bigsize'>
									<Select
										defaultValue={50}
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
										IconComponent={() => <RightArrowIcon />}
										className='field-col1 assign-role-select-box'
									>
										<MenuItem value={10}>
											<Typography variant='h4'>Admin</Typography>
											<Typography variant='body2'>
												Manage everything on all parts of account. Inviting/creating/managing roles, teams,
												integrations, etc.
											</Typography>
										</MenuItem>
										<MenuItem value={20}>
											<Typography variant='h4'>CEO</Typography>
											<Typography variant='body2'>
												Including user role and can access/manage limited set of permission in admin..
											</Typography>
										</MenuItem>
										<MenuItem value={30}>
											<Typography variant='h4'>Custom Role</Typography>
											<Typography variant='body2'>
												Including user role and can manage insight board. Also, invite the user only.
											</Typography>
										</MenuItem>
										<MenuItem value={40}>
											<Typography variant='h4'>Team Leader</Typography>
											<Typography variant='body2'>
												Including user role, but, in addition, it can manage the People module
											</Typography>
										</MenuItem>
										<MenuItem value={50}>
											<Typography variant='h4'>User</Typography>
											<Typography variant='body2'>
												View/manage objectives and insight boards & view the People module.
											</Typography>
										</MenuItem>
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
					)}

					{selectedAddNewUserTab === 1 && <>{t('uploadMultipleUserLabel')}</>}
				</form>
			</Box>
		</Fragment>
	);
};
