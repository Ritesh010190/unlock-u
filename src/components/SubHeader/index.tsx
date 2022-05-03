import React from 'react';
import { Box } from '@material-ui/core';
import { checkPermission } from '../../config/rolePermission';

export const SubHeader: React.FC<any> = (props) => {
	const { getPermissionResult } = props;
	return (
		<Box className='page-subheader'>
			<Box className='page-subheader-inner'></Box>
			<Box className='page-subheader-right'></Box>
		</Box>
	);
};
