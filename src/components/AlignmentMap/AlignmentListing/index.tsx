import { Box } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { getQuarterStartEnd, getUserDetails } from '../../../config/utils';
import CompactViewOKRMap from '../CompactViewOKRMap';
import RelaxedMap from '../RelaxedMap';
import PeopleMap from '../PeopleMap';
import CompactViewPeopleMap from '../CompactViewPeopleMap';
import { Enums } from '../../../config/enums';
import TeamMap from '../TeamMap';
import { getLocalStorageItem } from '../../../services/StorageService';

export const AlignmentListing: React.FC<any> = (props) => {
	const { tabFilter, tabValue, handleDeleteOkr, alignResult, alignTeamResult } = props;
	const userDetail = getUserDetails();
	const [showEditLoader, setShowEditLoader] = useState<any>({ status: '', id: 0 });

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;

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

	useEffect(() => {
		if (tabValue === 1) {
			fetchTeamsAlignmentMap();
		}
	}, [tabValue]);

	const fetchTeamsAlignmentMap = () => {
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		props.fetchTeamsAlignmentMap(data);
	};
	return (
		<Fragment>
			<Box className='tabpanel-inner'>
				{tabValue === 0 ? (
					<Fragment>
						{tabFilter === 'relaxed' ? (
							<Box className='relaxed-tab'>
								{alignResult && alignResult.length > 0 ? (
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
								) : (
									<Fragment>No Data Found</Fragment>
								)}
							</Box>
						) : tabValue === 1 ? (
							<Box className='team-relaxed-tab'>
								{alignTeamResult && alignTeamResult.length <= 0 ? (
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
								) : (
									<Fragment>No Data Found</Fragment>
								)}
							</Box>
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
					</Fragment>
				) : tabValue === 1 ? (
					<Fragment>
						{tabValue === 0 ? (
							<Box className='compact-tab'>
								{alignResult && alignResult.length > 0 ? (
									<CompactViewOKRMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										handleDeleteOkr={handleDeleteOkr}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : (
									<Fragment>No Data Found</Fragment>
								)}
							</Box>
						) : tabFilter === 'compact' ? (
							<Box className='compact-tab'>Team compact tab</Box>
						) : (
							<></>
						)}
					</Fragment>
				) : tabFilter === 'ultracompact' ? (
					<Box className='ultraCompact-tab'>Ultra Compact</Box>
				) : tabFilter === 'peoplerelaxed' ? (
					<Box className='people-relexed-tab'>
						{alignResult && alignResult.length > 0 ? (
							<PeopleMap
								{...props}
								userDetail={userDetail}
								tabValue={tabValue}
								tabFilter={tabFilter}
								updateProgress={updateProgress}
								showEditLoader={showEditLoader}
							/>
						) : (
							<Fragment>No Data Found</Fragment>
						)}
					</Box>
				) : tabFilter === 'peoplecompact' ? (
					<Box className='people-compact-tab'>
						{alignResult && alignResult.length > 0 ? (
							<CompactViewPeopleMap
								{...props}
								userDetail={userDetail}
								tabValue={tabValue}
								tabFilter={tabFilter}
								updateProgress={updateProgress}
								showEditLoader={showEditLoader}
							/>
						) : (
							<Fragment>No Data Found</Fragment>
						)}
					</Box>
				) : tabFilter === 'peopleultracompact' ? (
					<Box className='people-ultracompact-tab'>people ultra compact view</Box>
				) : (
					<Box>tab 2</Box>
				)}
			</Box>
		</Fragment>
	);
};
