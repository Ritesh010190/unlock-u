/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import {
	List,
	ListItem,
	Box,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import { getLocalStorageItem } from '../../../services/StorageService';
import { useTranslation } from 'react-i18next';
import RolesnPermisson from './RolePermission';

export const RolesPermissionList: React.FC<any> = (props) => {
	const { tabSelected, openRolePermissionDrawer, handleMenuClick } = props;
	const loginUser = JSON.parse(getLocalStorageItem('userDetail') || '');
	const [rolesList, setRolesList] = React.useState<any>({});


	useEffect(() => {
		if (tabSelected === 1) {
			fetchRolePermission();
		}
	}, [tabSelected]);

	const fetchRolePermission = async () => {
		const apiRes = await props.getRolesAndPermission(`&empId=${loginUser.employeeId}`);
		console.log(apiRes, apiRes.entity)
		if (apiRes && apiRes.data.status === 200) {
			setRolesList(apiRes.data.entity);
		}
	}


	return (
		<Fragment>
			{rolesList && rolesList.roleName && (
				<Box>
					<Box className='role-listing-head  role-box-head'>
						<List component='ul'>
							<ListItem className='user-col1  role-box'>
							</ListItem>
							<ListItem className='user-col2 role-box'>
								{rolesList.roleName}
							</ListItem>
						</List>
					</Box>
					<Box className='role-listing-data'>
							<List className='role-permission-head disp-flex' component='ul'>
								<ListItem className='user-col1  role-box'>
									Permission Id
								</ListItem>
								<ListItem className='user-col2 role-box'>
									Module Name
								</ListItem>
								<ListItem className='user-col1  role-box'>
									Permission Name
								</ListItem>
								<ListItem className='user-col2 role-box'>
									Active
								</ListItem>
							</List>
							{
								rolesList.employeePermissions.map((item: any, index: any) => (
									<List className='role-permission-data disp-flex' component='ul'>
										<ListItem className='user-col1  role-box'>
											{item.permissionId}
										</ListItem>
										<ListItem className='user-col2 role-box'>
											{item.moduleName}
										</ListItem>
										<ListItem className='user-col1  role-box'>
											{item.permissionName}
										</ListItem>
										<ListItem className='user-col2 role-box'>
											{item.isActive === true ? 'true' : 'false'}
										</ListItem>
									</List>
								))
							}
					</Box>
				</Box>
			)}
			<RolesnPermisson
				{...props}
				openRolePermissionDrawer={openRolePermissionDrawer}
				handleMenuClick={handleMenuClick}
			/>
		</Fragment>
	);
}
