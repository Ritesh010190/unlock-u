/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { List, ListItem, Box, Checkbox, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import { getLocalStorageItem } from '../../../services/StorageService';
import { useTranslation } from 'react-i18next';
import RolesAndPermisson from './RolePermission';
import { RoleListing } from './RoleListing';
import { Table } from '@material-ui/core';
import { TableBody } from '@material-ui/core';
import { TableCell } from '@material-ui/core';
import { TableContainer } from '@material-ui/core';
import { TableHead } from '@material-ui/core';
import { TableRow } from '@material-ui/core';

export const RolesPermissionList: React.FC<any> = (props) => {
	const { tabSelected, openRolePermissionDrawer, handleMenuClick, permissions, getPermissions } = props;
	const { t } = useTranslation();
	const loginUser = JSON.parse(getLocalStorageItem('userDetail') || '');
	const [rolesList, setRolesList] = React.useState<any>({});
	const [allPermissions, setAllPermission] = useState<any>([]);

	useEffect(() => {
		if (tabSelected === 1) {
			fetchRolePermission();
		}
	}, [tabSelected]);

	useEffect(() => {
		allPermissions && setAllPermission(permissions);
	}, [permissions]);

	/**
	 * Fetch all permissions
	 */
	useEffect(() => {
		if (!permissions.length) {
			getPermissions();
		}
	}, []);

	const fetchRolePermission = async () => {
		const apiRes = await props.getRoles();
		if (apiRes && apiRes.data.status === 200) {
			setRolesList(apiRes.data.entityList);
		}
	};

	const [permissonList, setPermissionList] = useState<any>([
		{ id: 0, name: 'General' },
		{ id: 1, name: 'Organisaton' },
		{ id: 2, name: 'Role management' },
		{ id: 3, name: 'Communication setting' },
		{ id: 4, name: 'Account setting' },
		{ id: 5, name: 'Report &amp; dashboard' },
	]);

	const handlePermissionChange = (roles: any, list: any, permissionIndex: any, roleIndex: any) => {
		debugger;
		let allRoles = [...rolesList];
		let items = [...allPermissions];

		let moduleId = items[permissionIndex].moduleId; //permission module id
		items[permissionIndex].permissions.map((item: any) => (item.isActive = false));

		let updateRoles = allRoles.map((role) => {
			role.length &&
				role.permissions.map((item: any) => {
					if (item.moduleId === moduleId) {
						return {
							...item,
							isActive: false,
						};
					}
					return item;
				});
		});
		setRolesList(updateRoles);
		setAllPermission(items);
	};

	const checkModuleSelection = (permissions: any, rolesList: any) => {
		// console.log(permissions, rolesList);
		let isAllChecked = true;
		let rolesLists = rolesList.length ? rolesList.filter((item: any) => !item.isActive) : [];
		if (rolesLists.length) {
			isAllChecked = false;
		}
		return isAllChecked;
	};

	const findPermission = (roles: any, permissionid: any) => {
		if (roles.permissions.length) {
			let isTrue = roles.permissions.find((role: any) => role.permissionId === permissionid);
			return isTrue !== null ? true : false;
		}
		return false;
	};

	const changePermission = (role: any, permission: any, roleIndex: number, checkStatus: boolean) => {
		let allRoles = [...rolesList];
		allRoles[roleIndex].permissionChanged = !checkStatus;
		setRolesList(allRoles);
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
					{rolesList && rolesList.length > 0 && (
						<TableContainer>
							<Table>
								<TableHead>
									<TableRow>
										<TableCell align='center'></TableCell>
										{rolesList.map((row: any, index: any) => (
											<TableCell align='center' key={index}>
												{row.roleName}
											</TableCell>
										))}
									</TableRow>
								</TableHead>
								<TableBody>
									{allPermissions.map((permission: any, permissionIndex: any) => (
										<Fragment key={permissionIndex}>
											<TableRow key={permissionIndex}>
												<TableCell>{permission.moduleName}</TableCell>
												{rolesList.map((roles: any, roleIndex: any) => (
													<TableCell align='center' key={roleIndex}>
														<Checkbox
															key={permission.moduleId}
															checked={checkModuleSelection(roles, permission)}
															// indeterminate={checkModuleSelection(roles, list)}
															// onChange={(e) => handlePermissionChange(roles, permission, permissionIndex, roleIndex)}
														/>
													</TableCell>
												))}
											</TableRow>

											{permission.permissions.length &&
												permission.permissions.map((subPermission: any, subPermissionIndex: any) => (
													<TableRow key={subPermissionIndex}>
														<TableCell>{subPermission.permissionName}</TableCell>
														{rolesList.map((role: any, index: any) => (
															<TableCell align='center' key={index}>
																<Checkbox
																	disabled={role.isEditable}
																	checked={findPermission(role, subPermission.permissionId) || role.permissionChanged}
																	onChange={(e) =>
																		changePermission(
																			role,
																			subPermission,
																			index,
																			findPermission(role, subPermission.permissionId)
																		)
																	}
																/>
															</TableCell>
														))}
													</TableRow>
												))}
										</Fragment>
									))}
								</TableBody>
							</Table>
						</TableContainer>
					)}
				</Box>
			)}

			{/* {allPermissions.length && rolesList && rolesList.length > 0 && ( 
				<Box>
					{rolesList && rolesList.length > 0 && (
						<TableContainer>
							<Table>
								{allPermissions.map((permission: any, permissionIndex: any) => (
									<Fragment>
									<TableRow>
										{rolesList.map((row: any, index: any) => (
											<Fragment>

												{permissionIndex === 0 && index === 0 &&
													<TableCell align='center'></TableCell> 
												}
												
												{permissionIndex !== 0 && index === 0 &&
													<Fragment>
														<TableCell align='center'>
															{permissionIndex}, {index}
															{permission.moduleName}
														</TableCell>
													</Fragment>
												}
												{permissionIndex === 0 ?
													<Fragment>
														<TableCell align='center'>
															{row.roleName}
														</TableCell>
													</Fragment>
												: <TableCell align='center' key={index}>
														<Checkbox checked={row.isActive} 
															// onChange={(e) => handlePermissionChange(role, list, index)} 
														/>
													</TableCell>
												}
											</Fragment>
										))}
									</TableRow>	

									</Fragment>
								))}
							</Table>
						</TableContainer>
					)}
				</Box>
			)} */}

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
