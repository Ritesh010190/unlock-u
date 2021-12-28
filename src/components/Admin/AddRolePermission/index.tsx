/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { List, ListItem, Box, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import { getLocalStorageItem } from '../../../services/StorageService';
import { useTranslation } from 'react-i18next';
import RolesAndPermisson from './RolePermission';
import { RoleListing } from './RoleListing';

export const RolesPermissionList: React.FC<any> = (props) => {
	const { tabSelected, openRolePermissionDrawer, handleMenuClick } = props;
	const { t } = useTranslation();
	const loginUser = JSON.parse(getLocalStorageItem('userDetail') || '');
	const [rolesList, setRolesList] = React.useState<any>({});

	useEffect(() => {
		if (tabSelected === 1) {
			fetchRolePermission();
		}
	}, [tabSelected]);

	const fetchRolePermission = async () => {
		const apiRes = await props.getRoles();
		if (apiRes && apiRes.data.status === 200) {
			setRolesList(apiRes.data.entityList);
		}
	};

	return (
		<Fragment>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Typography variant='h2'>{t('manageRolePermission')}</Typography>
				</Box>
				<RoleListing {...props} />
			</Box>

			{rolesList && rolesList.length > 0 && (
				<Box>
					{/* <Box className='role-listing-head  role-box-head'>
						<List component='ul'>
							<ListItem className='user-col1  role-box'></ListItem>
							<ListItem className='user-col2 role-box'>{rolesList.roleName}</ListItem>
						</List>
					</Box> */}
					<Box className='role-listing-data'>
						<List className='role-permission-head disp-flex' component='ul'>
							<ListItem className='user-col1  role-box'>Name</ListItem>
							<ListItem className='user-col2 role-box'>Description</ListItem>
							<ListItem className='user-col1  role-box'>Assigned Employees</ListItem>
							<ListItem className='user-col2 role-box'>Active</ListItem>
						</List>
						{rolesList.map((item: any, index: any) => (
							<List key={index} className='role-permission-data disp-flex' component='ul'>
								<ListItem className='user-col1  role-box'>{item.roleName}</ListItem>
								<ListItem className='user-col2 role-box'>
									<Box dangerouslySetInnerHTML={{ __html: item.roleDescription }}></Box>
								</ListItem>
								<ListItem className='user-col1  role-box'>{item.totalAssignedEmployees}</ListItem>
								<ListItem className='user-col2 role-box'>{item.isActive === true ? 'Active' : 'Inactive'}</ListItem>
							</List>
						))}
					</Box>
				</Box>
			)}
			{openRolePermissionDrawer && (
				<RolesAndPermisson
					{...props}
					openRolePermissionDrawer={openRolePermissionDrawer}
					handleMenuClick={handleMenuClick}
					fetchRolePermission={fetchRolePermission}
				/>
			)}
		</Fragment>
	);
};
