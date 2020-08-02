/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, List, ListItem } from '@material-ui/core';
import '../../../styles/mygoal.scss';
import MyUserHead from './MyUserHead';
import { ReactComponent as OrganizationImage } from '../../../images/my-org-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import '../../../styles/admin.scss';

export default function Organization(props) {
	const { enqueueSnackbar } = useSnackbar();
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleCloseModal = async (e, type) => {
		setModalProps({ open: false, message: '' });
	};

	useEffect(() => {
		props.getUsersList('');
	}, [props.history.location]);

	useEffect(() => {
		if (props.listUsersSuccess) {
			if (props.listUsersResult) {
				console.log('props.listUsersResult', props.listUsersResult);
			}
		}
	}, [props.listUsersSuccess]);

	return (
		<Fragment>
			<MyUserHead
				{...props}
			/>

			{props.listUsersResult && props.listUsersResult.length > 0 ? (
				props.listUsersResult.map((org) => (
					<div className='okr-listing-head'>
						<List component='ul'>
							<ListItem className='okr-col1'>
								<Typography>{org.organisationName}</Typography>
								<Typography>{org.organisationHead}</Typography>
								<Typography>{org.usersCount}</Typography>
							</ListItem>
						</List>
					</div>
				))
			) : props.listUsersSuccess ? (
				<div className='welcome-content'>
					<div align='center'>
						<OrganizationImage />
						<Typography variant='h2'>No Users</Typography>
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
