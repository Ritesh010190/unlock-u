/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import { Typography } from '@material-ui/core';
import MyRoleHead from './MyRoleHead';
import RoleList from './RoleList';
import RoleImage from '../../../images/my-role-bg.svg';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../../Common/AnimatedIcon';

export default function Organization(props) {
	const [roleDetail, setRoleDetail] = useState({});
	const { enqueueSnackbar } = useSnackbar();
	const [filteredList, setFilteredList] = useState([]);
	const { t } = useTranslation();

	useEffect(() => {
		fetchRoles();
		props.getMasterData('');
	}, [props.history.location]);

	const fetchRoles = () => {
		props.getRolesList('');
	};

	const [drawer, setDrawer] = useState({
		createRole: false,
		assignRole: false,
		editRole: false,
	});

	const handleDrawerClose = (e, status, type = 0) => {
		if (status === 'success') {
			props.updateStatus();
			if (drawer.editRole) {
				enqueueSnackbar(t('roleUpdatedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.createRole) {
				enqueueSnackbar(t('roleCreatedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.assignRole) {
				enqueueSnackbar(t('roleAssignedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			}
			fetchRoles();
		}

		if (type !== 1) {
			setDrawer({
				createRole: false,
				assignRole: false,
				editRole: false,
			});
		}
	};

	const updateRoleStatus = async (roleDetail) => {
		let newStatus = !roleDetail.status;
		const response = await props.changeRoleStatus(`roleId=${roleDetail.roleId}&isActive=${newStatus}`);
		if (response.data.status === 200) {
			fetchRoles();
			setTimeout(() => {
				enqueueSnackbar(t('statusUpdatedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			}, 500);
		}
	};

	const updateRolePermission = async (roleDetail, checked) => {
		const response = await props.changeRolePermission(
			`roleId=${roleDetail.roleId}&permissionId=${roleDetail.permissionId}&isChecked=${checked}`
		);
		if (response.data.status === 200) {
			fetchRoles();
			setTimeout(() => {
				enqueueSnackbar(t('permissionUpdatedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			}, 500);
		}
	};

	const openDrawer = (e, type, roleDetail) => {
		if (type === 'createRole') {
			setTimeout(() => {
				setDrawer({
					createRole: true,
					assignRole: false,
					editRole: false,
				});
			}, 500);
		} else if (type === 'assignRole') {
			setRoleDetail(roleDetail);
			setTimeout(() => {
				setDrawer({
					createRole: false,
					assignRole: true,
					editRole: false,
				});
			}, 500);
		} else if (type === 'editRole') {
			setRoleDetail(roleDetail);
			setTimeout(() => {
				setDrawer({
					createRole: false,
					assignRole: false,
					editRole: true,
				});
			}, 500);
		}
	};

	/* ======== Search Role ========= */
	const handleSearch = (value) => {
		let updatedList = props.listRolesResult.filter((role) => {
			return role.roleName.toLowerCase().includes(value.toLowerCase());
		});
		setFilteredList(updatedList);
	};
	useEffect(() => {
		if (props.listRolesSuccess === 'success') {
			setFilteredList(props.listRolesResult);
		}
	}, [props.listRolesSuccess]);
	/* ======== Search Role End ========= */

	/*========= Sorting ============*/
	const [sortOrder, setSortOrder] = useState('asc');
	const sortRoleList = (e, column) => {
		let list = _.orderBy(filteredList, column, sortOrder);
		setFilteredList(list);
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
	};
	/*========= Sorting End ============*/

	return (
		<Fragment>
			<MyRoleHead
				fetchRoles={fetchRoles}
				handleSearch={handleSearch}
				openDrawer={openDrawer}
				handleDrawerClose={handleDrawerClose}
				drawer={drawer}
				roleDetail={roleDetail}
				roleList={props.listRolesResult}
				{...props}
			/>

			{props.listMasterDataResult.roleMasterDetails &&
			props.listMasterDataResult.roleMasterDetails.length > 0 &&
			filteredList &&
			filteredList.length > 0 ? (
				<RoleList
					rolePermissionData={filteredList}
					listMasterData={props.listMasterDataResult}
					openDrawer={openDrawer}
					handleDrawerClose={handleDrawerClose}
					drawer={drawer}
					updateRoleStatus={updateRoleStatus}
					updateRolePermission={updateRolePermission}
					sortRoleList={sortRoleList}
					sortOrder={sortOrder}
					{...props}
				/>
			) : props.listMasterDataSuccess && props.listRolesSuccess === 'success' ? (
				<div className='welcome-content'>
					<div align='center'>
						<AnimatedIcon className='' width='334' type='image/svg+xml' alt='RoleImage' imagePath={RoleImage} />
						<Typography variant='h2'>{t('noRoleLabel')}</Typography>
					</div>
				</div>
			) : (
				<Typography></Typography>
			)}
		</Fragment>
	);
}
