import React, { Fragment, useState, useCallback, useEffect } from 'react';
import { Box, Chip, Collapse, List, ListItem, TextField, Typography } from '@material-ui/core';
import {
	DragIndicator,
	DeleteIcon,
	InfoIcon,
	AddIconSvg,
	ContributorIcon,
	LinkIcon,
} from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { OkrFieldActions } from '../OkrFieldAction';
import {
	createUUID,
	getMonthDate,
	getUserDetails,
	getRandomBackgroundColor,
	getRandomColor,
} from '../../../../config/utils';
import { OkrProgressBar } from '../../../OkrAction/OkrProgressBar';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { OkrTextEdit } from './OkrTextEdit';
import { OkrPopperMenu } from '../../../OkrAction/OkrPopperMenu';
import { Enums } from '../../../../config/enums';
import { SaveAsDraft, SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import AlertDialog from '../../../Common/Dialog';
import { ListTooltip } from '../../../OkrAction/ListTooltip';
import { getLocalStorageItem } from '../../../../services/StorageService';

export const ObjectiveList: React.FC<any> = (props) => {
	const {
		provided,
		showActionButton,
		getItemStyle,
		snapshot,
		okr,
		t,
		updateTextValue,
		updateName,
		handleClickInputAway,
		handleListAction,
		showGoalAndKrAttribute,
		showEditLoader,
		handleAddUserClick,
		maxObjectiveId,
		saveChanges,
		handleDeleteOkr,
		setOpenDrawer,
		isLocked,
		updateProgress,
		showArchiveList,
		keyDetailObject,
		goalDetail,
		setGoalDetail,
		showApiMsgs,
		currentUser,
		handleBecomeAContributorClick,
		okrMasterData,
		highlightGoalId,
	} = props;

	const [newKeyList, setNewKeyList] = useState<any>([]);
	const [isAddClicked, setIsAddClicked] = useState<boolean>(false);
	const [krModalProps, setKrModalProps] = useState<any>({
		open: false,
		type: '',
		message: '',
		module: '',
		id: 0,
	});
	const userDetail: any = getUserDetails();

	useEffect(() => {
		const { saved } = goalDetail;
		if (goalDetail && goalDetail.actionType === 'addNewKr' && saved) {
			const detail = goalDetail;
			updateDataBasedOnNewChanges(detail);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [goalDetail]);

	const updateDataBasedOnNewChanges = useCallback(
		(detail: any) => {
			setNewKeyList((prevList: any) => {
				const list = [...prevList];
				const index = list.findIndex((ele: any) => ele.id === detail?.kr?.id);
				list[index] = { ...goalDetail.kr };
				return list;
			});
			setGoalDetail({});
		},
		[goalDetail.kr, setGoalDetail]
	);

	const addNewKeyResult = (e: any, okr: any) => {
		setIsAddClicked(true);
		if (newKeyList.length > 0 && newKeyList.find((item: any) => item.keyDescription && item.keyDescription !== '')) {
			setNewKeyList([...newKeyList, { ...keyDetailObject, id: createUUID(), dueDate: okr.dueDate, isNewKey: false }]);
		} else if (newKeyList.length === 0) {
			setNewKeyList([...newKeyList, { ...keyDetailObject, id: createUUID(), dueDate: okr.dueDate, isNewKey: false }]);
		}
	};

	const handleNewKeyResultChange = useCallback((e: any, okr: any, item: any) => {
		const { value } = e.target;
		setNewKeyList((prevList: any) => {
			const list = [...prevList];
			const index = list.findIndex((ele: any) => ele.id === item.id);
			list[index] = { ...list[index], keyDescription: value };
			return list;
		});
	}, []);

	const deleteNewKeyResult = (okr: any, item: any) => {
		if (item.keyDescription && item.keyDescription.trim() !== '') {
			setKrModalProps({
				open: true,
				type: '',
				message: t('deleteKeyResultConfirmation'),
				module: '',
				id: item.id,
			});
		} else {
			filterKeyList(item.id);
		}
	};

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		setOpenDrawer({ open, okr, kr, type, KRType });
	};

	const filterKeyList = (id: any) => {
		setNewKeyList((prevList: any) => {
			const list = [...prevList];
			return list.filter((ele: any) => ele.id !== id);
		});
	};

	const handleCloseKrModal = (event: any, type: Number) => {
		if (type === 1) {
			filterKeyList(krModalProps.id);
		}
		setKrModalProps({
			open: false,
			type: '',
			message: '',
			module: '',
		});
	};

	const checkNewKrChanges = (event: any, okr: any, saveType: number) => {
		if (newKeyList && newKeyList.length > 0) {
			if (newKeyList.find((ele: any) => ele.keyDescription === '' || ele.keyDescription?.trim() === '')) {
				showApiMsgs(t('Please enter Key Result description'), 'error');
			} else {
				const updatedDetails = { ...okr, myGoalsDetails: [...okr.myGoalsDetails, ...newKeyList] };
				saveChanges(event, updatedDetails, saveType);
				setNewKeyList([]);
				setIsAddClicked(false);
			}
		} else {
			if (okr.goalStatusId === Enums.GOAL_STATUS_ARCHIVE) {
				okr.goalStatusId = Enums.GOAL_STATUS_PUBLIC;
			}
			saveChanges(event, okr, saveType);
			setNewKeyList([]);
			setIsAddClicked(false);
		}
	};

	const expandKeyResult = (e: any, okr: any, expand: any) => {
		setNewKeyList([]);
		setIsAddClicked(false);
		showActionButton(e, okr, expand);
	};

	const expendKeyResult = (goal: any) => {
		if (
			getLocalStorageItem('goalType') &&
			getLocalStorageItem('goalType') === '2' &&
			goal.myGoalsDetails.length > 0 &&
			goal.myGoalsDetails.find((item: any) => item.goalKeyId === highlightGoalId)
		) {
			return true;
		} else {
			return false;
		}
	};

	const getActionRequiredOkr = () => {
		return (
			<Box className='action-message-wrap'>
				<Box className='action-message'>
					<InfoIcon />
					<Typography variant='body2'>Action Required</Typography>
				</Box>
				<Box className='draft-action-message'>
					<InfoIcon />
					<Typography variant='body2' className='drafted-alert'>
						{t('savedAsDraft')}
					</Typography>
				</Box>
			</Box>
		);
	};

	return (
		<Fragment>
			<Box
				ref={provided.innerRef}
				{...provided.draggableProps}
				{...provided.dragHandleProps}
				className={
					maxObjectiveId && okr.goalObjectiveId > maxObjectiveId
						? 'newly-highlighted my-obj-listing-content drafted-okr-content'
						: 'my-obj-listing-content drafted-okr-content'
				}
				key={`okr${okr.goalObjectiveId}`}
				id={`myGoal${okr.goalObjectiveId}`}
				style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
			>
				<Box className='my-obj-listing-inner'>
					<Box className='okr-head'>
						<DragIndicator />
						<List component='ul'>
							<ListItem className='okr-col1 okr-drag-wrap'>
								<Box className='okr-objective'>
									<Box>
										{!okr.edit ? (
											<Box className='okr-after-edit'>
												<ListTooltip objName={okr?.objectiveName || ''} description={okr?.objectiveDescription || ''} />
											</Box>
										) : (
											<Fragment>
												<OkrTextEdit
													updateName={updateName}
													updateTextValue={updateTextValue}
													handleClickInputAway={handleClickInputAway}
													okr={okr}
													goalType={1}
												/>
											</Fragment>
										)}
									</Box>
								</Box>
								<Box className='okr-keys card-toggle'>
									<OKRButton
										className={okr.expand ? 'button-blue-kr expand' : 'button-blue-kr collapse'}
										icon={<RightArrowIcon />}
										text={`${okr?.myGoalsDetails?.length} ${t('keyResults')}`}
										handleClick={(e) => expandKeyResult(e, okr, 'expand')}
									/>
									{okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ? (
										getActionRequiredOkr()
									) : okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE && okr?.isLastStatusDraft ? (
										getActionRequiredOkr()
									) : (
										<></>
									)}
									{!showArchiveList &&
										!isLocked &&
										!currentUser &&
										(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
											(okr.myGoalsDetails &&
												okr.myGoalsDetails.find((item: any) => item.krStatusId !== Enums.KR_STATUS_PENDING))) &&
										((okr.teamId === Enums.ZERO && okr?.employeeId === userDetail?.employeeId) ||
											(okr.teamId !== Enums.ZERO && okr?.owner === userDetail?.employeeId)) && (
											<OkrFieldActions
												handleListAction={handleListAction}
												showGoalAndKrAttribute={showGoalAndKrAttribute}
												showEditLoader={showEditLoader}
												okr={okr}
												type={1}
											/>
										)}
								</Box>
							</ListItem>
							<ListItem className='okr-col2'>
								<UserAvatarGroup
									{...props}
									contributorDetails={
										okr.contributors && okr.contributors.length
											? okr.contributors.filter((items: any) => items.goalStatusId === Enums.KR_STATUS_ACCEPTED)
											: []
									}
									addButtonClassName='add-btn'
									avatarClassName=''
									isButtonVisible={false}
									max={3}
									loginUserAvatar={okr}
									currentUser={currentUser}
									contributorDetailsType={true}
									isOnHoverVisible={false}
								/>
							</ListItem>
							<ListItem className='okr-col3'>
								<Box className='date-settings'>
									<Box className='calender-date'>
										{getMonthDate(okr.dueDate)}
										{/* commented for now */}
										{/* <DatePicker
										currentCycleEndDate={currentCycleEndDate}
										value={getMonthDate(okr.dueDate)}
										handleDateChange={(date: any) => handleDateChange(date, okr, 'okr')}
										name={''}
										showLabel={false}
										minDate={new Date()}
										maxDate={new Date(currentCycleEndDate)}
										error={''}
										helperText={''}
										format='MMM d'
										open={openCalender}
										handleKeyboardButtonClick={handleKeyboardButtonClick}
										disableToolbar={false}
										durationCycleDetail={durationCycleDetail}
										handleEndOfMonthDateSelection={(detail: any) =>
											handleKREndOfMonthDateSelection(detail.endOfMonthDate, okr, 'okr')
										}
										module='goal'
									/> */}
									</Box>
									<Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>
								</Box>
							</ListItem>
							<ListItem className='okr-col4'>
								<OkrProgressBar
									parentOkr={[]}
									okr={okr}
									type={'okr'}
									t={t}
									updateProgress={updateProgress}
									showEditLoader={showEditLoader}
									currentUser={currentUser}
									okrMasterData={okrMasterData}
								/>
								{(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
									(okr.myGoalsDetails &&
										okr.myGoalsDetails.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2))) && (
										<OkrPopperMenu
											okr={okr}
											type={1}
											t={t}
											currentUser={currentUser}
											handleDeleteOkr={handleDeleteOkr}
											{...props}
											isDeleteBtnVisible={props.teamsOkr && userDetail.employeeId === okr.owner ? false : true}
										/>
									)}
							</ListItem>
						</List>
					</Box>
					<Collapse className='okr-keys-listing' in={okr.expand || expendKeyResult(okr)}>
						{okr.myGoalsDetails &&
							okr.myGoalsDetails.map((kr: any) => (
								<Box
									className='my-obj-listing-content kr-listing-content orphen-kr-content'
									key={'kr_list' + kr.goalKeyId}
								>
									<Box className='my-obj-listing-inner'>
										<List component='ul'>
											<ListItem className='okr-col1 okr-drag-wrap'>
												<Box className='okr-objective'>
													<Box>
														{!kr.edit ? (
															<Box className='okr-after-edit'>
																<ListTooltip objName={kr?.keyDescription || ''} description={kr?.keyNotes || ''} />
															</Box>
														) : (
															<OkrTextEdit
																updateName={updateName}
																updateTextValue={updateTextValue}
																handleClickInputAway={handleClickInputAway}
																showEditLoader={showEditLoader}
																okr={okr}
																kr={kr}
																goalType={2}
															/>
														)}
													</Box>
												</Box>
												<Box className='okr-keys card-toggle'>
													<OKRButton
														className='button-gray-kr'
														icon={kr?.importedId ? <LinkIcon /> : ''}
														text={'Key Result'}
													/>
													{kr.teamName && kr.teamName.length > 0 ? (
														<Box className='teams-chips'>
															<Chip
																style={{
																	backgroundColor: getRandomBackgroundColor(),
																	color: getRandomColor(),
																}}
																label={kr.teamName}
																title={kr.teamName}
															/>
														</Box>
													) : (
														<></>
													)}
													{(currentUser || kr.isCollaborator) && (
														<Fragment>
															<OKRButton
																className='button-gray-border'
																icon={<ContributorIcon />}
																title={t('becomeAContributor')}
																text={t('becomeAContributor')}
																handleClick={(event: any) => handleBecomeAContributorClick(event, kr, okr)}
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
													)}
													{!isLocked && kr.krStatusId === Enums.KR_STATUS_PENDING ? (
														<Box className='action-message-wrap'>
															<Box className='action-message'>
																<InfoIcon />
																<Typography variant='body2'>Action Required</Typography>
															</Box>

															<Box className='orphen-action-btn'>
																<OKRButton
																	className='button-accept'
																	text={'Accept'}
																	handleClick={() =>
																		setOpenDrawer({ open: true, okr, kr, type: 'accept', KRType: 'WithParent' })
																	}
																/>
																<OKRButton
																	className='button-decline'
																	text={'Decline'}
																	handleClick={() =>
																		setOpenDrawer({ open: true, okr, kr, type: 'decline', KRType: 'WithParent' })
																	}
																/>
															</Box>
														</Box>
													) : (
														!isLocked &&
														!showArchiveList &&
														!currentUser &&
														// kr.teamId !== Enums.ZERO &&
														kr?.owner === userDetail?.employeeId && (
															<OkrFieldActions
																handleListAction={handleListAction}
																showGoalAndKrAttribute={showGoalAndKrAttribute}
																showEditLoader={showEditLoader}
																okr={okr}
																kr={kr}
																type={2}
															/>
														)
													)}
												</Box>
											</ListItem>
											<ListItem className='okr-col2'>
												{props.teamOkr ?
													<UserAvatarGroup
														{...props}
														contributorDetails={
															kr.contributors && kr.contributors.length
																? kr.contributors.filter(
																	(itemKR: any) => itemKR.krStatusId === Enums.KR_STATUS_ACCEPTED && !itemKR.isSource
																)
																: []
														}
														addButtonClassName='add-btn'
														avatarClassName=''
														isButtonVisible={
															!isLocked &&
																!showArchiveList &&
																kr.krStatusId === Enums.KR_STATUS_ACCEPTED
																&& props.teamOkr ? (userDetail?.employeeId === okr?.owner ? true : false) : false
														}
														max={3}
														handleAddUserClick={(event: any) => handleAddUserClick(event, kr, okr)}
														loginUserAvatar={
															kr.contributors && kr.contributors.length
																? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	: okr
																: okr
														}
														currentUser={currentUser}
														contributorDetailsType={true}
													/> :
													<UserAvatarGroup
														{...props}
														contributorDetails={
															kr.contributors && kr.contributors.length
																? kr.contributors.filter(
																	(itemKR: any) => itemKR.krStatusId === Enums.KR_STATUS_ACCEPTED && !itemKR.isSource
																)
																: []
														}
														addButtonClassName='add-btn'
														avatarClassName=''
														isButtonVisible={
															!isLocked &&
															!showArchiveList &&
															kr.krStatusId === Enums.KR_STATUS_ACCEPTED
														}
														max={3}
														handleAddUserClick={(event: any) => handleAddUserClick(event, kr, okr)}
														loginUserAvatar={
															kr.contributors && kr.contributors.length
																? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	: okr
																: okr
														}
														currentUser={currentUser}
														contributorDetailsType={true}
													/>
												}
											</ListItem>
											<ListItem className='okr-col3'>
												<Box className='date-settings'>
													<Box className='calender-date'>
														{getMonthDate(kr.dueDate)}
														{/* commented for now */}
														{/* <DatePicker
														currentCycleEndDate={currentCycleEndDate}
														value={getMonthDate(kr.dueDate)}
														handleDateChange={(date: any) => handleDateChange(date, okr, 'kr')}
														name={''}
														showLabel={false}
														minDate={new Date()}
														maxDate={new Date(currentCycleEndDate)}
														error={''}
														helperText={''}
														format='MMM d'
														open={openCalender}
														handleKeyboardButtonClick={handleKeyboardButtonClick}
														disableToolbar={false}
														durationCycleDetail={durationCycleDetail}
														handleEndOfMonthDateSelection={(detail: any) =>
															handleKREndOfMonthDateSelection(detail.endOfMonthDate, okr, 'kr')
														}
														module='goal'
													/> */}
													</Box>
													<Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>
												</Box>
											</ListItem>
											<ListItem className='okr-col4'>
												<OkrProgressBar
													parentOkr={okr}
													okr={kr}
													type={'kr'}
													t={t}
													updateProgress={updateProgress}
													showEditLoader={showEditLoader}
													currentUser={currentUser}
													okrMasterData={okrMasterData}
													teamsOkr={props.teamsOkr}
												/>
												{kr.krStatusId === Enums.KR_STATUS_PENDING ? (
													<OkrPopperMenu
														okr={okr}
														kr={kr}
														type={4}
														t={t}
														handleDeleteOkr={handleDeleteOkr}
														KRType={'WithParent'}
														handleAcceptDeclineClick={handleAcceptDeclineClick}
														{...props}
														currentUser={currentUser}
													/>
												) : (
													<OkrPopperMenu
														okr={okr}
														kr={kr}
														type={2}
														t={t}
														handleDeleteOkr={handleDeleteOkr}
														{...props}
														currentUser={currentUser}
														isDeleteBtnVisible={props.teamsOkr && userDetail.employeeId === okr.owner ? false : true}
													/>
												)}
											</ListItem>
										</List>
									</Box>
								</Box>
							))}
						{newKeyList &&
							newKeyList.length > 0 &&
							newKeyList.map((item: any) => (
								<Box className='add-kr-textfield' key={`newly_added_key_${item.id}`}>
									<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
										<TextField
											value={item.keyDescription}
											className='add-kr'
											multiline
											rows={1}
											placeholder='Add Key Result'
											InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
											onChange={(e: any) => handleNewKeyResultChange(e, okr, item)}
											error={isAddClicked && !Boolean(item.keyDescription)}
											autoFocus
										/>
										<OKRButton
											handleClick={() => deleteNewKeyResult(okr, item)}
											className='delete-btn'
											icon={<DeleteIcon />}
										/>
									</Box>
									{item.keyDescription && item.keyDescription.trim() !== '' && (
										<Box className='okr-field-actions'>
											<OKRButton
												title={t('KrAttributeText')}
												className='settings-btn'
												handleClick={(e: any) => showGoalAndKrAttribute(e, okr, item, 2, 1, setNewKeyList)}
												icon={<SettingsIcon />}
											/>
										</Box>
									)}
								</Box>
							))}
						<Box className='key-result-action'>
							{!showArchiveList && !isLocked && !currentUser && okr?.owner === userDetail?.employeeId && (
								<Fragment>
									<OKRButton
										className='add-key-btn'
										handleClick={(e: any) => addNewKeyResult(e, okr)}
										icon={<AddIconSvg />}
										text={'Add Key Result'}
									/>
								</Fragment>
							)}
						</Box>
					</Collapse>
					{okr.expand && (
						<Box className='drafted-okr-actions'>
							<Box>
								{!showArchiveList && okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT && !isLocked ? (
									<Fragment>
										<OKRButton
											className='button-blue-text draft-btn'
											icon={<SaveAsDraft />}
											text={t('saveAsDraft')}
											handleClick={(e: any) => checkNewKrChanges(e, okr, 3)}
										/>
										<OKRButton
											handleClick={(e: any) => handleDeleteOkr(e, okr, '', 5)}
											className='button-gray-text draft-delete-btn'
											icon={<DeleteIcon />}
											text={'Delete Draft'}
										/>
									</Fragment>
								) : showArchiveList && okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE && okr?.isLastStatusDraft ? (
									<Fragment>
										<OKRButton
											className='button-blue-text draft-btn'
											icon={<SaveAsDraft />}
											text={t('saveAsDraft')}
											handleClick={(e: any) => checkNewKrChanges(e, okr, 3)}
										/>
										<OKRButton
											handleClick={(e: any) => handleDeleteOkr(e, okr, '', 5)}
											className='button-gray-text draft-delete-btn'
											icon={<DeleteIcon />}
											text={'Delete Draft'}
										/>
									</Fragment>
								) : (
									<></>
								)}
							</Box>
							{!isLocked &&
								(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
									isAddClicked ||
									(okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE && okr?.isLastStatusDraft)) && (
									<Box>
										<OKRButton
											className='button-blue-text'
											text={'Cancel'}
											handleClick={(e: any) => saveChanges(e, okr, 1)}
										/>
										<OKRButton
											className='button-blue-filled'
											text={t('saveAndExitBtn')}
											handleClick={(e: any) => checkNewKrChanges(e, okr, 2)}
										/>
									</Box>
								)}
						</Box>
					)}
				</Box>
			</Box>
			{krModalProps.open && (
				<AlertDialog
					module={krModalProps.module ? krModalProps.module : 'goals'}
					message={krModalProps.message}
					handleCloseModal={handleCloseKrModal}
					modalOpen={krModalProps.open}
				/>
			)}
		</Fragment>
	);
};
