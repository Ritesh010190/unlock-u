/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect, useState } from 'react';
import OrganizationChart from './OrganizationChart';
import { toTree } from '../../../config/utils';

export default function OrganizationList(props) {
	const { getOrgList, history, fetchOrgCompleted, fetchOrgFailed } = props;
	const [orgData, setOrgData] = useState([]);

	useEffect(() => {
		getOrgList()
			.then((response) => {
				if (response.status === 200) {
					if (response.data && response.data.entityList) {
						fetchOrgCompleted(response.data.entityList);
						const data = [...response.data.entityList];
						const result = toTree(data);
						console.log(result);
						setOrgData(result);
					} else {
						fetchOrgFailed('error');
					}
				} else {
				}
			})
			.catch((error) => {
				fetchOrgFailed(error);
			});
	}, [history.location]);

	return (
		<Fragment>
			<OrganizationChart dataSource={orgData} closeSlider={props.closeDrawer} openDrawer={props.openDrawer} />;
		</Fragment>
	);
}
