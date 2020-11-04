/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	InputLabel,
	Button,
	Select,
	MenuItem,
	FormHelperText,
} from '@material-ui/core';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';

export const ChangeOrganization = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const { changeUsersOrganization, organizationList, handleDrawerClose, checkedUser, open} = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);

	const staticData = {
		newOrganisationId: 0,
		employeeIds: checkedUser.map((item) => {
			return item.employeeId;
		}),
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
		if (formData.newOrganisationId === 0) {
			return false;
		}
		return true;
	};

	const submitRequest = async (e, type) => {
		e.preventDefault();
		setIsFormSubmit(true);
		if (checkValidation()) {
			setLoader(true);
			let resp = await changeUsersOrganization(formData);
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

	const handleChange = (e, name) => {
		e.preventDefault();
		const { target } = e;
		setFormData({ ...formData, [name]: target.value });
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
						<Typography variant='h4'>{'Change Organization'}</Typography>
					</div>
					{loader && <LinearLoader />}

					<div className='okr-drawer-content'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<Fragment>
										<div className='users-fields'>
											<FormControl className='org-select' style={{ width: '100%' }}>
												<InputLabel id='org-select-label'>Organization</InputLabel>
												<Select
													labelId='org-select-label'
													id='org-select'
													value={formData.newOrganisationId}
													onChange={(e) => handleChange(e, 'newOrganisationId')}
													MenuProps={{
														anchorOrigin: {
															vertical: 'bottom',
															horizontal: 'left',
														},
														transformOrigin: {
															vertical: 'top',
															horizontal: 'left',
														},
														PopoverClasses: { paper: 'okr-drawer-dropdown' },
														getContentAnchorEl: null,
													}}
												>
													{organizationList &&
														organizationList.length > 0 &&
														organizationList.map((org) => (
															<MenuItem key={`orgList${org.organisationId}`} value={org.organisationId}>
																{org.organisationName}
															</MenuItem>
														))}
												</Select>
												{isFormSubmit && formData.newOrganisationId === 0 && (
													<FormHelperText>Please select organization</FormHelperText>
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
