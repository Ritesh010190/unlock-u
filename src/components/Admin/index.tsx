import { Box } from '@material-ui/core';
import React, { useState } from 'react';
import { AdminTabPanel } from './AdminListingTabs';
import Organizations from './Organizations';
import { SubHeader } from './SubHeader';
import Users from './Users';
import Roles from './Roles';
import RolesnPermisson from './AddRoleandPermission/RolePermission';

export const Admin: React.FC<any> = (props: any) => {
	const [tabSelected, setTabSelected] = useState<Number>(0);

	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	return (
		<div className='admin-area'>
			<SubHeader handleTabChange={handleTabChange} tabSelected={tabSelected} />
			<Box className='admin-tabPanel'>
				<AdminTabPanel value={tabSelected} index={0}>
					<Users {...props} tabSelected={tabSelected} />
				</AdminTabPanel>
				<AdminTabPanel value={tabSelected} index={1}>
					<RolesnPermisson {...props} />
				</AdminTabPanel>
				<AdminTabPanel value={tabSelected} index={2}>
					<Organizations {...props} tabSelected={tabSelected} />
				</AdminTabPanel>
			</Box>
		</div>
	);
};
