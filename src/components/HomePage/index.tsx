import React from 'react';
import { Box, Typography } from '@material-ui/core';

export const Home: React.FC<any> = (props: any) => {
	return (
		<Box className='page-subheader page-subheader-home'>
			<Box className='page-subheader-inner'>
				<Box className='page-subheader-left'>
					<Box className='page-subheader-title'>
						<Typography variant='h2'>{'Welcome User Name'}</Typography>
					</Box>
				</Box>
				<Box className='page-subheader-right'></Box>
			</Box>
		</Box>
	);
};
