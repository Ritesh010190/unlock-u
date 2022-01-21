import React, { Fragment, useEffect, useState } from 'react';
import { Box, Tabs, Tab, Avatar, Typography } from '@material-ui/core';
import '../styles/manageUserPermissionDrawer.scss';
import { MultiSelect } from '../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../CommonComponent/NoSearchRecord';
import { useTranslation } from 'react-i18next';
import { USER_ROLE_ID } from '../../../config/users';

export const MaangeUserPermissionForm: React.FC<any> = (props) => {
	const { rolesDataResult, getActiveRoles } = props;
	const [selectedRole, setSelectedRole] = useState(0);
	const [rolesOptions, setRolesOptions] = useState<any>([]);
	const { t } = useTranslation();
	useEffect(() => {
		if (!rolesDataResult || rolesDataResult.length === 0) {
			getActiveRoles();
		} else {
			let defaultRole: any = [];
			let rolesOptionsList = rolesDataResult.map((rolesData: any) => {
				if (rolesData.roleId === USER_ROLE_ID) {
					defaultRole.push({
						...rolesData,
						label: rolesData.roleName,
						value: rolesData.roleId,
					});
				}
				return {
					...rolesData,
					label: rolesData.roleName,
					value: rolesData.roleId,
				};
			});
			setRolesOptions(rolesOptionsList);
		}
	}, [rolesDataResult]);
	return (
		<React.Fragment>
			<Tabs className='admin-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={t('PermissionsText')} value={0} />
			</Tabs>

			<Box className='drawer-tabs-panel'>
				<Box className='mng-perm-top'>
					<Box className='user-detail'>
						<Avatar className='user-avatar' key={`user-icon-`}>
							{'GM'}
						</Avatar>
						<Box className='user-info'>
							<Typography variant='h4'>Isaac Oluwatemilorun</Typography>
							<Typography variant='subtitle2'>Nursing Assistant</Typography>
						</Box>
					</Box>
					<Box className='user-role-detail'>
						<Box className='user-role-dropdown'>
							<MultiSelect
								key={'rolesIdDropdown'}
								selectedOptions={selectedRole}
								onSelectOption={(value: any) => {
									setSelectedRole(value);
								}}
								optionsList={rolesOptions}
								customFilter={(option: any, searchText: any) => {
									if (option.label.toLowerCase().includes(searchText.toLowerCase())) {
										return true;
									}
								}}
								placeHolder={t('assignRoleLabel')}
								noOptionsMessage={<NoSearchRecord />}
								fetchAsyncData={false}
								isSingleSelection={false}
								performSearch={() => {}}
								closeMenuOnSelect={true}
								labelTemplate={'onlyLabel'}
								isMulti={false}
								selectClassName={'user-role-dropdown user-role-dropdown-nobg'}
								selectClassNamePrefix={'user-role'}
								disableSearch={true}
							/>
						</Box>
						<Box className='role-description'>
							<Typography>
								The CEO role has the same permission level as the User role & can access and manage limited set of
								permission in admin.
							</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};
