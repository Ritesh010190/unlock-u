// import * as React from 'react';
import React, { useState, useEffect, Fragment } from 'react';
import { Box, Typography, List, ListItem, TextField } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { SettingsIcon } from '../../config/svg/MyGoalSvg';
import { DeleteIcon } from '../../config/svg/CommonSvg';
import { UserAvatarGroup } from './UserAvatarGroup';
import SkeletonAvatar from './SkeletonAvatar';
import DatePicker from './DatePicker';
import { getDueDays, getMinDate, getMonthDate } from '../../config/utils';
import { OkrProgressBar } from '../OkrAction/OkrProgressBar';
import ReactDateRangePicker from './ReactDateRangePicker';
import { Enums } from '../../config/enums';

const AddNewKr: React.FC<any> = (props: any) => {
	const {
		okrMasterData,
		okr,
		newKeyList,
		handleKRFocus,
		handleKRBlur,
		handleUserClickOnCard,
		handleNewKeyResultChange,
		checkMandatoryFieldforKR,
		showGoalAndKrAttribute,
		isAddClicked,
		finalSubmitted,
		deleteNewKeyResult,
		krFocus,
		loginUserAvatar,
		checkIfOkrList,
		userDetail,
		checkTeamIdAndCreatedBy,
		checkCanAddKr,
		setModalPropsOKR,
		updateProgress,
		t,
		showEditLoader,
		currentUser,
		showArchiveList,
		listOkrResult,
		enqueueSnackbar,
		setNewKeyList,
		selectedDateRangeNewKR,
		setSelectedDateRangeNewKR,
		currentCycleEndDate,
		dueDaysDiffOkr,
		allCycleDetails,
	} = props;

	const [dueDaysDiff, setDueDaysDiff] = useState<any>(dueDaysDiffOkr || 0);

	useEffect(() => {
		const startDateValue = getMinDate(okr.startDate);
		const endDateValue = okr.endDate;
		updateDueDays(startDateValue, endDateValue, 'range');
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const updateDueDays = (startDt: any, endDt: any, rangeSelectionType: String) => {
		if (rangeSelectionType === 'range') {
			const diffInDays = getDueDays(startDt, endDt);
			setDueDaysDiff(diffInDays);
		}
	};

	return (
		<>
			{newKeyList &&
				newKeyList.length > 0 &&
				newKeyList.map((item: any) => (
					<Box className=''>
						<Box
							className='my-obj-listing-content kr-listing-content orphen-kr-content'
							key={`newly_added_key_${item.id}`}
							onClick={(e) => handleUserClickOnCard(e)}
						>
							<Box className='my-obj-listing-inner'>
								<List component='ul'>
									<ListItem className='okr-col1'>
										<Box
											className='add-kr-textfield'
											key={`newly_added_key_${item.id}`}
											onClick={handleUserClickOnCard}
										>
											<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
												<TextField
													value={item.keyDescription}
													className='add-kr'
													multiline
													rows={2}
													placeholder={t('addKeyRes')}
													InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
													onChange={(e: any) => handleNewKeyResultChange(e.target.value, 'keyDescription', item)}
													error={isAddClicked && !Boolean(item.keyDescription)}
													autoFocus
													onFocus={handleKRFocus}
													onBlur={handleKRBlur}
												/>
											</Box>
											{item.keyDescription && item.keyDescription.trim() !== '' && (
												<Box className='okr-field-actions'>
													<OKRButton
														title={t('KrAttributeText')}
														className={
															!checkMandatoryFieldforKR(item) && finalSubmitted
																? 'settings-btn settings-btn-error'
																: 'settings-btn'
														}
														handleClick={(e: any) => {
															props.updateCalloutPanel && props.updateCalloutPanel('');
															setTimeout(() => {
																props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
															}, 500);

															showGoalAndKrAttribute(e, okr, item, 2, 1, setNewKeyList);
															removeLocalStorageItem('showCallouts');
														}}
														icon={<SettingsIcon />}
													/>

													<OKRButton
														title={t('delete')}
														handleClick={() => deleteNewKeyResult(okr, item)}
														className='delete-btn'
														icon={<DeleteIcon />}
													/>
												</Box>
											)}
										</Box>
									</ListItem>

									{(item.keyDescription && item.keyDescription.trim() !== '') || krFocus ? (
										<React.Fragment>
											<ListItem className='okr-col2 contributors newKrList'>
												<Box className='okr-col2'>
													<Box className='contributors-avatar-group'>
														<UserAvatarGroup
															{...props}
															contributorDetails={item?.contributors}
															avatarClassName=''
															isButtonVisible={false}
															max={3}
															handleAddUserClick={() => {}}
															loginUserAvatar={
																okr?.isCoach === true
																	? {
																			firstName: okr?.ownerFirstName,
																			lastName: okr?.ownerLastName,
																			imagePath: okr?.ownerImagePath,
																			employeeId: okr?.employeeId,
																	  }
																	: loginUserAvatar
															}
															currentUser={false}
															contributorDetailsType={true}
														/>
														{item?.contributors.length <= 0 && <SkeletonAvatar />}
													</Box>
												</Box>
											</ListItem>

											<ListItem className='okr-col3 newKrList'>
												<Box className='set-timeline-area'>
													<Box className='calender-date'>
														{checkIfOkrList() &&
														item.keyDescription &&
														item.keyDescription.trim() !== '' &&
														(item?.owner === userDetail?.employeeId ||
															checkTeamIdAndCreatedBy(okr) ||
															checkCanAddKr(okr, item)) ? (
															<ReactDateRangePicker
																type='addNewKRInList'
																currentCycleEndDate={currentCycleEndDate}
																durationCycleDetail={props.durationCycleDetail}
																startDateValue={new Date(item.startDate || new Date())}
																endDateValue={new Date(item.dueDate || new Date())}
																minimumDate={new Date(item.startDate || new Date())}
																maximumDate={new Date(item.dueDate || new Date())}
																handleDateSelection={(
																	range: any,
																	start: any,
																	end: any,
																	selectionType: String,
																	isCycleChanged: Boolean
																) => {
																	if (item.contributors.length > 0) {
																		setModalPropsOKR({
																			open: true,
																			type: 'updateDateForKRNew',
																			message: t('updateKRAttribute'),
																			module: 'user',
																			data: { date: end, okr: item, startDate: start },
																			dateRange: range,
																		});
																	} else {
																		handleNewKeyResultChange(start, 'startDate', item);
																		handleNewKeyResultChange(end, 'dueDate', item);
																		updateDueDays(start, end, 'range');
																		setSelectedDateRangeNewKR(range);
																	}
																	// dateChangeHandler(range, start, end, selectionType);
																}}
																bottomChildComponent={
																	<Typography variant='body2'>{`Due in ${dueDaysDiff} days`}</Typography>
																}
																allCycleDetails={allCycleDetails}
																dueDaysDiff={dueDaysDiff}
																setDueDaysDiff={setDueDaysDiff}
																isCurrentCycle={props.userSelectedCycle.organisationCycleId}
																isCycleVisible={true}
																isCycleDisable={true}
																isEndOfMonthVisible={false}
																numberOfCalendars={Enums.TWO}
																selectedDateRange={selectedDateRangeNewKR}
																setSelectedDateRange={setSelectedDateRangeNewKR}
																selectedCycleDetails={props.userSelectedCycle}
																isDateRangeTextFieldVisible={false}
																isOnlyDueDateVisible={true}
															/>
														) : (
															getMonthDate(item.dueDate)
														)}
													</Box>
													<Typography variant='h6'>{okr.dueCycle ? `${t('cycle')}: ${okr.dueCycle}` : ''}</Typography>
												</Box>
											</ListItem>
											<ListItem className='okr-col4 newKrList'>
												<OkrProgressBar
													{...props}
													parentOkr={okr}
													okr={okr}
													type={'kr'}
													t={t}
													updateProgress={updateProgress}
													showEditLoader={showEditLoader}
													currentUser={currentUser}
													okrMasterData={okrMasterData}
													teamsOkr={props.teamsOkr}
													showArchiveList={showArchiveList}
													newKr={true}
													isScoreLocked={listOkrResult?.isScoreLocked}
													enqueueSnackbar={enqueueSnackbar}
													isAnyDrawerOpened={props.isAnyDrawerOpened}
													appDrawerInfo={props.appDrawerInfo}
												/>
											</ListItem>
										</React.Fragment>
									) : (
										''
									)}
								</List>
							</Box>
						</Box>
					</Box>
				))}
		</>
	);
};

export default AddNewKr;
