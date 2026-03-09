import React from 'react';
import { Badge, Box, Typography } from '@material-ui/core';
import { Skeleton } from '@material-ui/lab';

export const BadgesSkeleton: React.FC<any> = (props) => {
	return (
		<Box className={`recognize-badge-box no-badge-box`}>
			<Box className='recognize-badge-icon'>
				<Skeleton animation={false} variant='circle' width={50} height={50}>
					<Badge
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'right',
						}}
						className={'badge-anchor-bottom'}
					></Badge>
				</Skeleton>
			</Box>
			<Typography variant='h6'>
				<Skeleton animation={false} width='100%' height={10}>
					<Typography>.</Typography>
				</Skeleton>
			</Typography>
			<Typography variant='h6'>
				<Skeleton animation={false} width='80%' height={10}>
					<Typography>.</Typography>
				</Skeleton>
			</Typography>
		</Box>
	);
};
