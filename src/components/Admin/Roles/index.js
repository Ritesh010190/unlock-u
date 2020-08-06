/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, List, ListItem } from '@material-ui/core';
import '../../../styles/admin.scss';
import MyRoleHead from './MyRoleHead';
import { ReactComponent as RoleImage } from '../../../images/my-role-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import RoleList from './RoleList';

export default function Organization(props) {

	const [roleId, setRoleId] = useState(0);
	const [roleDetail, setRoleDetail] = useState({});
	const { enqueueSnackbar } = useSnackbar();
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleCloseModal = async (e, type) => {
		setModalProps({ open: false, message: '' });
	};

	useEffect(() => {
		fetchRoles();
	}, [props.history.location]);

	useEffect(() => {
		if (props.listMasterDataSuccess) {
			console.log('listMasterDataResult', props.listMasterDataResult);
		}
	}, [props.listMasterDataSuccess]);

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

	// const open = Boolean(anchorEl);
	// const id = open ? 'transitions-popper' : undefined;

	const closePopup = () => {
		setAnchorEl(null);
	};
	
	
	const handleDrawerClose = (e, status) => {
		if (status === 'success') {
			fetchRoles();
			props.updateStatus();
		}
		setDrawer({
			createRole: false,
			assignRole: false,
			editRole: false,
		});
	};
	const openDrawer = (e, type, roleDetail) => {
		closePopup();
		if (type === 'createRole') {
			setDrawer({
				createRole: true,
				assignRole: false,
				editRole: false,
			});
		} else if (type === 'assignRole') {
			setRoleId(roleDetail.roleId);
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


	return (
		<Fragment>
			<MyRoleHead fetchRoles={fetchRoles} 
				openDrawer={openDrawer}
				handleDrawerClose={handleDrawerClose}
				drawer={drawer}
				roleId={roleId}
				roleDetail={roleDetail}
				{...props} />

			{props.listMasterDataResult.roleMasterDetails && props.listMasterDataResult.roleMasterDetails.length > 0 ? (
				<RoleList 
					rolePermissionData={props.listRolesResult} 
					listMasterData={props.listMasterDataResult} 
					{...props} />
            ) : props.listMasterDataSuccess ? (
                <div className='welcome-content'>
                    <div align='center'>
                        <RoleImage />
                        <Typography variant='h2'>No Roles</Typography>
                    </div>
                </div>
            ) : (
                <Typography></Typography>
            )}

			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
