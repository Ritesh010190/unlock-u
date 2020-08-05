import React, { useState } from 'react';
import OrgHeader from './OrgHeader';
import OrganizationList from './OrganizationList';
import CreateOrganization from './CreateOrganization';

export default function Organizations(props) {
	const [drawerProps, setDrawerProps] = useState({ type: 0, header: '' });

	const openDrawer = (type, header) => {
		setDrawerProps({ createType: type, header });
	};

	const closeDrawer = () => {
		setDrawerProps({ createType: 0, header: '' });
	};

	return (
		<div className='admin-area'>
			<OrgHeader {...props} drawerProps={drawerProps} openDrawer={openDrawer} />
			<OrganizationList {...props} {...drawerProps} closeSlider={closeDrawer} openDrawer={openDrawer} />
			{drawerProps.createType === 1 && <CreateOrganization {...props} {...drawerProps} closeSlider={closeDrawer} />}
			{drawerProps.createType === 2 && <CreateOrganization {...props} {...drawerProps} closeSlider={closeDrawer} />}
			{drawerProps.createType === 3 && <CreateOrganization {...props} {...drawerProps} closeSlider={closeDrawer} />}
			{drawerProps.createType === 4 && <CreateOrganization {...props} {...drawerProps} closeSlider={closeDrawer} />}
		</div>
	);
}
