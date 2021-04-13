import React, { Fragment } from 'react';
import { Typography } from '@material-ui/core';
import RelaxedCard from './RelaxedCard';

export const AlignmentMap: React.FC<any> = (props) => {
	return (
		<Fragment>
			<Typography>Alignment Map</Typography>
			<RelaxedCard />
		</Fragment>
	);
};
