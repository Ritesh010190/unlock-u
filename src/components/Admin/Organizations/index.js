import React, { useState } from 'react';
import OrgHeader from './OrgHeader';
import OrganizationList from './OrganizationList';
import CreateOrganization from './CreateOrganization';
import CreateChild from './CreateChild';
import { AddUser } from '../Users/AddUser';
import '../../../styles/organization.scss';

export default function Organizations(props) {
	const [drawerProps, setDrawerProps] = useState({ type: '', header: '' });

	const openDrawer = (type, header, currentItem) => {
		setDrawerProps({ createType: type, header, currentItem });
	};

	const closeDrawer = () => {
		setDrawerProps({ createType: '', header: '', callApi: true });
	};

	return (
		<div className='admin-area'>
			<OrgHeader {...props} drawerProps={drawerProps} openDrawer={openDrawer} />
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
				<AddUser fetchUsers={props.fetchUsers} handleDrawerClose={closeDrawer} openDrawer={openDrawer} {...props} />
			)}
		</div>
	);
}
