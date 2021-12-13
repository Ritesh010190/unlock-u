import { Box } from '@material-ui/core';
import React, { useState } from 'react';
import { AdminTabPanel } from './AdminListingTabs';
import { SubHeader } from './SubHeader';
import Users from './Users';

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
					test
				</AdminTabPanel>
				<AdminTabPanel value={tabSelected} index={1}>
					test11
				</AdminTabPanel>
				<AdminTabPanel value={tabSelected} index={2}>
					test22
				</AdminTabPanel>
			</Box>
		</div>
	);
};
