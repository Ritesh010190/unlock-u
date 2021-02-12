import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import './style.scss';

export const OkrProgressBar: React.FC<any> = (props) => {
	return (
		<Fragment>
			<Box className='obj-progress'>
				<Typography>60%</Typography>
				<Typography variant='body2'>Updated 2 weeks ago</Typography>
			</Box>
		</Fragment>
	);
};
