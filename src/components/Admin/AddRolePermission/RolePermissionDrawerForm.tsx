import { Box, Collapse, Switch, TextField, Typography, Tabs, Tab, Grid } from '@material-ui/core';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRCKEditor } from '../../Common/OKRCKEditor';
import { Button } from '@material-ui/core';
import '../styles/formElements.scss';
import { AddIconSvg, AddRoleIcon } from '../svg/CommonSvgIcon';
import { UserAvatarGroup } from '../CommonComponent/UserAvatarGroup';
import SfEditor from '../CommonComponent/SfEditor/SfEditor';
import { AddStatusIcon, RoleIcon } from '../svg/formElementIcons';

interface RolePermissionFormProps {}

const mystyle = {
	color: 'red',
};

const RolePermissionDrawerForm: React.FC<any> = (props: any) => {
	const {
		handleChangeValue,
		handleDescription,
		roleData,
		formError,
		handleAssignModal,
		trimValueOnBlur,
		assignedUser,
		selectedRoleTab,
		handleTabChange,
	} = props;
	const { t } = useTranslation();
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	return (
		<>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedRoleTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('roleDetail')} value={0} {...a11yProps(0)} />
				<Tab disabled label={t('manageUser')} value={1} {...a11yProps(1)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{selectedRoleTab === 0 && (
						<>
							<Box className='drawer-input-field'>
								<TextField
									className='field-col1'
									label={
										<>
											<RoleIcon />
											{t('roleNameLabel')}
										</>
									}
									placeholder={t('rolePlaceholder')}
									error={formError?.roleName}
									value={roleData.roleName}
									name='roleName'
									helperText={formError?.roleName}
									onChange={handleChangeValue}
									onBlur={trimValueOnBlur}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{ 'aria-label': 'Type Role Name', disableUnderline: true }}
								/>
							</Box>

							<Box className='drawer-input-field'>
								<Button className='btn-small-text desc-btn-link'>
									<AddIconSvg />
									{t('objectiveDescLabel')}
								</Button>
								<Collapse in={true}>
									<Box className='obj-desc'>
										<SfEditor
											placeholder={t('objectiveDescPlaceholder')}
											value={roleData.roleDescription}
											handleEditorChange={(value: string) => {
												handleDescription(value);
											}}
										/>
										{/*<OKRCKEditor
											name='roleDescription'
											className={'text-editor'}
											toolbarClassName={'text-editor-toolbar'}
											editorClassName={'text-editor-textarea'}
											placeholder={t('objectiveDescPlaceholder')}
											description={roleData.roleDescription}
											handleEditorChange={(value: string) => {
												handleDescription(value);
											}}
										/>*/}
										<Typography style={mystyle}>{formError?.roleDescription}</Typography>
									</Box>
								</Collapse>
							</Box>
							<Box className='drawer-input-field'>
								<Grid className='status-field' component='label' container alignItems='center' spacing={1}>
									<Grid item>
										<AddStatusIcon />
										{t('statusLabel')}
									</Grid>
									<Grid item>
										<Switch
											name='isActive'
											checked={roleData.isActive}
											onChange={handleChangeValue}
											inputProps={{ 'aria-label': 'controlled' }}
										/>
									</Grid>
								</Grid>
							</Box>
							<Box className='drawer-input-field drawer-input-blug-bg'>
								<UserAvatarGroup
									{...props}
									assignedUserDetails={
										assignedUser && assignedUser.length > 0 && assignedUser.map((item: any, index: number) => item)
									}
									handleAddUserClick={handleAssignModal}
								/>
							</Box>
							<Box className='note-text'>
								<Typography variant='subtitle1'>
									<strong>Note:</strong> {t('emailNotify')}
								</Typography>
							</Box>
						</>
					)}
				</form>
			</Box>
		</>
	);
};

export default RolePermissionDrawerForm;
