import React from 'react';
import { Skeleton } from '@material-ui/lab';

export default function LoadSkeleton() {
	return (
		<div>
			<Skeleton height={100} />
			<Skeleton animation={false} height={100} />
			<Skeleton animation='wave' height={100} />
		</div>
	);
}
