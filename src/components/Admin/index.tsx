import React, { Fragment, useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { AdminTabPanel } from './AdminListingTabs';
import Organizations from './Organizations';
import { SubHeader } from './SubHeader';
import Users from './Users';
import { RolesPermissionList } from './AddRolePermission';
import { checkPermission } from '../../config/rolePermission';
import { viewOrganizationManagementPage, viewRoleManagement, viewUserManagementPage } from './AdminConstant';
import { NoAdminRecords } from './CommonComponent/NoAdminRecords';

export const Admin: React.FC<any> = (props: any) => {
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const [openRolePermissionDrawer, setOpenRolePermissionDrawer] = useState<boolean>(false);

	useEffect(() => {
		const tabValue = checkPermission(props.getPermissionResult?.employeePermissions, viewUserManagementPage)
			? 0
			: checkPermission(props.getPermissionResult?.employeePermissions, viewRoleManagement)
			? 1
			: checkPermission(props.getPermissionResult?.employeePermissions, viewOrganizationManagementPage)
			? 2
			: 3;
		setTabSelected(tabValue);
	}, [props.getPermissionResult?.employeePermissions]);

	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};

	/**
	 *
	 * @param event HTMLEvent
	 * @param newValue number
	 */
	const handleMenuClick = () => {
		setOpenRolePermissionDrawer(!openRolePermissionDrawer);
	};

	return (
		<Fragment>
			<SubHeader
				handleTabChange={handleTabChange}
				handleMenuClick={handleMenuClick}
				tabSelected={tabSelected}
				{...props}
			/>
			<Box className='page-content-wrapper'>
				<AdminTabPanel value={tabSelected} index={0} className='admin-user-tab'>
					{/* <Users {...props} tabSelected={tabSelected} /> */}
					<NoAdminRecords />
				</AdminTabPanel>
				<AdminTabPanel value={tabSelected} index={1} className='admin-role-tab'>
					<RolesPermissionList
						{...props}
						tabSelected={tabSelected}
						openRolePermissionDrawer={openRolePermissionDrawer}
						handleMenuClick={handleMenuClick}
					/>
				</AdminTabPanel>
				<AdminTabPanel value={tabSelected} index={2} className='admin-org-tab'>
					<Organizations {...props} tabSelected={tabSelected} />
				</AdminTabPanel>
			</Box>
		</Fragment>
	);
};
