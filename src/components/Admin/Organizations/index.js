import React from 'react';
import OrgHeader from './OrgHeader';

export default function Organizations(props) {
	return (
		<div className='admin-area'>
			<OrgHeader {...props} />
			{/**<OrganizationList {...props} />*/}
		</div>
	);
}
