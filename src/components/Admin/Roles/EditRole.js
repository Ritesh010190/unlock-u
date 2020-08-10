/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	TextField,
	Button,
	List,
	ListItem,
	Switch
} from '@material-ui/core';
import _ from 'lodash';
import { useSnackbar } from 'notistack';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import AssignUser from './AssignUser';
import { withStyles } from '@material-ui/core/styles'

export const EditRole = (props) => {
	const { editRolesStatus, handleDrawerClose, roleDetail, updateStatus } = props;

	const { enqueueSnackbar } = useSnackbar();
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [checkSaveType, setCheckSaveType] = useState(1);
	const roleData = {
		roleId: roleDetail.roleId,
		roleName: roleDetail.roleName,
		roleDescription: roleDetail.roleDescription,
		status: roleDetail.status,
		assignUsers: roleDetail.assignedUsers, 
		selectedUser: roleDetail.assignedUsers,
	  }
	  console.log('initialize formData.assignUsers', roleData.assignUsers)
	
	const [formData, setFormData] = useState(roleData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(roleData)) {
			setModalOpen(true);
		} else {
			handleDrawerClose('', editRolesStatus);
		}
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleDrawerClose('', editRolesStatus);
		}
		setModalOpen(false);
	};

	const onSelectedUser = (selected) => {
		const isExist = formData.selectedUser && formData.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const allUser = [...formData.selectedUser, { ...formData.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => {
				return {
					employeeCode: item.employeeCode,
					employeeId: item.employeeId,
				}
			});

			setFormData(() => ({
				...formData,
				selectedUser: allUser,
				assignUsers: allUserIds,
			}));
		}
	};

	const removeUser = async ({ employeeCode }) => {
		console.log('employeeId', employeeCode);
		console.log('formData before', formData);
		console.log('updated formData.assignUsers', formData.assignUsers)
		const user = formData.selectedUser.filter((item) => item.employeeId !== employeeCode);
		const userIds = formData.assignUsers.forEach((keys) => delete keys.employeeCode === employeeCode);

		console.log('formData user updated', user);
		console.log('updated formData.assignUsers', formData.assignUsers)
		console.log('formData userIds updated', userIds);
		setFormData({
			...formData,
			selectedUser: user,
			assignUsers: userIds
		});
		console.log('formData after', formData);
		// if (formData.goalObjectiveId) {
		// 	const data = `goalType=1&goalId=${goal.goalObjectiveId}&employeeId=${employeeId}`;
		// 	const resp = await props.deleteContributor(data);
		// 	if (resp.status === 200) {
		// 		enqueueSnackbar('contributor removed successfully', { variant: 'success', autoHideDuration: 3000 });
		// 	} else {
		// 		enqueueSnackbar('Error while removing contributor', { variant: 'error', autoHideDuration: 3000 });
		// 	}
		// }
	};

	const checkWordCounter = (value) => {
		if (_.size(_.words(value.trim())) >= 35) {
			return false;
		}
		return true;
	};

	const handleChange = (e, name) => {
		e.preventDefault();
		const { target } = e;

		if (name === 'roleName' && !checkWordCounter(target.value)) {
			return false;
		} else {
			setFormData({ ...formData, [name]: target.value });
		}
	};

	const checkValidation = () => {
		if (formData.roleName === '') {
			return false;
		} else if (formData.roleDescription === '') {
			return false;
		}

		return true;
	};

	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		return data;
	};

	const submitRequest = (e, type) => {
		e.preventDefault();
		setIsFormSubmit(true);
		let data = formData;
		data = deleteJsonKey(data);
		if (checkValidation()) {
			setLoader(true);
			setCheckSaveType(type);
			props.editRoles(data);
		}
	};

	const handleSwitch = (event) => {
		setFormData({ ...formData, ['status']: event.target.checked });
	};

	useEffect(() => {
		if (editRolesStatus === 'success' || editRolesStatus === 'error') {
			setLoader(false);
			if (checkSaveType === 2) {
				handleDrawerClose('', editRolesStatus);
			}
			if (editRolesStatus === 'success') {
				resetData();
			} else {
				updateStatus();
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [editRolesStatus]);

	const resetData = () => {
		setIsFormSubmit(false);
		setFormData({
			roleId: 0,
			roleName: '',
			roleDescription: '',
			status: false,
			assignUsers: []
		});
	};

	return (
		<Fragment>
			<Drawer className='okr-drawer' anchor='right' open={true}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>

				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{'Edit Role'}</Typography>
					</div>

					{loader && <LinearLoader data={props.editRolesStatus === 'success'} />}

					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<Fragment>
										<div className='roles-field'>
											<TextField
												className='roles-name'
												id='obj-name'
												label='Roles Name'
												placeholder='Type Roles Name...'
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.roleName}
												onChange={(e) => handleChange(e, 'roleName')}
												error={isFormSubmit && formData.roleName === ''}
												helperText={isFormSubmit && formData.roleName === '' ? 'Please enter Role name' : ''}
											/>
										</div>
										<TextField
											className='roles-description'
											id='roles-description'
											name='roles-description'
											label='Roles Description'
											placeholder='Type your description here...'
											value={formData.roleDescription}
											onChange={(e) => handleChange(e, 'roleDescription')}
											error={isFormSubmit && formData.roleDescription === ''}
											helperText={isFormSubmit && formData.roleDescription === '' ? 'Please enter Role description' : ''}
											multiline
											rows={3}
											fullWidth
											InputLabelProps={{
												shrink: true,
											}}
										/>

										<FormControl className='assign-users' variant='outlined' style={{ width: '100%' }}>
											<AssignUser
												{...props}
												formData={formData}
												onSelectedUser={onSelectedUser}
												removeUser={removeUser}
											/>
										</FormControl>
										<FormControl className='role-status' variant='outlined' style={{ width: '100%' }}>
											<Typography>Status</Typography>
											<List component="ul">
												<ListItem>Active</ListItem>
												<ListItem>
													<Switch checked={formData.status} onChange={handleSwitch} />
												</ListItem>
												<ListItem>Inactive</ListItem>
											</List>
										</FormControl>
										<div className='okr-form-action'>
											<Button
												disabled={props.editRolesStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{'Save & Add Another'}
											</Button>
											<Button
												disabled={props.editRolesStatus === 'pending'}
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{'Save & Exit'}
											</Button>
										</div>
										<div className="okr-form-notes">
											<Typography><strong>Note:</strong> Email notification will be sent to the user(s) once assigned!</Typography>
										</div>
									</Fragment>
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>
			{modalOpen && (
				<AlertDialog
					module='myGoal'
					message={'You have unsaved items. Are you sure you want cancel it?'}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
