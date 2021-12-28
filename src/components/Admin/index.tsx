import { Box } from '@material-ui/core';
import React, { useState } from 'react';
import { AdminTabPanel } from './AdminListingTabs';
import Organizations from './Organizations';
import { SubHeader } from './SubHeader';
import Users from './Users';
import { RolesPermissionList } from './AddRolePermission';

export const Admin: React.FC<any> = (props: any) => {
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const [openRolePermissionDrawer, setOpenRolePermissionDrawer] = useState<boolean>(false);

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
		<div className='admin-area'>
			<SubHeader
				handleTabChange={handleTabChange}
				handleMenuClick={handleMenuClick}
				tabSelected={tabSelected}
				{...props}
			/>
			<Box className='admin-tabPanel'>
				<AdminTabPanel value={tabSelected} index={0} className='admin-user-tab'>
					<Users {...props} tabSelected={tabSelected} />
				</AdminTabPanel>
				<AdminTabPanel value={tabSelected} index={1}>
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
		</div>
	);
};
