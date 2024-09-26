import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs } from '@material-ui/core';
import LinearLoader from '../../../../Common/Loader';
import { PermissionSearch } from '../PermissionSearch';
import { useDispatch, useSelector } from 'react-redux';
import { recognitionSearch } from '../../../../../action/search';
import { getSystemPermissionAdminData, getSystemPermissionSearch } from '../../../../../action/adminSettings';

export const GoalSettingsPermissions: React.FC<any> = (props: any) => {
	const { onInputFocus, customSearch = false } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [selectedUser, setSelectedUser] = React.useState<any>([]);

	const [loader, setLoader] = useState<any>(false);
	const [formErrors, setFormErrors] = useState<any>({});
	const [focussed, setFocussed] = React.useState<boolean>(false);
	const searchCustomEmployee = (searchStr: string, page: number, pageSize: number) => {
		return dispatch(getSystemPermissionSearch(searchStr, page, pageSize, 1));
	};
	const [isFormEdited, setIsFormEdited] = React.useState<boolean>(false);
	useEffect(() => {
		dispatch(getSystemPermissionAdminData('moduleId=2'));
	}, []);
	const onSelectUser = (data: any) => {
		if (data && data.length === 0 && props.selectedUser && props.selectedUser.employeeId) {
		} else {
			setSelectedUser(data);
		}
		setIsFormEdited(true);
		setFocussed(true);
	};
	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}

			<Box className='additional-permissions-area'>
				<PermissionSearch
					{...props}
					searchCustomEmployee={searchCustomEmployee}
					selectedUser={selectedUser}
					setSelectedUser={onSelectUser}
					formErrors={formErrors}
					setFormErrors={setFormErrors}
					//onInputFocus={onInputFocus}
					onInputFocus={() => {}}
					focussed={focussed}
					//disabled={props.selectedUser && (props.selectedUser.employeeId || props.selectedUser.teamId) ? true : false}
				/>
			</Box>
		</>
	);
};
