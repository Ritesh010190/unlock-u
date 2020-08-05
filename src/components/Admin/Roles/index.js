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
	const { enqueueSnackbar } = useSnackbar();
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleCloseModal = async (e, type) => {
		setModalProps({ open: false, message: '' });
	};

	useEffect(() => {
		fetchRoles();
	}, [props.history.location]);

	const fetchRoles = () => {
		props.getRolesList('');
	};




	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		createRole: false,
		assignRole: false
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
		});
	};
	const openDrawer = (e, type) => {
		closePopup();
		if (type === 'createRole') {
			setDrawer({
				createRole: true,
				assignRole: false,
			});
		} else if (type === 'assignRole') {
			setDrawer({
				createRole: false,
				assignRole: true,
			});
		}
	};


	return (
		<Fragment>
<<<<<<< HEAD
			<MyRoleHead fetchRoles={fetchRoles} {...props} />
			<RoleList />
=======
			<MyRoleHead fetchRoles={fetchRoles} 
				openDrawer={openDrawer}
				handleDrawerClose={handleDrawerClose}
				drawer={drawer}
				{...props} />

>>>>>>> a87dbfedcac6a821836db66fbb8d7edd9872359a
			{props.listRolesResult && props.listRolesResult.length > 0 && (
				<div className='okr-listing-head'>
					<List component='ul'>
						<ListItem className='okr-col1'>
							<Typography>Role Name</Typography>
						</ListItem>
						<ListItem className='okr-col2'>
							<Typography>Description</Typography>
						</ListItem>
						<ListItem className='okr-col3'>
							<Typography>Assigned User</Typography>
						</ListItem>
						<ListItem className='okr-col4'>
							<Typography></Typography>
						</ListItem>
					</List>
				</div>
			)}

			<div className='inner-wrapper' id='custom-scroll'>
				{props.listRolesResult && props.listRolesResult.length > 0 ? (
					<div className='my-goal-content-area'>
						{props.listRolesResult.map((org) => (
							<div className='okr-listing-content'>
								<List component='ul'>
									<ListItem className='okr-col1'>
										<Typography>{org.roleName}</Typography>
									</ListItem>
									<ListItem className='okr-col2'>
										<Typography>{org.roleDescription}</Typography>
									</ListItem>
									<ListItem className='okr-col3'>
										<Typography>{org.totalAssignedUser}</Typography>
									</ListItem>
									<ListItem className='okr-col4' onClick={(e) => openDrawer(e, 'assignRole')}>
										<Typography >Assign User</Typography>
									</ListItem>
								</List>
							</div>
						))}
					</div>
				) : props.listOrgSuccess ? (
					<div className='welcome-content'>
						<div align='center'>
							<RoleImage />
							<Typography variant='h2'>No Roles</Typography>
						</div>
					</div>
				) : (
							<Typography></Typography>
						)}
			</div>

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
