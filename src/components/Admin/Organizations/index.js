/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment } from 'react';
import { Typography } from '@material-ui/core';
import OrganizationList from './OrganizationList';
import '../../../styles/organization.scss';

export default function Organizations(props) {
	/* ==== Add Users ====*/
	useEffect(() => {
		props.getMasterData();
		fetchOrganization();
	}, [props.history.location]);

	const [organizationList, setOrganizationList] = useState({});
	const fetchOrganization = () => {
		props.getOrgList().then((response) => {
			if (response.status === 200) {
				if (response.data && response.data.entityList) {
					setOrganizationList(response.data.entityList);
				}
			}
		});
	};
	/*===== fetch Designation =========*/
	const [designationList, setDesignationList] = useState(['']);
	const fetchDesignation = async (e) => {
		const { target } = e;
		let resp = await props.getDesignation(`designation=${target.value}`);
		if (resp.data.status === 200) {
			setDesignationList(resp.data.entityList);
		}
	};
	/*===== fetch Designation End ======*/
	/* ==== Add Users ==== */

	return (
		<Fragment>
			<OrganizationList
				organizationList={organizationList}
				fetchDesignation={fetchDesignation}
				designationList={designationList}
				{...props}
			/>

			<div className='scroll-drag-info'>
				<Typography variant='body2'>Scroll to zoom In/Out</Typography>
				<Typography variant='body2'>Drag to move view Left/Right</Typography>
			</div>
		</Fragment>
	);
}
