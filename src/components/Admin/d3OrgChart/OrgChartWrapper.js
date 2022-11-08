import React, { useState, useEffect } from 'react';
import { Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

// import { toTree } from '../../../config/utils';
import OrganizationChart from './OrganizationChart';
import { setLocalStorageItem } from '../../../services/StorageService';
import { HOME, TEAM_VIEW } from '../../../config/app-url';
// import apiStaticData from './DummyAPIResp.json';

export const OrgChartWrapper = (props) => {
	const { getOrgList, tabSelected, fetchOrgFailed, showLoader, isOrgChart } = props;

	const { t } = useTranslation();

	// const [dataFound, setDataFound] = useState(false);
	const [organizationList, setOrganizationList] = useState([]);
	// const [orgData, setOrgData] = useState([]);

	useEffect(() => {
		if (tabSelected === 2) {
			showLoader(true);
			fetchOrganization();
			// props.getLicenseDetails();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [tabSelected]);

	useEffect(() => {
		if (tabSelected === 2) {
			const myElement = document.getElementById('okr-app');
			myElement.classList.add('org-chart-main');
			return () => {
				myElement.classList.remove('org-chart-main');
			};
		}
	}, [tabSelected]);

	const fetchOrganization = () => {
		// setSearchClear(false);
		getOrgList(isOrgChart)
			.then((response) => {
				if (response.status === 200) {
					showLoader(false);
					if (response.data && response.data.entityList) {
						const orgChartList = response.data.entityList;
						const updatedList =
							orgChartList && orgChartList.length
								? orgChartList.map((rec, index) => {
										rec.id = index + 1;
										return rec;
								  })
								: orgChartList;
						setOrganizationList(updatedList);
						// const data = response.data.entityList;
						// if (data.length === 0) {
						// 	// setDataFound(true);
						// } else {
						// 	// let result = toTree(data, currentItem);
						// 	// setOrgData(result);
						// }
					} else {
						fetchOrgFailed('error');
					}
				} else {
					// setDataFound(true);
					showLoader(false);
				}
			})
			.catch((error) => {
				// setDataFound(true);
				showLoader(false);
				fetchOrgFailed(error);
			});
	};

	return (
		<>
			{organizationList && organizationList.length ? (
				<OrganizationChart {...props} tabSelected={tabSelected} organizationList={organizationList} t={t} />
			) : (
				<></>
			)}
			{organizationList && organizationList.length > 0 && (
				<div className='scroll-drag-info'>
					<Typography variant='body2'>{t('scrollZoomLabel')}</Typography>
					<Typography variant='body2'>{t('dragToMoveView')}</Typography>
				</div>
			)}
		</>
	);
};
