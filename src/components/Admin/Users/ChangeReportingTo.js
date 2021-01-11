/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment } from 'react';
import { Drawer, IconButton, Typography, FormControl, InputLabel, Button, FormHelperText } from '@material-ui/core';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { useSnackbar } from 'notistack';
import GlobalSearch from '../../Common/GlobalSearch';
import { useTranslation } from 'react-i18next';

export const ChangeReportingTo = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const { changeUsersReportingTo, handleDrawerClose, checkedUser, open } = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);

	const staticData = {
		newReportingToId: 0,
		employeeIds: checkedUser.map((item) => {
			return item.employeeId;
		}),
		selectedUser: [],
	};

	const [formData, setFormData] = useState(staticData);
	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(staticData)) {
			setModalOpen(true);
		} else {
			handleDrawerClose('', 'cancel');
		}
	};
	const handleCloseModal = (e) => {
		e.preventDefault();
		handleDrawerClose('', 'cancel');
		setModalOpen(false);
	};

	const checkValidation = () => {
		if (formData.newReportingToId === 0) {
			return false;
		}
		return true;
	};

	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			setFormData({ ...formData, newReportingToId: selected[0].employeeId, selectedUser: selected });
		} else {
			setFormData({ ...formData, newReportingToId: '' });
		}
	};

	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		return data;
	};

	const submitRequest = async (e, type) => {
		e.preventDefault();
		setIsFormSubmit(true);
		let data = formData;
		data = deleteJsonKey(data);
		if (checkValidation()) {
			setLoader(true);
			let resp = await changeUsersReportingTo(data);
			if (resp.data.status === 400) {
				setLoader(false);
				const responseAPI = resp.data.messageList;
				const keys = Object.keys(responseAPI);
				const messages = keys.map((item) => responseAPI[item]);
				enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
			} else {
				setLoader(false);
				handleDrawerClose('', 'success');
			}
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
						<Typography variant='h4'>{t('changeReportingLabel')}</Typography>
					</div>
					{loader && <LinearLoader />}

					<div className='okr-drawer-content'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<Fragment>
										<div className='users-fields'>
											<FormControl className='feedback-employee-search rbt-input-single-icon' variant='outlined'>
												<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
													{t('reportingToLabel')}
												</InputLabel>
												<GlobalSearch
													onSelectedUser={onSelectedUser}
													{...props}
													module='feedback'
													defaultValue={formData.newReportingToId}
												/>
												{isFormSubmit && formData.newReportingToId === 0 && (
													<FormHelperText>{t('reportingToRequired')}</FormHelperText>
												)}
											</FormControl>
										</div>
										<div className='okr-form-action'>
											<Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 2)}>
												{t('saveAndExitBtn')}
											</Button>
											<Button className='btn5' color='primary' onClick={handleDrawerConfirmation}>
												{t('cancelBtn')}
											</Button>
										</div>
										<div className='okr-form-notes'>
											<Typography>
												<strong>{t('RoleEditNote')}:</strong> {t('emailNotify')}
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
