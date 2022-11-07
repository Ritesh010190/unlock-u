import React, { useEffect, useState } from 'react';
import { HOME, TEAM_VIEW } from '../../../config/app-url';
import { setLocalStorageItem } from '../../../services/StorageService';
import { OrgChartWrapper } from '../../Admin/d3OrgChart/OrgChartWrapper';
import Organizations from '../../Admin/Organizations';

const OrganisationChart: React.FC<any> = (props) => {
	// const [loader, showLoader] = useState<boolean>(false);
	// const [tabSelected, setTabSelected] = useState<number>(0);

	// useEffect(() => {
	// 	setTabSelected(2); // default as we are calling org component from admin
	// }, [setTabSelected]);

	// const handleMenuClick = () => {
	// 	showLoader(true);
	// };

	// return (
	// 	<Organizations
	// 		{...props}
	// 		tabSelected={tabSelected}
	// 		handleMenuClick={handleMenuClick}
	// 		showLoader={showLoader}
	// 		isOrgChart={true}
	// 	/>
	// );

	const [modelProps, setModelProps] = useState<any>({});

	const handleViewOrganization = (e: any, currentOrg: any) => {
		let selectedOrg = { ...currentOrg };
		delete selectedOrg['parent'];
		setModelProps({ ...modelProps, anchorEl: null, open: false });

		//Set current organisation
		setLocalStorageItem('currentOrganisation', JSON.stringify(selectedOrg));
		// setting redirect url for dashboard teamsOkr tab
		setLocalStorageItem(
			'backUrl',
			JSON.stringify({
				url: HOME,
				tabToOpen: 'orgChart',
			})
		);
		props.resetOkr();
		props.history.push(TEAM_VIEW);
	};

	return (
		<OrgChartWrapper {...props} tabSelected={2} isOrgChart={true} handleViewOrganization={handleViewOrganization} />
	);
};

export default OrganisationChart;
