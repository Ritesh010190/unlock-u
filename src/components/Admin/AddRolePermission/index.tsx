/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { List, ListItem, Box, Checkbox, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import { getLocalStorageItem } from '../../../services/StorageService';
import { useTranslation } from 'react-i18next';
import RolesAndPermisson from './RolePermission';
import { Table } from '@material-ui/core';
import { TableBody } from '@material-ui/core';
import { TableCell } from '@material-ui/core';
import { TableContainer } from '@material-ui/core';
import { TableHead } from '@material-ui/core';
import { TableRow } from '@material-ui/core';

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
		{ id: 5, name: 'Report &amp; dashboard' }
	]);

	const handlePermissionChange = () => {

	}

	return (
		<Fragment>
			{rolesList && rolesList.length > 0 && (
				<Box>
					{rolesList && rolesList.length > 0 && (
						<TableContainer>
							<Table>
								<TableHead>
									<TableRow>
										<TableCell align='center'></TableCell>
										{rolesList.map((row: any, index: any) => (
											<TableCell align='center' key={index}>{row.roleName}</TableCell>
										))}
									</TableRow>
								</TableHead>
								<TableBody>
									{permissonList.map((list:any, index:any) => (
										<TableRow key={index}>
											<TableCell>{list.name}</TableCell>
											{rolesList.map((permissions: any, index: any) => (
												<TableCell align='center' key={index}>
													<Checkbox onClick={handlePermissionChange} />
												</TableCell>
											))}
										</TableRow>
									))}
								</TableBody>
							</Table>
						</TableContainer>
					)}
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
