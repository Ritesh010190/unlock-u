import { Box, Tabs, Tab, Grid, Tooltip, TextField, Typography } from '@material-ui/core';
import { Autocomplete } from '@material-ui/lab';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { EmailIdIcon, EmployeeIDIcon, JobTitleIcon, NameIcon } from '../svg/formElementIcons';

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
									<Typography variant='h4'>{t('AssignJobMgrTeamLabel')}</Typography>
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
						</>
					)}

					{selectedAddNewUserTab === 1 && <>{t('uploadMultipleUserLabel')}</>}
				</form>
			</Box>
		</Fragment>
	);
};
