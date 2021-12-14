import { Box, Collapse, Switch, TextField, Typography } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRCKEditor } from '../../Common/OKRCKEditor';
import { Drawer, Button, Tooltip } from '@material-ui/core';
import { DrawerTransitionSetting } from '../../../config/utils';

interface RolePermissionFormProps {}

const mystyle = {
	color: 'red',
};

const RolePermissionDrawerForm: React.FC<any> = (props: any) => {
	const { handleChangeValue, handleDescription, roleData, formError, handleAssignModal, trimValueOnBlur, assignedUser } = props;
	const { t } = useTranslation();
	console.log(assignedUser);
	return (
		<Box>
			<h2>Roles Detail</h2>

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

				<Box>
					<Typography>Assign Users</Typography>
					{assignedUser &&
					assignedUser.length > 0 &&
					assignedUser.map((item:any, index:number) => (
						<Box>
							{item.label}
						</Box>	
					))}
					<Button onClick={handleAssignModal}>Open another drawer</Button>
				</Box>
			</Box>
		</Box>
	);
};

export default RolePermissionDrawerForm;
