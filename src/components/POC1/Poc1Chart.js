import React from 'react';
import { useTranslation } from 'react-i18next';
import Organizations from '../Admin/Organizations';
import TestChart from './d3OrgChart/TestChart';
import dummyJson from './DummyData.json';

export const Poc1Chart = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<TestChart {...props} tabSelected={6} organizationList={dummyJson} t={t} />
			{/* <Organizations {...props} tabSelected={2} handleMenuClick={() => {}} openAddTeamDrawer={false} /> */}
		</>
	);
};
