import { Box } from '@material-ui/core';
import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../CommonComponent/MainDrawer';
import { CreateUserDrawerForm } from './CreateUserDrawerForm';
import '../styles/createUserDrawer.scss';
import { Enums } from '../../../config/enums';
import { defaultUserData } from '../../../config/users';
import { checkForSpace, isValidEmail } from '../../../config/utils';

export const CreateUser: React.FC<any> = (props) => {
	const { openCreateUserDrawer, handleMenuClick } = props;
	const { t } = useTranslation();
	const [selectedAddNewUserTab, setselectedAddNewUserTab] = useState<any>(0);
	const [userForm, setUserForm] = useState<any>({
		firstName: '',
		emailAddress: ''
	})

	const [userFormData, setUserFormData] = useState<any>(defaultUserData);
	/**
	 * Handle drawer actions
	 */

	const validateUserForm = () => {
		const userObj = { ...userForm };
		let isValidForm = true;
		if(userObj.firstName !== ''){
			if (checkForSpace(userObj.firstName)) {
				isValidForm = false;
			}
		} else if ( userObj.emailAddress !== '' ){
			if (!isValidEmail(userObj.emailAddress)) {
				isValidForm = false;
			}
		}
		return isValidForm;
	}

	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		if (type === 'save') {
			validateUserForm();
			handleMenuClick(event, 'addNewUsers');
		} else if (type === 'cancel') {
			handleMenuClick(event, 'addNewUsers');
		} else if (type === 'close') {
			handleMenuClick(event, 'addNewUsers');
		}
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
				headerTitle={t('addUserLabel')}
				children={
					<Box className='drawer-inner-content'>
						<CreateUserDrawerForm
							{...props}
							selectedAddNewUserTab={selectedAddNewUserTab}
							handleTabChange={handleTabChange}
							userFormData={userFormData}
							setUserFormData={setUserFormData}
						/>
					</Box>
				}
				saveButtonText={t('addBtn')}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
				showAddAnother={true}
			/>
		</Fragment>
	);
};
