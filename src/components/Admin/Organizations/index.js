import React from 'react';
import OrgHeader from './OrgHeader';
import OrganizationList from './OrganizationList';

export default function Organizations(props) {
	return (
		<div className='admin-area'>
			<OrgHeader {...props} />
			<OrganizationList {...props} />
		</div>
	);
}
