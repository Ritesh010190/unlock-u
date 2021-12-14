import { Box } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { unlockRequest } from '../../../action/myGoal';
import { Enums } from '../../../config/enums';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { AdminDrawer } from '../CommonComponent/AdminDrawer';
import AddUserDrawer from './AddUserDrawer';
import RolePermissionDrawerForm from './RolePermissionDrawerForm';

interface RolesnPermissonProps {
	addRolePermission?: (event: any) => void;
}

const RolesnPermisson: React.FC<RolesnPermissonProps> = (props: any) => {
	const { addRolePermission } = props;
	const [loader, setloader] = useState(false);
	const [openDrawer, setOpenDrawer] = useState(true);
	const [roleData, setroleData] = useState<any>({
		roleName: '',
		roleDescription: '',
		status: true,
	});
	const [openUserDrawer, setOpenUserDrawer] = useState<boolean>(false);
	const [formError, setFormError] = useState<any>({});
	const [searchTxt, setSearchTxt] = useState<any>('');
	const [userList, setUserList] = useState<any>([]);
	const [employeeList, setEmployeeList] = useState<any>([]);
	const [selectedUserList, setSelectedUserList] = useState<any>([]);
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
			}
		}
		setOpenDrawer(!openDrawer);
	};

	const saveNewRoleAndPermission = async () => {
		console.log(roleData);
		const response: any = await addRolePermission(roleData);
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

	/**
	 * Toggle assign user drawer
	 */
	const handleAssignModal = () => {
		setOpenUserDrawer(!openUserDrawer);
	};

	/**
	 *
	 * @param event HTML Event
	 * @param type string
	 */
	const handleAddUserDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		setOpenUserDrawer(!openUserDrawer);
	};

	const handleSearchTextBox = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		setSearchTxt(value);
	};

	/**
	 *
	 * @param event HTML Event
	 */
	const trimValueOnBlur = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		const trimmedVal = value.trim();
		setroleData({
			...roleData,
			roleName: trimmedVal,
		});
	};

	/**Add users to list panel*/
	const handleAddUserNextClick = () => {
		let aa = userList.filter((x: any) => {
			return !employeeList.some((t: any) => t.value === x.value);
		});
		let mergeList = [...selectedUserList, ...employeeList];
		setSelectedUserList(mergeList);
		setUserList(aa);
		setEmployeeList([]);
	};

	/**
	 * Fetch all users
	 */
	const fetchUsers = () => {
		const data = `pageIndex=0&pageSize=999`;
		props
			.getAllUsers(data)
			.then((response: any) => {
				if (
					response &&
					response.data &&
					response.data.entity &&
					response.data.entity.records &&
					response.data.entity.records.length > 0
				) {
					const { records } = response.data.entity;
					const activeUser = records.filter((user: any) => user.isActive);
					const updatedList = activeUser.map((item: any) => {
						return { label: `${item.firstName} ${item.lastName}`, value: item.employeeId };
					});
					setUserList(updatedList);
				}
			})
			.catch((err: any) => {});
	};

	useEffect(() => {
		if (openUserDrawer) {
			fetchUsers();
		}
	}, [openUserDrawer]);

	const onSelectEmployee = (selectedOptions: any) => {
		setEmployeeList(selectedOptions);
	};

	const handleDeleteUser = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
		const allSelectedEmployee = [...selectedUserList];
		allSelectedEmployee.splice(index, 1);
		setSelectedUserList(allSelectedEmployee);
	};

	return (
		<Fragment>
			<AdminDrawer
				open={openDrawer}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('AddRolePermission')}
				loader={loader}
				children={
					<Box className='drawer-inner-content'>
						<RolePermissionDrawerForm
							handleChangeValue={handleChangeValue}
							handleDescription={handleDescription}
							roleData={roleData}
							formError={formError}
							handleAssignModal={handleAssignModal}
							trimValueOnBlur={trimValueOnBlur}
							t={t}
							{...props}
						/>
					</Box>
				}
				saveButtonText={'Add'}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				isSaveButtonDisabled={disbleSaveButton()}
			/>

			<AdminDrawer
				open={openUserDrawer}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('addUserLabel')}
				children={
					<Box className='drawer-inner-content'>
						<AddUserDrawer
							t={t}
							searchTxt={searchTxt}
							userList={userList}
							handleSearchTextBox={handleSearchTextBox}
							onSelectEmployee={onSelectEmployee}
							handleAddUserNextClick={handleAddUserNextClick}
							selectedUserList={selectedUserList}
							employeeList={employeeList}
							handleDeleteUser={handleDeleteUser}
						/>
					</Box>
				}
				saveButtonText={'Next'}
				drawerClassName={'okr-right-panel kr-sub-panel'}
				handleDrawerClose={(event: any) => handleAddUserDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleAddUserDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleAddUserDrawerClose(event, 'close')}
			/>
		</Fragment>
	);
};

export default RolesnPermisson;
