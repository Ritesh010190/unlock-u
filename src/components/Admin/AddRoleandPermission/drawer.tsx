import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { unlockRequest } from '../../../action/myGoal';
import { Enums } from '../../../config/enums';
import { OKRDrawer } from '../../Common/OKRDrawer';
import RolePermission from './RolePermissionForm';

interface RolesnPermissonProps {}

const RolesnPermisson: React.FC<any> = (props: any) => {
	const [loader, setloader] = useState(false);
	const [openDrawer, setOpenDrawer] = useState(true);
	const [roleData, setroleData] = useState<any>({
		roleName: '',
		roleDescription: '',
		status: true,
	});
	const [formError, setFormError] = useState<any>({});
	const { t } = useTranslation();

	/**
	 *
	 * @returns Boolean
	 */
	const validateForm = () => {
		let formData = { ...roleData };
		let errorData = { ...formError };
		let isValidated = true;
		if (formData.roleName === '') {
			isValidated = false;
			errorData.roleName = t('RoleNameRequired');
		}
		if (formData.roleDescription === '') {
			isValidated = false;
			errorData.roleDescription = t('roleDescriptionRequired');
		}
		setFormError(errorData);
		return isValidated;
	};

	/**
	 * Handle drawer actions
	 * @param event HTMLInputElement
	 * @param type String
	 */
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		if (type === 'save') {
			if (validateForm()) {
				saveNewRoleAndPermission();
				// setOpenDrawer(!openDrawer);
			}
		}
	};

	const saveNewRoleAndPermission = async () => {
		console.log(roleData);
		const response = await props.addRolePermission(roleData);
		if (response.data.status === Enums.STATUS_SUCCESS) {
			setFormError({});
		}
	};

	const disbleSaveButton = () => {
		return false;
	};

	/**
	 * Handle Input change values
	 * @param event HTMLInputElement
	 */
	const handleChangeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value, name } = event.target;
		if (name === 'status') {
			setroleData({ ...roleData, [name]: event.target.checked });
		} else {
			setroleData({
				...roleData,
				[name]: value,
			});
			setFormError({
				...formError,
				[name]: '',
			});
		}
	};

	const handleDescription = (value: string) => {
		setroleData({
			...roleData,
			roleDescription: value,
		});
		setFormError({ ...formError, roleDescription: '' });
	};

	return (
		<OKRDrawer
			open={openDrawer}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('AddRolePermission')}
			loader={loader}
			children={
				<RolePermission
					handleChangeValue={handleChangeValue}
					handleDescription={handleDescription}
					roleData={roleData}
					formError={formError}
				/>
			}
			moreButton={false}
			handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
			handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
			handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
			hideDefaultButton={false}
			isSaveButtonDisabled={disbleSaveButton()}
		/>
	);
};

export default RolesnPermisson;
