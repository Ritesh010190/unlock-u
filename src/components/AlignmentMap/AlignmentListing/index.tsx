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
import UltraCompactViewOKRMap from '../UltraCompactViewOKRMap';
import PeopleUltraCompactCard from './PeopleUltraCompactCard';
import UltraCompactViewPeopleMap from '../UltraCompactViewPeopleMap';

export const AlignmentListing: React.FC<any> = (props) => {
	const {
		tabFilter,
		tabValue,
		handleDeleteOkr,
		alignResult,
		alignStatus,
		teamResult,
		teamStatus,
		peopleResult,
		peopleStatus,
	} = props;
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
		if (tabValue === 0 && tabFilter === 'peoplerelaxed') {
			getPeopleData();
		} else if (tabValue === 1) {
			fetchTeamsAlignmentMap();
		}
	}, [tabValue, tabFilter]);

	const getPeopleData = () => {
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		props.getPeopleMapList(data);
	};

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
								{alignStatus === 'success' && alignResult && alignResult.length > 0 ? (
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
								) : alignStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : alignStatus === 'success' ? (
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
								) : (
									<></>
								)}
							</Box>
						) : tabFilter === 'compact' ? (
							<Box className='compact-tab'>
								{alignStatus === 'success' && alignResult && alignResult.length > 0 ? (
									<CompactViewOKRMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										handleDeleteOkr={handleDeleteOkr}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : alignStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : alignStatus === 'success' ? (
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
								) : (
									<></>
								)}
							</Box>
						) : tabFilter === 'ultracompact' ? (
							<Box className='ultraCompact-tab'>
								{alignStatus === 'success' && alignResult && alignResult.length > 0 ? (
									<UltraCompactViewOKRMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										handleDeleteOkr={handleDeleteOkr}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : alignStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : alignStatus === 'success' ? (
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
								) : (
									<></>
								)}
							</Box>
						) : tabFilter === 'peoplerelaxed' ? (
							<Box className='people-relexed-tab'>
								{peopleStatus === 'success' && peopleResult && peopleResult.length > 0 ? (
									<PeopleMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : peopleStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : peopleStatus === 'success' ? (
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
								) : (
									<></>
								)}
							</Box>
						) : tabFilter === 'peoplecompact' ? (
							<Box className='people-compact-tab'>
								{peopleStatus === 'success' && peopleResult && peopleResult.length > 0 ? (
									<CompactViewPeopleMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : peopleStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : peopleStatus === 'success' ? (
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
								) : (
									<></>
								)}
							</Box>
						) : tabFilter === 'peopleultracompact' ? (
							<Box className='people-ultracompact-tab'>
								{peopleStatus === 'success' && peopleResult && peopleResult.length > 0 ? (
									<UltraCompactViewPeopleMap
										{...props}
										userDetail={userDetail}
										tabValue={tabValue}
										tabFilter={tabFilter}
										updateProgress={updateProgress}
										showEditLoader={showEditLoader}
									/>
								) : peopleStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : peopleStatus === 'success' ? (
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
								) : (
									<></>
								)}
							</Box>
						) : (
							<></>
						)}
					</Fragment>
				) : tabValue === 1 ? (
					<Fragment>
						{tabFilter === 'relaxed' ? (
							<Box className='relaxed-tab'>
								{teamStatus === 'success' && teamResult && teamResult.length > 0 ? (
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
								) : teamStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : teamStatus === 'success' ? (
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
								) : (
									<></>
								)}
							</Box>
						) : tabFilter === 'compact' ? (
							<Box className='compact-tab'>
								{teamStatus === 'success' && teamResult && teamResult.length > 0 ? (
									<Box>Team compact tab</Box>
								) : teamStatus === 'pending' ? (
									<Box className='welcome-content'>
										<Box textAlign='center'>
											<Typography>Loading...</Typography>
										</Box>
									</Box>
								) : teamStatus === 'success' ? (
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
								) : (
									<></>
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
