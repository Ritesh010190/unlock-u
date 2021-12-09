import { Box } from '@material-ui/core';
import React from 'react';
import { AdminListingTabs } from '../AdminListingTabs';

export const SubHeader: React.FC<any> = (props) => {
	return (
		<Box className='adminsubHeader'>
			<AdminListingTabs {...props} />
		</Box>
	);
};
