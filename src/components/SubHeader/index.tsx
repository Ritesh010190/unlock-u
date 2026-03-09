import React from 'react';
import { Box } from '@material-ui/core';

export const SubHeader: React.FC<any> = (props) => {

	return (
		<Box className='page-subheader'>
			<Box className='page-subheader-inner'></Box>
			<Box className='page-subheader-right'></Box>
		</Box>
	);
};
