import { Box, Typography } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { getQuarterStartEnd, getUserDetails } from '../../../config/utils';
import CompactViewOKRMap from '../CompactViewOKRMap';
import RelaxedMap from '../RelaxedMap';
import PeopleMap from '../PeopleMap';
import CompactViewPeopleMap from '../CompactViewPeopleMap';
import { Enums } from '../../../config/enums';
import TeamMap from '../TeamMap';
import { getLocalStorageItem } from '../../../services/StorageService';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import AlignmentImage from '../../../images/alignment-bg.svg';
import { useTranslation } from 'react-i18next';

export const AlignmentListing: React.FC<any> = (props) => {
	const { tabFilter, tabValue, handleDeleteOkr, alignResult, alignTeamResult, peopleResult } = props;
	const userDetail = getUserDetails();
	const { t } = useTranslation();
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
									<Fragment>
										<Box className='welcome-content'>
											<Box textAlign='center'>
												<AnimatedIcon
													className=''
													width='519'
													type='image/svg+xml'
													alt='WelcomeImage'
													imagePath={AlignmentImage}
												/>
												<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
												<Typography>{t('myGoalNoDataMsg2')}</Typography>
											</Box>
										</Box>
									</Fragment>
								)}
							</Box>
						) : tabFilter === 'compact' ? (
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
									<Fragment>
										<Box className='welcome-content'>
											<Box textAlign='center'>
												<AnimatedIcon
													className=''
													width='519'
													type='image/svg+xml'
													alt='WelcomeImage'
													imagePath={AlignmentImage}
												/>
												<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
												<Typography>{t('myGoalNoDataMsg2')}</Typography>
											</Box>
										</Box>
									</Fragment>
								)}
							</Box>
						) : tabFilter === 'ultracompact' ? (
							<Box className='ultraCompact-tab'>Ultra Compact</Box>
						) : tabFilter === 'peoplerelaxed' ? (
							<Box className='people-relexed-tab'>
								{peopleResult && peopleResult.length > 0 ? (
									<PeopleMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : (
									<Fragment>
										<Box className='welcome-content'>
											<Box textAlign='center'>
												<AnimatedIcon
													className=''
													width='519'
													type='image/svg+xml'
													alt='WelcomeImage'
													imagePath={AlignmentImage}
												/>
												<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
												<Typography>{t('myGoalNoDataMsg2')}</Typography>
											</Box>
										</Box>
									</Fragment>
								)}
							</Box>
						) : tabFilter === 'peoplecompact' ? (
							<Box className='people-compact-tab'>
								{peopleResult && peopleResult.length > 0 ? (
									<CompactViewPeopleMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : (
									<Fragment>
										<Box className='welcome-content'>
											<Box textAlign='center'>
												<AnimatedIcon
													className=''
													width='519'
													type='image/svg+xml'
													alt='WelcomeImage'
													imagePath={AlignmentImage}
												/>
												<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
												<Typography>{t('myGoalNoDataMsg2')}</Typography>
											</Box>
										</Box>
									</Fragment>
								)}
							</Box>
						) : tabFilter === 'peopleultracompact' ? (
							<Box className='people-ultracompact-tab'>people ultra compact view</Box>
						) : (
							<></>
						)}
					</Fragment>
				) : tabValue === 1 ? (
					<Fragment>
						{tabFilter === 'relaxed' ? (
							<Box className='relaxed-tab'>
								{alignTeamResult && alignTeamResult.length > 0 ? (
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
									<Fragment>
										<Box className='welcome-content'>
											<Box textAlign='center'>
												<AnimatedIcon
													className=''
													width='519'
													type='image/svg+xml'
													alt='WelcomeImage'
													imagePath={AlignmentImage}
												/>
												<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
												<Typography>{t('myGoalNoDataMsg2')}</Typography>
											</Box>
										</Box>
									</Fragment>
								)}
							</Box>
						) : tabFilter === 'compact' ? (
							<Box className='compact-tab'>
								{alignTeamResult && alignTeamResult.length > 0 ? (
									<Box>Team compact tab</Box>
								) : (
									<Fragment>
										<Box className='welcome-content'>
											<Box textAlign='center'>
												<AnimatedIcon
													className=''
													width='519'
													type='image/svg+xml'
													alt='WelcomeImage'
													imagePath={AlignmentImage}
												/>
												<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
												<Typography>{t('myGoalNoDataMsg2')}</Typography>
											</Box>
										</Box>
									</Fragment>
								)}
							</Box>
						) : (
							<></>
						)}
					</Fragment>
				) : (
					<Box>tab 2</Box>
				)}
			</Box>
		</Fragment>
	);
};
