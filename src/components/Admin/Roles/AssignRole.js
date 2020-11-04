/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect } from 'react';
import { Drawer, IconButton, Typography, FormControl, Button } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import AssignUser from './AssignUser';
import { useTranslation } from 'react-i18next';

export const AssignRole = (props) => {
	const { assignRolesStatus, handleDrawerClose, roleDetail, open } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [checkSaveType, setCheckSaveType] = useState(1);
	const [modalOpen, setModalOpen] = useState(false);
	const staticData = {
		roleId: roleDetail.roleId,
		assignUsers: [],
		selectedUser: [],
	};

	const [formData, setFormData] = useState(staticData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(staticData)) {
			setModalOpen(true);
		} else {
			handleDrawerClose('', assignRolesStatus);
		}
	};

	useEffect(() => {
		if (assignRolesStatus === 'success' || assignRolesStatus === 'error') {
			setLoader(false);
			if (checkSaveType === 2) {
				handleDrawerClose('', assignRolesStatus);
			} else if (checkSaveType === 1) {
				//this for to show success message imediately
				handleDrawerClose('', assignRolesStatus, 1);
			}

			if (assignRolesStatus === 'success') {
				resetData();
			}

			if (assignRolesStatus === 'error') {
				//==== show server message ====//
				const responseAPI = assignRolesStatus;
				const keys = Object.keys(responseAPI);
				const messages = keys.map((item) => responseAPI[item]);
				enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [assignRolesStatus]);

	const resetData = () => {
		setIsFormSubmit(false);
		setFormData({
			roleId: roleDetail.roleId,
			assignUsers: [],
			selectedUser: [],
		});
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleDrawerClose('', assignRolesStatus);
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

	const checkValidation = () => {
		if (formData.assignUsers.length == 0) {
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
			props.assignRoles(data);
		}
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
						<Typography variant='h4'>{'Assign Role'}</Typography>
					</div>

					{loader && <LinearLoader data={props.assignRolesStatus === 'success'} />}

					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<Fragment>
										<FormControl className='assign-users' variant='outlined' style={{ width: '100%' }}>
											<AssignUser
												{...props}
												formData={formData}
												onSelectedUser={onSelectedUser}
												removeUser={removeUser}
											/>
											{isFormSubmit && formData.assignUsers.length === 0 && (
												<span style={{ color: '#f44336' }}>Select Users</span>
											)}
										</FormControl>

										<div className='okr-form-action'>
											<Button
												disabled={props.assignRolesStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{t('saveAndAddBtn')}
											</Button>
											<Button
												disabled={props.assignRolesStatus === 'pending'}
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{t('saveAndExitBtn')}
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
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
