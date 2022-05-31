import * as React from 'react';
import { Box, Typography, List, ListItem, TextField } from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { removeLocalStorageItem } from '../../services/StorageService';
import { SettingsIcon } from '../../config/svg/MyGoalSvg';
import { DeleteIcon } from '../../config/svg/CommonSvg';
import { UserAvatarGroup } from './UserAvatarGroup';
import SkeletonAvatar from './SkeletonAvatar';
import DatePicker from './DatePicker';
import { getMonthDate } from '../../config/utils';
import { OkrProgressBar } from '../OkrAction/OkrProgressBar';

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
	} = props;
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
												<Box className='date-settings'>
													<Box className='calender-date'>
														{checkIfOkrList() &&
														item.keyDescription &&
														item.keyDescription.trim() !== '' &&
														(item?.owner === userDetail?.employeeId ||
															checkTeamIdAndCreatedBy(okr) ||
															checkCanAddKr(okr, item)) ? (
															<DatePicker
																DialogProps={{
																	className: 'calender-popup',
																}}
																//dialogClassName='calender-popup'
																id={'kr-due-date'}
																value={item.dueDate}
																handleDateChange={(date: any) => {
																	if (item.contributors.length > 0) {
																		setModalPropsOKR({
																			open: true,
																			type: 'updateDateForKRNew',
																			message: t('updateKRAttribute'),
																			module: 'user',
																			data: { date: date, okr: item },
																		});
																	} else {
																		handleNewKeyResultChange(date, 'dueDate', item);
																	}
																}}
																name={''}
																showLabel={true}
																minDate={new Date(item.startDate || new Date())}
																maxDate={new Date(item.dueDate || new Date())}
																error={''}
																helperText={''}
																format='MMM d'
																disableToolbar={false}
																durationCycleDetail={props.durationCycleDetail}
																handleEndOfMonthDateSelection={(details: any) => {}}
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
