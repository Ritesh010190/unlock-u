/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment } from 'react';
import { Typography } from '@material-ui/core';
import OrganizationList from './OrganizationList';
import CreateOrganization from './CreateOrganization';
import CreateChild from './CreateChild';
import { AddUser } from '../Users/AddUser';
import '../../../styles/organization.scss';
import { OrgnizationImage } from '../../../config/svg/OrganizationSvg';

export default function Organizations(props) {
	const [drawerProps, setDrawerProps] = useState({ type: '', header: '' });

	const openDrawer = (type, header, currentItem) => {
		setDrawerProps({ createType: type, header, currentItem });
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
	/* ==== Add Users ==== */

	return (
		<Fragment>
			<div className='welcome-content'>
				<div align='center'>
					<OrgnizationImage />
					<Typography variant='h2'>Itaque earum rerum hic tenetur a sapiente delectus, <br />ut aut reiciendis voluptatibus maiores alias.</Typography>
					<Typography>Aut perferendis doloribus asperiores repellat.</Typography>
				</div>
			</div>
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
			{drawerProps.createType === 'addUser' && (
				<AddUser
					handleDrawerClose={closeDrawer}
					openDrawer={openDrawer}
					{...drawerProps}
					organizationList={organizationList}
					roleList={props.listMasterDataResult.roleMasterDetails}
					{...props}
				/>
			)}
		</Fragment>
	);
}
