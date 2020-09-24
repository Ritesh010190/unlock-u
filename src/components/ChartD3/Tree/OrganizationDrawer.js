import React from 'react';
import CreateOrganization from '../../Admin/Organizations/CreateOrganization';
import CreateChild from '../../Admin/Organizations/CreateChild';
import { AddUser } from '../../Admin/Users/AddUser';

export default function OrganizationDrawer({
	drawerProps,
	closeDrawer,
	openDrawer,
	organizationList,
	fetchDesignation,
	listMasterDataResult,
	designationList,
	props,
}) {
	return (
		<div>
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
					roleList={listMasterDataResult?.roleMasterDetails}
					designationList={designationList}
					fetchDesignation={fetchDesignation}
					showBulkUpload={false}
					{...props}
				/>
			)}
		</div>
	);
}
