import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import { Skeleton } from '@material-ui/lab';

export default function LoadSkeleton() {
	return (
		<Box className='no-data-found' display='flex' justifyContent='space-between' mb={2}>
			<div>
				<Skeleton width={20} height={20} />
			</div>
			<div>
				<Fragment>
					<Skeleton width={300} />
					<Box display='flex' mr={20}>
						<Skeleton width={70} />
						<Skeleton width={70} />
					</Box>
				</Fragment>
			</div>
			<div>
				<Skeleton width={20} />
				<Skeleton width={200}>
					<Typography>.</Typography>
				</Skeleton>
			</div>
		</Box>
	);
}
