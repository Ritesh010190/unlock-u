/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect } from 'react';
import OrganizationChart from './OrganizationChart';

export default function OrganizationList(props) {
	const { getOrgList, history, listOrgSuccess, listOrgResult } = props;

	useEffect(() => {
		getOrgList();
	}, [history.location]);

	useEffect(() => {
		if (listOrgSuccess) {
			if (listOrgResult) {
				console.log('props.listOrgResult', props.listOrgResult);
			}
		}
	}, [listOrgSuccess]);

	return (
		<Fragment>
			<OrganizationChart dataSource={listOrgResult} />;
		</Fragment>
	);
}
