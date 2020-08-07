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
import { getLocalStorageItem } from '../../../services/StorageService';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { formatDate, getQuarterStartEnd } from '../../../config/utils';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import AssignUser from './AssignUser';
import { withStyles } from '@material-ui/core/styles'

export const AssignRole = (props) => {
	const { assignRolesStatus, handleDrawerClose } = props;
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const staticData = {
		roleId: props.roleId,
		assignUsers: [], //{"employeeId": 0,"employeeCode": "string"}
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
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleDrawerClose('', assignRolesStatus);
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

	const removeUser = async ({ employeeId }) => {
		const user = formData.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = formData.assignUsers.forEach((keys) => delete keys.employeeId === employeeId);

		setFormData({
			...formData,
			selectedUser: user,
			assignUsers: userIds
		});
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

	const checkValidation = () => {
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
			props.assignRoles(data);
		}
	};

	return (
		<Fragment>
			<Drawer className='okr-drawer' anchor='right' open={true}>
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
										</FormControl>
										
										<div className='okr-form-action'>
											<Button
												disabled={props.assignRolesStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{'Save & Add Another'}
											</Button>
											<Button
												disabled={props.assignRolesStatus === 'pending'}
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
