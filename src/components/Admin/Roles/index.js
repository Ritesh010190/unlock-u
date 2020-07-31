/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography,  List, ListItem } from '@material-ui/core';
import '../../../styles/mygoal.scss';
import MyRoleHead from './MyRoleHead';
import { ReactComponent as OrganizationImage } from '../../../images/my-org-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';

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
			<MyRoleHead
				{...props}
			/>

			{props.listRolesResult && props.listRolesResult.length > 0  ? (
				props.listRolesResult.map((org) => (
					<div className='okr-listing-head'>
						<List component='ul'>
							<ListItem className='okr-col1'>
								<Typography>{org.roleName}</Typography>
								<Typography>{org.roleDescription}</Typography>
								<Typography>{org.totalAssignedUser}</Typography>
							</ListItem>
						</List>
					</div>
				))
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
