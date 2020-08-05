import React, { useState } from 'react';
import OrgHeader from './OrgHeader';
import OrganizationList from './OrganizationList';
import CreateOrganization from './CreateOrganization';

export default function Organizations(props) {
	const [drawerProps, setDrawerProps] = useState({ type: 0, header: '' });

	const openDrawer = (type, header) => {
		if (type === 1) {
			setDrawerProps({ createType: 1, header });
		}
	};

	const closeSlider = () => {
		setDrawerProps({ createType: 0, header: '' });
	};

	return (
		<div className='admin-area'>
			<OrgHeader {...props} drawerProps={drawerProps} openDrawer={openDrawer} />
			<OrganizationList {...props} />
			{drawerProps.createType === 1 && <CreateOrganization {...props} {...drawerProps} closeSlider={closeSlider} />}
		</div>
	);
}
