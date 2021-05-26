import React, { Fragment } from 'react';
import { Box } from '@material-ui/core';
import { DirectReportCardDetails } from './DirectReportCardDetails';

export const DirectReportCard: React.FC<any> = (props) => {
	return (
		<Fragment>
			<Box className='okr-tabpanel-actions'>
				<DirectReportCardDetails />
			</Box>
		</Fragment>
	);
};
