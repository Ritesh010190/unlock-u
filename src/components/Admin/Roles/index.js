/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, List, ListItem } from '@material-ui/core';
import '../../../styles/mygoal.scss';
import MyRoleHead from './MyRoleHead';
import { ReactComponent as OrganizationImage } from '../../../images/my-org-bg.svg';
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
		props.getRolesList('');
	}, [props.history.location]);

	useEffect(() => {
		if (props.listRolesSuccess) {
			if (props.listRolesResult) {
				console.log('props.listRolesResult', props.listRolesResult);
			}
		}
	}, [props.listRolesSuccess]);

	return (
		<Fragment>
			<MyRoleHead {...props} />
			{/* Jhumur Coding Start */}
			<RoleList />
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
									<ListItem className='okr-col4'>
										<Typography></Typography>
									</ListItem>
								</List>
							</div>
						))}
					</div>
				) : props.listOrgSuccess ? (
					<div className='welcome-content'>
						<div align='center'>
							<OrganizationImage />
							<Typography variant='h2'>No Organization</Typography>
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
