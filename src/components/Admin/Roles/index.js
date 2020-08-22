/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, List, ListItem } from '@material-ui/core';
import '../../../styles/admin.scss';
import MyRoleHead from './MyRoleHead';
import { ReactComponent as RoleImage } from '../../../images/my-role-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import RoleList from './RoleList';
import _ from 'lodash';

export default function Organization(props) {

	const [roleDetail, setRoleDetail] = useState({});
	const { enqueueSnackbar } = useSnackbar();
	const [filteredList, setFilteredList]  = useState([]);

	useEffect(() => {
		fetchRoles();
	}, [props.history.location]);

	const fetchRoles = () => {
		props.getMasterData('');
		props.getRolesList('');
	};

	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		createRole: false,
		assignRole: false,
		editRole: false,
	});

	const closePopup = () => {
		setAnchorEl(null);
	};
	
	const handleDrawerClose = (e, status, type=0) => {
		if (status === 'success') {
			if (drawer.editRole) {
				enqueueSnackbar('Role Updated successfully', { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.createRole) {
				enqueueSnackbar('Role Created successfully', { variant: 'success', autoHideDuration: 3000 });
			}else if (drawer.assignRole) {
				enqueueSnackbar('Role assigned successfully', { variant: 'success', autoHideDuration: 3000 });
			}
			fetchRoles();
			props.updateStatus();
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
			enqueueSnackbar('Status Updated successfully', { variant: 'success', autoHideDuration: 3000 });
			fetchRoles();
		}
	}

	const updateRolePermission = async (roleDetail, checked) => {
		const response = await props.changeRolePermission(`roleId=${roleDetail.roleId}&permissionId=${roleDetail.permissionId}&isChecked=${checked}`);
		if (response.data.status === 200) {
			enqueueSnackbar('Permission Updated successfully', { variant: 'success', autoHideDuration: 3000 });
			fetchRoles();
		}
	}

	const openDrawer = (e, type, roleDetail) => {
		closePopup();
		if (type === 'createRole') {
			setDrawer({
				createRole: true,
				assignRole: false,
				editRole: false,
			});
		} else if (type === 'assignRole') {
			setRoleDetail(roleDetail);
			setDrawer({
				createRole: false,
				assignRole: true,
				editRole: false,
			});
		} else if (type === 'editRole') {
			setRoleDetail(roleDetail);
			setDrawer({
				createRole: false,
				assignRole: false,
				editRole: true,
			});
		}
	};

	/* ======== Search Role ========= */
	const handleSearch = (value) => {
		let updatedList = props.listRolesResult.filter((role) => {
			return role.roleName.toLowerCase().includes(value.toLowerCase());
		});
		setFilteredList(updatedList);
	};
	useEffect(() =>{
		if (props.listRolesSuccess) {
			setFilteredList(props.listRolesResult);
		}
	}, [props.listRolesSuccess])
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
			<MyRoleHead fetchRoles={fetchRoles} 
				handleSearch={handleSearch}
				openDrawer={openDrawer}
				handleDrawerClose={handleDrawerClose}
				drawer={drawer}
				roleDetail={roleDetail}
				roleList={props.listRolesResult}
				{...props} />

			{props.listMasterDataResult.roleMasterDetails && props.listMasterDataResult.roleMasterDetails.length > 0 
			&& filteredList && filteredList.length > 0 ? (
				<RoleList 
					rolePermissionData={filteredList} 
					listMasterData={props.listMasterDataResult} 
					openDrawer={openDrawer}
					handleDrawerClose={handleDrawerClose}
					drawer={drawer}
					updateRoleStatus={updateRoleStatus}
					updateRolePermission={updateRolePermission}
					sortRoleList={sortRoleList}
					{...props} />
            ) : props.listMasterDataSuccess && props.listRolesSuccess ? (
                <div className='welcome-content'>
                    <div align='center'>
                        <RoleImage />
                        <Typography variant='h2'>No Roles</Typography>
                    </div>
                </div>
            ) : (
                <Typography></Typography>
            )}
		</Fragment>
	);
}
