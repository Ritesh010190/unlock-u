import React, { Fragment } from 'react';
import { Box, Chip, List, ListItem, Typography } from '@material-ui/core';
import {
	DragIndicator,
	InfoIcon,
	LinkIcon,
	ContributorIcon,
	AlignedAsContributor,
} from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { OkrFieldActions } from '../OkrFieldAction';
import { getMonthDate, getRandomBackgroundColor, getRandomColor, getUserDetails } from '../../../../config/utils';
import { OkrProgressBar } from '../../../OkrAction/OkrProgressBar';
import { Enums } from '../../../../config/enums';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { OkrPopperMenu } from '../../../OkrAction/OkrPopperMenu';
import { OkrTextEdit } from './OkrTextEdit';
import { ListTooltip } from '../../../OkrAction/ListTooltip';
import { getLocalStorageItem } from '../../../../services/StorageService';
import DeltaKrPopper from '../../../Common/DeltaKrPopper';

export const StandaloneKrList: React.FC<any> = (props) => {
	const {
		provided,
		showActionButton,
		getItemStyle,
		snapshot,
		okr,
		setOpenDrawer,
		handleListAction,
		showGoalAndKrAttribute,
		showEditLoader,
		showAddToObjective,
		handleDeleteOkr,
		updateTextValue,
		handleClickInputAway,
		updateName,
		isLocked,
		t,
		updateProgress,
		handleAddUserClick,
		currentUser,
		handleBecomeAContributorClick,
		okrMasterData,
		highlightGoalId,
		showArchiveList,
	} = props;
	const userDetail: any = getUserDetails();

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		setOpenDrawer({ open, okr, kr, type, KRType });
	};

	const getClass = (goalKeyId: any) => {
		if (getLocalStorageItem('goalType') && getLocalStorageItem('goalType') === '2' && goalKeyId === highlightGoalId) {
			return 'my-obj-listing newly-highlighted-kr';
		} else {
			return 'my-obj-listing';
		}
	};
	return (
		<Box
			ref={provided.innerRef}
			{...provided.draggableProps}
			{...provided.dragHandleProps}
			className={getClass(okr.goalKeyId)}
			key={`okr${okr.goalKeyId}`}
			id={`myGoal${okr.goalKeyId}`}
			onClick={(e) => showActionButton(e, okr)}
			style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
		>
			<Box className='my-obj-listing-content kr-listing-content orphen-kr-content'>
				<Box className='my-obj-listing-inner'>
					<DragIndicator />
					<List component='ul'>
						<ListItem className='okr-col1 okr-drag-wrap'>
							<Box className='okr-objective'>
								{!okr.edit ? (
									<Box className='okr-after-edit'>
										<ListTooltip objName={okr?.keyDescription || ''} description={okr?.keyNotes || ''} />
									</Box>
								) : (
									<Fragment>
										<OkrTextEdit
											updateName={updateName}
											updateTextValue={updateTextValue}
											handleClickInputAway={handleClickInputAway}
											okr={okr}
											goalType={3}
											showEditLoader={showEditLoader}
										/>
									</Fragment>
								)}
							</Box>
							<Box className='okr-keys card-toggle'>
								<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
								{okr.teamName && okr.teamName.length > 0 ? (
									<Box className='teams-chips'>
										<Chip
											style={{
												backgroundColor: getRandomBackgroundColor(okr?.backGroundColorCode),
												color: getRandomColor(okr?.colorCode),
											}}
											label={okr.teamName}
											title={okr.teamName}
										/>
									</Box>
								) : (
									<></>
								)}
								{currentUser && !okr.isContributor ? (
									<Fragment>
										<OKRButton
											className='button-gray-border'
											icon={<ContributorIcon />}
											title={t('becomeAContributor')}
											text={t('becomeAContributor')}
											handleClick={(event: any) => handleBecomeAContributorClick(event, null, okr)}
										/>

										{/*	<Box className='people-action-message-wrap'>
																<Box className='action-message'>
																	<InfoIcon />
																	<Typography variant='body2'>Awaiting response from User</Typography>
																</Box>
																<Box className='action-message'>
																	<CircleCheckIcon />
																	<Typography variant='body2'>Aligned as Contributor</Typography>
																</Box>
																<Box className='action-message'>
																	<Typography variant='body2' className='declined-text'>
																		Declined
																	</Typography>
																</Box>
													</Box>*/}
									</Fragment>
								) : currentUser && okr.isContributor ? (
									<Fragment>
										<OKRButton
											className='button-transparent-border'
											icon={<AlignedAsContributor />}
											title={t('alignedAsContributor')}
											text={t('alignedAsContributor')}
										/>
									</Fragment>
								) : (
									''
								)}
								{!showArchiveList && okr.krStatusId === Enums.KR_STATUS_PENDING && !isLocked && (
									<Box className='action-message-wrap'>
										<Box className='action-message'>
											<InfoIcon />
											<Typography variant='body2'>{t('actionRequired')}</Typography>
										</Box>

										<Box className='orphen-action-btn'>
											<OKRButton
												className='button-accept'
												text={'Accept'}
												handleClick={() =>
													setOpenDrawer({ open: true, okr, kr: {}, type: 'accept', KRType: 'Standalone' })
												}
											/>
											<OKRButton
												className='button-decline'
												text={'Decline'}
												handleClick={() =>
													setOpenDrawer({ open: true, okr, kr: {}, type: 'decline', KRType: 'Standalone' })
												}
											/>
										</Box>
									</Box>
								)}
								{okr.krStatusId === Enums.KR_STATUS_ACCEPTED &&
									!showArchiveList &&
									!isLocked &&
									!currentUser &&
									okr?.goalStatusId !== Enums.THREE &&
									okr.teamId === Enums.ZERO &&
									okr?.employeeId === userDetail?.employeeId && (
										<OkrFieldActions
											handleListAction={handleListAction}
											showGoalAndKrAttribute={showGoalAndKrAttribute}
											showEditLoader={showEditLoader}
											okr={okr}
											type={3}
											showAddToObjective={showAddToObjective}
										/>
									)}
							</Box>
						</ListItem>
						<ListItem className='okr-col2'>
							<UserAvatarGroup
								{...props}
								contributorDetails={
									okr.contributors && okr.contributors.length
										? okr.contributors.filter(
												(item: any) => item.krStatusId === Enums.KR_STATUS_ACCEPTED && !item.isSource
										  )
										: []
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={!isLocked && okr.krStatusId === Enums.KR_STATUS_ACCEPTED ? true : false}
								handleAddUserClick={(event: any) => handleAddUserClick(event, null, okr)}
								max={3}
								loginUserAvatar={
									okr.contributors && okr.contributors.length
										? okr.contributors.find((item: any) => item.isSource)
											? okr.contributors.find((item: any) => item.isSource)
											: okr
										: okr
								}
								currentUser={currentUser}
								contributorDetailsType={true}
							/>
						</ListItem>
						<ListItem className='okr-col3'>
							<Box className='date-settings'>
								<Box className='calender-date'>{getMonthDate(okr.dueDate)}</Box>
								<Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>
							</Box>
						</ListItem>
						<ListItem className='okr-col4'>
							{okr.hasRecent === true &&
								!isLocked &&
								!showArchiveList &&
								!currentUser &&
								okr.contributors.length > 0 &&
								(okr?.owner === userDetail?.employeeId ||
									(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
										okr.teamId !== Enums.ZERO &&
										okr?.createdBy === userDetail?.employeeId) ||
									(okr.goalTypeId !== 1 &&
										okr.myGoalsDetails &&
										okr.krStatusId !== Enums.KR_STATUS_PENDING)) && (
									<DeltaKrPopper {...props} recentContribution={okr.recentContributorData} kr={okr} />
							)}
							<OkrProgressBar
								parentOkr={[]}
								okr={okr}
								type={'kr'}
								t={t}
								updateProgress={updateProgress}
								showEditLoader={showEditLoader}
								currentUser={currentUser}
								okrMasterData={okrMasterData}
							/>
							{!showArchiveList && (
								<OkrPopperMenu
									okr={okr}
									type={3}
									t={t}
									handleDeleteOkr={handleDeleteOkr}
									KRType={'Standalone'}
									handleAcceptDeclineClick={handleAcceptDeclineClick}
									{...props}
									currentUser={currentUser}
								/>
							)}
						</ListItem>
					</List>
				</Box>
			</Box>
		</Box>
	);
};
