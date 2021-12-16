import { Box, Collapse, Switch, TextField, Typography, Tabs, Tab } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRCKEditor } from '../../Common/OKRCKEditor';
import { Drawer, Button, Tooltip } from '@material-ui/core';
import { DrawerTransitionSetting } from '../../../config/utils';
import { OrgIcon, PermissionIcon, UserIcon } from '../CommonComponent/CommonSvgIcon';
import SfEditor from '../CommonComponent/SfEditor/SfEditor';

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
	const [description, setDescription] = React.useState<any>('');

	
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	return (
		<Box>
			<Tabs className='admin-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
				<Tab icon={<UserIcon />} label={t('roleDetail')} value={0} {...a11yProps(0)} />
				<Tab disabled icon={<PermissionIcon />} label={t('manageUser')} value={1} {...a11yProps(1)} />
			</Tabs>

			{tabSelected === 0 &&
				<Fragment>				
					<Box className=''>
						<Typography>Role Name</Typography>
						<TextField
							error={formError?.roleName}
							value={roleData.roleName}
							name='roleName'
							helperText={formError?.roleName}
							onChange={handleChangeValue}
							onBlur={trimValueOnBlur}
						/>

						<Typography> + DESCRIPTION </Typography>

						<Box className='descriptionBox'>
							<Collapse in={true}>
								<Box className='obj-desc'>
									{/*<OKRCKEditor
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
									/>*/}
										<SfEditor
											/*name='roleDescription'
											label={t('objectiveName')}
											value={description}
											onEditorContentChange={(value: any) => {
												console.log(' is called');
												setDescription(value);
												}}*/
										/>
									<Typography style={mystyle}>{formError?.roleDescription}</Typography>
								</Box>
							</Collapse>
						</Box>

						<Switch
							name='isActive'
							checked={roleData.isActive}
							onChange={handleChangeValue}
							inputProps={{ 'aria-label': 'controlled' }}
						/>

						<Box>
							<Typography>Assign Users</Typography>
							{assignedUser &&
								assignedUser.length > 0 &&
								assignedUser.map((item: any, index: number) => <Box key={index}>{item.label}</Box>)}
							<Button onClick={handleAssignModal}>Open another drawer</Button>
						</Box>
					</Box>
				</Fragment>
			}
		</Box>
	);
};

export default RolePermissionDrawerForm;
