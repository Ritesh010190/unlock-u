import React from 'react';
import { Avatar, Box, Typography } from '@material-ui/core';

export const KrContributorList: React.FC<any> = (props) => {
	const { t } = props;

	return (
		<Box>
			<Box
				className='comments-zoom-out'
				style={{ cursor: 'pointer' }}
				onClick={() => {
					console.log('this');
				}}
			>
				<Box display='flex' justifyContent='space-between' alignItems='center' style={{ padding: '.6em' }}>
					<Typography variant='body2'>{'Name'}</Typography>
					<Typography variant='body2'>{'Current/Target'}</Typography>
					<Typography variant='body2'>{'Due Date'}</Typography>
					<Typography variant='body2'>{''}</Typography>
				</Box>
				<Box display='flex' justifyContent='space-between' alignItems='center' style={{ padding: '.6em' }}>
					<Typography variant='body2'>
						<Avatar>{'RT'}</Avatar> Rashmi Tiwari
					</Typography>
					<Typography variant='body2'>{'#050'}</Typography>
					<Typography variant='body2'>{'Mar 31'}</Typography>
					<Typography variant='body2'>{'Accepted'}</Typography>
				</Box>
			</Box>
		</Box>
	);
};
