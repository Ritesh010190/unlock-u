import { Box } from '@material-ui/core';
import React, { Fragment, useState } from 'react';
import { getUserDetails } from '../../../config/utils';
import CompactViewOKRMap from '../CompactViewOKRMap';
import RelaxedMap from '../RelaxedMap';
import PeopleMap from '../PeopleMap';
import CompactViewPeopleMap from '../CompactViewPeopleMap';
import { Enums } from '../../../config/enums';
import TeamMap from '../TeamMap';

export const AlignmentListing: React.FC<any> = (props) => {
	const { tabFilter, tabValue, handleDeleteOkr } = props;
	const userDetail = getUserDetails();
	const [showEditLoader, setShowEditLoader] = useState<any>({ status: '', id: 0 });

	const updateProgress = async (goalKeyId: number, assignmentTypeId: number, value: number, year: number) => {
		setShowEditLoader({ status: 'pending', id: goalKeyId });
		const data = { goalKeyId: goalKeyId, currentValue: value, year: year };
		const resp = await props.updateKrProgressValue(data);
		if (resp && resp.data.status === Enums.STATUS_SUCCESS) {
			props.getAlignmentData();
		} else {
			setShowEditLoader({ status: '', id: 0 });
		}
	};
	return (
		<Fragment>
			<Box className='tabpanel-inner'>
				{tabFilter === 'relaxed' ? (
					<Fragment>
						{tabValue === 0 ? (
							<Box className='relaxed-tab'>
								<RelaxedMap
									{...props}
									userDetail={userDetail}
									tabValue={tabValue}
									tabFilter={tabFilter}
									handleDeleteOkr={handleDeleteOkr}
									setOpenDrawer={props.setOpenDrawer}
									setModalProps={props.setModalProps}
									updateProgress={updateProgress}
									showEditLoader={showEditLoader}
								/>
							</Box>
						) : tabValue === 1 ? (
							<Box className='team-relaxed-tab'>
								<TeamMap
									{...props}
									userDetail={userDetail}
									tabValue={tabValue}
									tabFilter={tabFilter}
									handleDeleteOkr={handleDeleteOkr}
									setOpenDrawer={props.setOpenDrawer}
									setModalProps={props.setModalProps}
									updateProgress={updateProgress}
									showEditLoader={showEditLoader}
								/>
							</Box>
						) : (
							<></>
						)}
					</Fragment>
				) : tabFilter === 'compact' ? (
					<Fragment>
						{tabValue === 0 ? (
							<Box className='compact-tab'>
								<CompactViewOKRMap
									{...props}
									userDetail={userDetail}
									tabValue={tabValue}
									tabFilter={tabFilter}
									handleDeleteOkr={handleDeleteOkr}
									updateProgress={updateProgress}
									showEditLoader={showEditLoader}
								/>
							</Box>
						) : tabValue === 1 ? (
							<Box className='compact-tab'> team compact tab</Box>
						) : (
							<></>
						)}
					</Fragment>
				) : tabFilter === 'ultracompact' ? (
					<Box className='ultraCompact-tab'>Ultra Compact</Box>
				) : tabFilter === 'peoplerelaxed' ? (
					<Box className='people-relexed-tab'>
						<PeopleMap
							{...props}
							userDetail={userDetail}
							tabValue={tabValue}
							tabFilter={tabFilter}
							updateProgress={updateProgress}
							showEditLoader={showEditLoader}
						/>
					</Box>
				) : tabFilter === 'peoplecompact' ? (
					<Box className='people-compact-tab'>
						<CompactViewPeopleMap
							{...props}
							userDetail={userDetail}
							tabValue={tabValue}
							tabFilter={tabFilter}
							updateProgress={updateProgress}
							showEditLoader={showEditLoader}
						/>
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
