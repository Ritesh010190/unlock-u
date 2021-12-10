import { Box } from '@material-ui/core';
import React from 'react';
import { AdminListingTabs } from '../AdminListingTabs';
import { CreatePopperMenu } from '../CommonComponent/createPopperMenu';

export const SubHeader: React.FC<any> = (props) => {
	return (
		<Box className='adminsubHeader'>
			<AdminListingTabs {...props} />
			<Box className='adminsubHeader-right'>
				<CreatePopperMenu {...props} />
			</Box>
		</Box>
	);
};
