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
					fetchOrgCompleted(response.data);
					const data = [...response.data];
					const result = toTree(data);
					setOrgData(result[0]);
				} else {
					fetchOrgFailed('error');
				}
			})
			.catch((error) => {
				fetchOrgFailed(error);
			});
	}, [history.location]);

	// useEffect(() => {
	// 	if (listOrgResult && listOrgResult.length > 0) {

	// 		setOrgData(props.listOrgResult);
	// 	}
	// }, [listOrgResult]);

	return (
		<Fragment>
			<OrganizationChart dataSource={orgData} />;
		</Fragment>
	);
}
