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
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import AssignUser from './AssignUser';
import { useTranslation } from 'react-i18next';

export const EditRole = (props) => {
	const { editRolesStatus, editRolesError, handleDrawerClose, roleDetail, updateStatus, open } = props;
	const { t } = useTranslation();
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
		assignUsers: [],
		selectedUser: [],
	};

	const [formData, setFormData] = useState(roleData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(roleData) && !checkForUpdate()) {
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
		const isExist =
			formData.selectedUser && formData.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const allUser = [...formData.selectedUser, { ...formData.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => {
				return {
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
		setFormData({ ...formData, status: event.target.checked });
	};

	useEffect(() => {
		if (editRolesStatus === 'success') {
			setLoader(false);
			if (checkSaveType === 2) {
				handleDrawerClose('', editRolesStatus);
			} else if (checkSaveType === 1) {
				//this for to show success message imediately
				handleDrawerClose('', editRolesStatus, 1);
			}

			if (editRolesStatus === 'success') {
				resetData();
			} else {
				updateStatus();
			}
		} else if (editRolesStatus === 'error') {
			setLoader(false);
			//==== show server message ====//
			const responseAPI = editRolesError;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
			updateStatus();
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
			assignUsers: [],
		});
	};

	const checkForUpdate = () => {
		const { roleName, roleDescription, status, assignUsers, selectedUser } = roleData;
		if (
			roleName !== formData.roleName ||
			roleDescription !== formData.roleDescription ||
			status !== formData.status ||
			(assignUsers &&
				formData.assignUsers &&
				(assignUsers.length > formData.assignUsers.length || assignUsers.length < formData.assignUsers.length)) ||
			(selectedUser &&
				formData.selectedUser &&
				(selectedUser.length > formData.selectedUser.length || selectedUser.length < formData.selectedUser.length))
		) {
			return false;
		}

		return true;
	};

	return (
		<Fragment>
			<Drawer
				className='okr-drawer'
				anchor='right'
				open={open}
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>

				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h3'>{t('editRoleLabel')}</Typography>
					</div>

					{loader && <LinearLoader data={props.editRolesStatus === 'success'} />}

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
												label={t('roleNameLabel')}
												placeholder={t('rolePlaceholder')}
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
												value={formData.roleName}
												onChange={(e) => handleChange(e, 'roleName')}
												error={isFormSubmit && formData.roleName === ''}
												helperText={isFormSubmit && formData.roleName === '' ? t('roleNameRequired') : ''}
											/>
										</div>
										<TextField
											className='roles-description'
											id='roles-description'
											name='roles-description'
											label={t('roleDescLabel')}
											placeholder={t('roleDescPlaceholder')}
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
												{t('statusLabel')} <em>*</em>
											</Typography>
											<List component='ul'>
												<ListItem>{t('inactiveLabel')}</ListItem>
												<ListItem>
													<Switch disabled={formData.roleId === 3} checked={formData.status} onChange={handleSwitch} />
												</ListItem>
												<ListItem>{t('activeLabel')}</ListItem>
											</List>
										</FormControl>
										<div className='okr-form-action'>
											<Button className='cancel-btn btn2' color='primary' onClick={handleDrawerConfirmation}>
												{t('cancelBtn')}
											</Button>
											<Button
												disabled={props.editRolesStatus === 'pending' || checkForUpdate()}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{t('saveAndExitBtn')}
											</Button>
										</div>
										<div className='okr-form-notes'>
											<Typography>
												<strong>{`${t('RoleEditNote')}:`}</strong> {t('emailNotify')}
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
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
