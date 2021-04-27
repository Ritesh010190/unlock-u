import { Box } from '@material-ui/core';
import React, { Fragment } from 'react';
import CompactViewOKRMap from '../CompactViewOKRMap';
import RelaxedMap from '../RelaxedMap';
import PeopleMap from '../PeopleMap';

export const AlignmentListing: React.FC<any> = (props) => {
	const { tabFilter, tabValue, handleDeleteOkr } = props;
	return (
		<Fragment>
			<Box className='tabpanel-inner'>
				{tabFilter === 'relaxed' ? (
					<Box className='relaxed-tab'>
						<RelaxedMap {...props} tabValue={tabValue} tabFilter={tabFilter} handleDeleteOkr={handleDeleteOkr} />
					</Box>
				) : tabFilter === 'compact' ? (
					<Box className='compact-tab'>
						<CompactViewOKRMap {...props} tabValue={tabValue} tabFilter={tabFilter} handleDeleteOkr={handleDeleteOkr} />
					</Box>
				) : tabFilter === 'ultracompact' ? (
					<Box className='ultraCompact-tab'>Ultra Compact</Box>
				) : tabFilter === 'peopleView' ? (
					<Box className='ultraCompact-tab'>
						<PeopleMap {...props} />
					</Box>
				) : (
					<></>
				)}
			</Box>
		</Fragment>
	);
};
