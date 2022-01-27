import { Box } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import { CreateUserDrawerForm } from './CreateUserDrawerForm';
import '../../styles/createUserDrawer.scss';
import {
	defaultUserData,
	UserDataProps,
	userDataRequiredFields,
	prepareApiPayload,
	prepareAddAnotherFormData,
	isFieldValid,
	prepareEditUserFormData,
} from '../UsersHelper';
import { isValidEmail } from '../../../../config/utils';
import { Enums } from '../../../../config/enums';
import { useSnackbar } from 'notistack';
import { DialogComponent } from '../../CommonComponent/DialogComponent';

export const CreateUser: React.FC<any> = (props) => {
	const {
		openCreateUserDrawer,
		handleMenuClick,
		addUsers,
		updateStatus,
		isEditForm,
		editUserDetails,
		editUsers,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const [selectedAddNewUserTab, setselectedAddNewUserTab] = useState<any>(0);
	const [userFormData, setUserFormData] = useState<any>(defaultUserData);
	const [formError, setFormError] = useState<any>({});
	const [formEdited, setFormEdited] = useState<boolean>(false);
	const [modalOpen, setModalOpen] = useState(false);

	const [addAnother, setAddAnother] = useState<boolean>(false);

	useEffect(() => {
		if (isEditForm === true && editUserDetails) {
			setUserFormData(prepareEditUserFormData(editUserDetails));
		}
	}, [editUserDetails]);

	/**
	 * Handle drawer actions
	 */
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		if (type === 'save') {
			createUser(event);
		} else if (type === 'cancel' || type === 'close') {
			if (formEdited) {
				setModalOpen(true);
			} else {
				handleMenuClick(event, 'addNewUsers');
			}
		}
	};

	/**
	 * validate user form
	 * @returns boolean
	 */
	const validateUserForm = (): boolean => {
		let isValid = true;
		let errorList: any = {};
		userDataRequiredFields.forEach((fieldName: string) => {
			let fieldError = isFieldValid(fieldName, userFormData[fieldName], t);
			if (fieldError !== '') {
				errorList[fieldName] = fieldError;
			}
			isValid = isValid && fieldError === '';
		});
		setFormError(errorList);
		return isValid;
	};

	/**
	 * perform create user api call and show message on error / success
	 * @param event
	 */
	const createUser = async (event: any) => {
		if (validateUserForm() === true) {
			let createUserPayload: any = prepareApiPayload(userFormData);
			let response: any = {};
			if (isEditForm === true) {
				createUserPayload.employeeId = editUserDetails.employeeId;
				response = await editUsers(createUserPayload);
			} else {
				response = await addUsers(createUserPayload);
			}
			if (response.data.status === Enums.STATUS_SUCCESS) {
				if (!isEditForm) {
					props.refetchLicenceDetails();
				}
				setFormError({});
				updateStatus();
				enqueueSnackbar(response?.data?.messageList?.messageSuccess, {
					variant: 'success',
					autoHideDuration: 5000,
				});

				if (addAnother === true) {
					setAddAnother(!addAnother);
					setUserFormData(prepareAddAnotherFormData(userFormData));
				} else {
					handleMenuClick(event, 'addNewUsers');
				}
			} else {
				if (response?.data?.messageList) {
					if (response?.data?.messageList.message) {
						enqueueSnackbar(response?.data?.messageList.message, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					} else {
						setFormError(response?.data?.messageList);
					}
				}
			}
		}
	};

	/**
	 * alert box button click event
	 * @param e
	 * @param type
	 */
	const handleCloseAlertModal = (e: React.ChangeEvent<HTMLInputElement>, type: number) => {
		e.preventDefault();
		if (type === 1) {
			handleMenuClick(e, 'addNewUsers');
		}
		setModalOpen(false);
	};

	/**
	 * Handle Role detail and Manage User tab change
	 * @param event HTML Event
	 * @param newValue Number
	 */
	const handleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setselectedAddNewUserTab(newValue);
	};

	return (
		<Fragment>
			<MainDrawer
				open={openCreateUserDrawer}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={isEditForm === true ? t('editUserHeader') : t('addUserTabLabelText')}
				children={
					<Box className='drawer-inner-content'>
						<CreateUserDrawerForm
							{...props}
							selectedAddNewUserTab={selectedAddNewUserTab}
							handleTabChange={handleTabChange}
							userFormData={userFormData}
							setUserFormData={setUserFormData}
							isFieldValid={isFieldValid}
							formError={formError}
							setFormError={setFormError}
							setFormEdited={setFormEdited}
						/>
					</Box>
				}
				saveButtonText={isEditForm ? t('update') : t('addBtn')}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
				showAddAnother={!isEditForm}
				addAnother={addAnother}
				addAnotherTooltipText={t('addAnotherTooltipText')}
				handleAddAnother={() => {
					setAddAnother(!addAnother);
				}}
			/>
			{modalOpen && (
				<DialogComponent
					module='information'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseAlertModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
