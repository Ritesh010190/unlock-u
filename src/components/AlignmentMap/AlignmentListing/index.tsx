import { Box } from '@material-ui/core';
import React, { Fragment } from 'react';
import { getUserDetails } from '../../../config/utils';
import CompactViewOKRMap from '../CompactViewOKRMap';
import RelaxedMap from '../RelaxedMap';
import PeopleMap from '../PeopleMap';
import CompactViewPeopleMap from '../CompactViewPeopleMap';

export const AlignmentListing: React.FC<any> = (props) => {
	const { tabFilter, tabValue, handleDeleteOkr } = props;
	const userDetail = getUserDetails();
	return (
		<Fragment>
			<Box className='tabpanel-inner'>
				{tabFilter === 'relaxed' ? (
					<Box className='relaxed-tab'>
						<RelaxedMap
							{...props}
							userDetail={userDetail}
							tabValue={tabValue}
							tabFilter={tabFilter}
							handleDeleteOkr={handleDeleteOkr}
							setOpenDrawer={props.setOpenDrawer}
							setModalProps={props.setModalProps}
						/>
					</Box>
				) : tabFilter === 'compact' ? (
					<Box className='compact-tab'>
						<CompactViewOKRMap
							{...props}
							userDetail={userDetail}
							tabValue={tabValue}
							tabFilter={tabFilter}
							handleDeleteOkr={handleDeleteOkr}
						/>
					</Box>
				) : tabFilter === 'ultracompact' ? (
					<Box className='ultraCompact-tab'>Ultra Compact</Box>
				) : tabFilter === 'peoplerelaxed' ? (
					<Box className='people-relexed-tab'>
						<PeopleMap {...props} userDetail={userDetail} tabValue={tabValue} tabFilter={tabFilter} />
					</Box>
				) : tabFilter === 'peoplecompact' ? (
					<Box className='people-compact-tab'>
						<CompactViewPeopleMap {...props} userDetail={userDetail} tabValue={tabValue} tabFilter={tabFilter} />
					</Box>
				) : tabFilter === 'peopleultracompact' ? (
					<Box className='people-ultracompact-tab'>people ultra compact view</Box>
				) : (
					<></>
				)}
			</Box>
		</Fragment>
	);
};
