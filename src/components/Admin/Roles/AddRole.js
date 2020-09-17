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
	Switch,
} from '@material-ui/core';
import _ from 'lodash';
import { useSnackbar } from 'notistack';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import AssignUser from './AssignUser';

export const AddRole = (props) => {
	const { addRolesStatus, addRolesError, handleDrawerClose, updateStatus } = props;
	const { enqueueSnackbar } = useSnackbar();
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [checkSaveType, setCheckSaveType] = useState(1);
	const staticData = {
		roleName: '',
		roleDescription: '',
		status: true,
		assignUsers: [],
		selectedUser: [],
	};

	const [formData, setFormData] = useState(staticData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(staticData) && !checkForUpdate()) {
			setModalOpen(true);
		} else {
			handleDrawerClose('', addRolesStatus);
		}
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleDrawerClose('', addRolesStatus);
		}
		setModalOpen(false);
	};

	const onSelectedUser = (selected) => {
		const isExist =
			formData.selectedUser && formData.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const allUser = [...formData.selectedUser, { ...formData.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => {
				return {
					employeeCode: item.employeeCode,
					employeeId: item.employeeId,
				};
			});
			setFormData(() => ({
				...formData,
				selectedUser: allUser,
				assignUsers: allUserIds,
			}));
		}
	};

	const removeUser = async ({ employeeId }) => {
		const user = formData.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = formData.assignUsers.filter((keys) => keys.employeeId !== employeeId);
		setFormData({
			...formData,
			selectedUser: user,
			assignUsers: userIds,
		});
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
		} else if (formData.assignUsers.length == 0) {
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
			props.addRoles(data);
		}
	};

	useEffect(() => {
		if (addRolesStatus === 'success') {
			setLoader(false);
			if (checkSaveType === 2) {
				handleDrawerClose('', addRolesStatus);
			} else if (checkSaveType === 1) {
				//this for to show success message imediately
				handleDrawerClose('', addRolesStatus, 1);
			}

			if (addRolesStatus === 'success') {
				resetData();
			} else {
				updateStatus();
			}
		} else if (addRolesStatus === 'error') {
			setLoader(false);
			//==== show server message ====//
			const responseAPI = addRolesError;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
			updateStatus();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addRolesStatus]);

	const resetData = () => {
		setIsFormSubmit(false);
		setFormData(staticData);
	};

	const handleSwitch = (event) => {
		setFormData({ ...formData, status: event.target.checked });
	};

	const checkForUpdate = () => {
		const { roleName, roleDescription, status, assignUsers, selectedUser } = staticData;
		if (roleName !== formData.roleName) {
			return false;
		} else if (roleDescription !== formData.roleDescription) {
			return false;
		} else if (status !== formData.status) {
			return false;
		} else if (
			assignUsers &&
			formData.assignUsers &&
			(assignUsers.length > formData.assignUsers.length || assignUsers.length < formData.assignUsers.length)
		) {
			return false;
		} else if (
			selectedUser &&
			formData.selectedUser &&
			(selectedUser.length > formData.selectedUser.length || selectedUser.length < formData.selectedUser.length)
		) {
			return false;
		}

		return true;
	};

	return (
		<Fragment>
			<Drawer className='okr-drawer' anchor='right' open={true}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>

				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{'Create Role'}</Typography>
					</div>

					{loader && <LinearLoader data={props.addRolesStatus === 'success'} />}

					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<Fragment>
										<div className='roles-field'>
											<TextField
												required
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
											<Typography>
												Status <em>*</em>
											</Typography>
											<List component='ul'>
												<ListItem>Inactive</ListItem>
												<ListItem>
													<Switch checked={formData.status} onChange={handleSwitch} />
												</ListItem>
												<ListItem>Active</ListItem>
											</List>
										</FormControl>
										<div className='okr-form-action'>
											<Button
												disabled={props.addRolesStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{'Save & Add Another'}
											</Button>
											<Button
												disabled={props.addRolesStatus === 'pending'}
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{'Save & Exit'}
											</Button>
										</div>
										<div className='okr-form-notes'>
											<Typography>
												<strong>Note:</strong> Email notification will be sent to the user(s) once assigned!
											</Typography>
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
