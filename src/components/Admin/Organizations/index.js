/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment } from 'react';
import OrganizationList from './OrganizationList';
import CreateOrganization from './CreateOrganization';
import CreateChild from './CreateChild';
import { AddUser } from '../Users/AddUser';
import '../../../styles/organization.scss';
import { Typography } from '@material-ui/core';

export default function Organizations(props) {
	const [drawerProps, setDrawerProps] = useState({ type: '', header: '' });

	const openDrawer = (type, header, currentItem) => {
		setTimeout(() => { 
			setDrawerProps({ createType: type, header, currentItem });
		}, 2000);
	};

	const closeDrawer = () => {
		setDrawerProps({ createType: '', header: '', callApi: true });
	};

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
				{...props}
				setDrawerProps={setDrawerProps}
				{...drawerProps}
				closeSlider={closeDrawer}
				openDrawer={openDrawer}
			/>
			{(drawerProps.createType === 'addOrg' ||
				drawerProps.createType === 'addParent' ||
				drawerProps.createType === 'editOrg') && (
				<CreateOrganization {...props} {...drawerProps} closeSlider={closeDrawer} />
			)}
			{drawerProps.createType === 'addChild' && <CreateChild {...props} {...drawerProps} closeSlider={closeDrawer} />}
			{drawerProps.createType === 'editChild' && <CreateChild {...props} {...drawerProps} closeSlider={closeDrawer} />}

			{drawerProps.createType === 'addUser' && (
				<AddUser
					handleDrawerClose={closeDrawer}
					openDrawer={openDrawer}
					{...drawerProps}
					organizationList={organizationList}
					roleList={props.listMasterDataResult.roleMasterDetails}
					designationList={designationList}
					fetchDesignation={fetchDesignation}
					showBulkUpload={false}
					{...props}
				/>
			)}
			<div className='scroll-drag-info'>
				<Typography variant='body2'>Scroll to zoom In/Out</Typography>
				<Typography variant='body2'>Drag to move view Left/Right</Typography>
			</div>
		</Fragment>
	);
}
