/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography, List, ListItem } from '@material-ui/core';
import '../../../styles/admin.scss';
import MyUserHead from './MyUserHead';
import { ReactComponent as UserImage } from '../../../images/my-user-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import '../../../styles/admin.scss';

export default function Users(props) {
	const { enqueueSnackbar } = useSnackbar();
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleCloseModal = async (e, type) => {
		setModalProps({ open: false, message: '' });
	};

	useEffect(() => {
		fetchUsers();
	}, [props.history.location]);

	const fetchUsers = () => {
		props.getUsersList('');
	}

	return (
		<Fragment>
			<MyUserHead
				{...props}
			/>

			{props.listUsersResult && props.listUsersResult.length > 0 && (
				<div className='okr-listing-head'>
					<List component='ul'>
						<ListItem className='1'>
							<Typography>NAME</Typography>
						</ListItem>
						<ListItem className='2'>
							<Typography>EMPL. ID</Typography>
						</ListItem>
						<ListItem className='3'>
							<Typography>REPORTING</Typography>
						</ListItem>
						<ListItem className='4'>
							<Typography>DEPARTMENT</Typography>
						</ListItem>
						<ListItem className='5'>
							<Typography>TEAM</Typography>
						</ListItem>
						<ListItem className='6'>
							<Typography>ROLE</Typography>
						</ListItem>
						<ListItem className='7'>
							<Typography>ACTION</Typography>
						</ListItem>
					</List>
				</div>
			)}

			<div className='inner-wrapper' id='custom-scroll'>
				{props.listUsersResult && props.listUsersResult.length > 0 ? (
					<div className='my-goal-content-area'>
						{props.listUsersResult.map((user) => (
							<div className='okr-listing-content'>
								<List component='ul'>
									<ListItem className='1'>
										<Typography>{user.firstName} {user.lastName}</Typography>
										<Typography>Designation (Static)</Typography>
										<Typography>{user.emailId}</Typography>
									</ListItem>
									<ListItem className='2'>
										<Typography>{user.employeeCode}</Typography>
									</ListItem>
									<ListItem className='3'>
										<Typography>{user.reportingTo}</Typography>
										<Typography>Designation (Static)</Typography>
									</ListItem>
									<ListItem className='4'>
										<Typography>{user.organisationName}</Typography>
									</ListItem>
									<ListItem className='5'>
										<Typography>Team (static)</Typography>
									</ListItem>
									<ListItem className='6'>
										{user.roleDetails.map((role) => (
											<Typography>{role.roleName}</Typography>
										))}
									</ListItem>
									<ListItem className='7'>
										<Typography></Typography>
									</ListItem>
								</List>
							</div>
						))}
					</div>
				) : props.listUsersSuccess ? (
					<div className='welcome-content'>
						<div align='center'>
							<UserImage />
							<Typography variant='h2'>No Users Found</Typography>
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
