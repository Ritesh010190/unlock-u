import React from 'react';
import { useTranslation } from 'react-i18next';
import TestChart from '../Admin/d3OrgChart/TestChart';
import Organizations from '../Admin/Organizations';
// import { Box, Typography } from '@material-ui/core';
import dummyJson from './DummyData.json';

export const Poc1Chart = (props) => {
	const { t } = useTranslation();

	return (
		<>
			{/* <TestChart {...props} tabSelected={6} organizationList={dummyJson} t={t} /> */}
			<Organizations {...props} tabSelected={2} handleMenuClick={() => {}} openAddTeamDrawer={false} />
		</>
	);
};
