import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import { Skeleton } from '@material-ui/lab';

export default function LoadSkeleton() {
	return (
		<Box className="no-data-found" display="flex" justifyContent="space-between" mb={2}>
			<div>
				<Skeleton width={20} height={20} animation='false' />
			</div>
			<div>
				<Fragment>
					<Skeleton width={300} animation='false' />
					<Box display="flex" mr={20}>
						<Skeleton width={70} animation='false' />
						<Skeleton width={70} animation='false' />
					</Box>
				</Fragment>
			</div>
			<div>
				<Skeleton width={20} animation='false' />
				<Skeleton width={200} animation='false'>
					<Typography>.</Typography>
				</Skeleton>
			</div>
		</Box>
	);
}
