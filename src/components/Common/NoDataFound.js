import React from 'react';
import { Skeleton } from '@material-ui/lab';

export default function NoDataFound() {
	return (
		<div>
			<Skeleton height={100} />
			NO Data Found
		</div>
	);
}
