import { Box } from '@material-ui/core';
import React, { Fragment} from 'react';
import RelaxedMap from '../RelaxedMap';

export const AlignmentListing: React.FC<any> = (props) => {
	const {tabFilter,tabValue ,handleDeleteOkr} = props;
	return (
		<Fragment>
			<Box className='tabpanel-inner'>
				{tabFilter === 'relaxed' ? (
					<Box className='relaxed-tab'>
						<RelaxedMap {...props} tabValue={tabValue} tabFilter={tabFilter} handleDeleteOkr={handleDeleteOkr} />
					</Box>
				) : tabFilter === 'compact' ? (
					<Box className='compact-tab'>compact</Box>
				) : tabFilter === 'ultracompact' ? (
					<Box className='ultraCompact-tab'>Ultra Compact</Box>
				) : (
					<></>
				)}
			</Box>
		</Fragment>
	);
};
