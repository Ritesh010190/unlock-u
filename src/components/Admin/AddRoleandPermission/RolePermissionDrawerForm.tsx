import { Box, Collapse, Switch, TextField, Typography, Tabs, Tab } from '@material-ui/core';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRCKEditor } from '../../Common/OKRCKEditor';
import { Button } from '@material-ui/core';
import '../styles/formElements.scss';
import { AddIconSvg, AddRoleIcon, UserIcon } from '../CommonComponent/CommonSvgIcon';
import { UserAvatarGroup } from '../CommonComponent/UserAvatarGroup';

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
		tabSelected,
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
			<Tabs className='admin-tabs drawer-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
				<Tab label={t('roleDetail')} value={0} {...a11yProps(0)} />
				<Tab disabled label={t('manageUser')} value={1} {...a11yProps(1)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{tabSelected === 0 && (
						<>
							<Box className='drawer-input-field'>
								<TextField
									className='field-col1'
									label={t('roleNameLabel')}
									placeholder={t('rolePlaceholder')}
									error={formError?.roleName}
									value={roleData.roleName}
									name='roleName'
									helperText={formError?.roleName}
									onChange={handleChangeValue}
									onBlur={trimValueOnBlur}
								/>
							</Box>
							<Box className='drawer-input-field'>
								<Button className='btn-link'>
									<AddIconSvg />
									{t('objectiveDescLabel')}
								</Button>
							</Box>
							<Typography> + DESCRIPTION </Typography>

							<Box className='descriptionBox'>
								<Collapse in={true}>
									<Box className='obj-desc'>
										<OKRCKEditor
											name='roleDescription'
											className={'text-editor'}
											toolbarClassName={'text-editor-toolbar'}
											editorClassName={'text-editor-textarea'}
											label={t('objectiveDescLabel')}
											placeholder={t('objectiveDescPlaceholder')}
											description={roleData.roleDescription}
											handleEditorChange={(value: string) => {
												handleDescription(value);
											}}
										/>
										<Typography style={mystyle}>{formError?.roleDescription}</Typography>
									</Box>
								</Collapse>
							</Box>

							<Switch
								name='status'
								checked={roleData.status}
								onChange={handleChangeValue}
								inputProps={{ 'aria-label': 'controlled' }}
							/>

							<Switch
								name='isActive'
								checked={roleData.isActive}
								onChange={handleChangeValue}
								inputProps={{ 'aria-label': 'controlled' }}
							/>

							<Box>
								<UserAvatarGroup
									{...props}
									assignedUserDetails={
										assignedUser && assignedUser.length > 0 && assignedUser.map((item: any, index: number) => item)
									}
									handleAddUserClick={handleAssignModal}
								/>

								{assignedUser &&
									assignedUser.length > 0 &&
									assignedUser.map((item: any, index: number) => <Box>{item.label}</Box>)}
								{/* <Button onClick={handleAssignModal}>Open another drawer</Button> */}
							</Box>
						</>
					)}
				</form>
			</Box>
		</>
	);
};

export default RolePermissionDrawerForm;
