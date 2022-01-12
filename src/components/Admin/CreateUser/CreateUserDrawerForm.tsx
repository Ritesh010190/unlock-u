import { Box, Tabs, Tab, TextField, Typography, MenuItem, Select } from '@material-ui/core';
import { Autocomplete } from '@material-ui/lab';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../svg/CommonSvgIcon';
import { EmailIdIcon, EmployeeIDIcon, JobTitleIcon, NameIcon, RolePermissionIcon } from '../svg/formElementIcons';
import { CreateBulkUserForm } from './CreateBulkUserForm';
import { CreateUserForm } from './CreateUserForm';

export const CreateUserDrawerForm: React.FC<any> = (props) => {
	const {
		selectedAddNewUserTab,
		handleTabChange,
		userFormData,
		setUserFormData,
		formError,
		setFormError,
		setFormEdited,
	} = props;
	const { t } = useTranslation();
	const handleChange = (e: any) => {
		e.preventDefault();
		const { target } = e;
	};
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
				{selectedAddNewUserTab === 0 && (
					<CreateUserForm
						{...props}
						userFormData={userFormData}
						setUserFormData={setUserFormData}
						formError={formError}
						setFormError={setFormError}
						setFormEdited={setFormEdited}
					/>
				)}
				{selectedAddNewUserTab === 1 && <CreateBulkUserForm />}
			</Box>
		</Fragment>
	);
};
