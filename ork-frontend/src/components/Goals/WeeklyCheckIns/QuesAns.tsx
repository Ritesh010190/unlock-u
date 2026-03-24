import * as React from 'react';
import DOMPurify from 'dompurify';
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../common/GoalsButton';
import NotYetCheckedIn from '../assets/images/not-yet-checked-in.svg';
import CheckInsMissed from '../assets/images/check-ins-missed.svg';
import { AnimatedIcon } from '../bridges/AnimatedIcon';
import { Enums } from '../config/enums';
import AlertDialog from '../common/GoalsDialog';
import CkEditor from '../bridges/CkEditor';
import { WeeklyTasks } from './WeeklyTasks';
import { roleRemovePlugin } from '../bridges/CkEditorEnums';
import { ImportTaskIcon } from '../assets/icons/CommonSvg';
// import { TickIcon } from '../assets/icons/CommonSvgIcon';
import { checkUnSavePopUpVisible } from '../utils/goalUtils';
import { WeeklyTaskDetails } from './WeeklyTaskDetails';
import { CancelIcon, TickIcon } from '../assets/icons/Action';

export const QuesAns: React.FC<any> = (props) => {
	const {
		checkInData,
		handleQuestionChange,
		handleCheckInUpdate,
		canCheckInEdit,
		viewToShow,
		editCheckIn,
		isEdit,
		// showQuestionHeading,
		selectedUser,
		selectedDate,
		setIsDataSaving,
		defaultCheckInData,
		isDataSaving,
		fetchCheckInTaskData,
		getCheckInDatesFromTask,
		// =================================
		defaultTaskListRequest,
		globalTaskRequest,
		setGlobalTaskRequest,
		defaultRecentUserList,
		setDefaultRecentUserList,
		getAllTask,
		getRecentSearchesList,
		krList,
		isLaunchFormEdited,
		setIsLaunchFormEdited,
		setIsCreateLinkPopupOpen,
		myRef,
		handleSaveCallBack,
		checkInResult,
		checkIfNotLoggedInUser,
	} = props;
	const { t } = useTranslation();
	// const ref = useRef<any>(null);
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const [isNewTaskEdited, setIsNewTaskEdited] = useState<boolean>(false);
	const [isTaskEdited, setIsTaskEdited] = useState<boolean>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {} });
	const [createTaskValue, setCreateTaskValue] = useState<string>('');
	const [openKrList, setOpenKrList] = useState<boolean>(false);
	const [linkedKr, setLinkedKr] = useState<any>({});
	const [questonSaving, setQuestonSaving] = useState<number>(-1);

	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true);
		return () => {
			document.removeEventListener('click', handleClickOutside, true);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isFormEdited, isNewTaskEdited, isTaskEdited]);

	const isDataChanged = () => {
		let isChanged = false;
		defaultCheckInData.forEach((element: any, index: number) => {
			if (element?.checkInDetails !== checkInData[index].checkInDetails) {
				if (
					(!checkInData[index].checkInDetails ||
						checkInData[index].checkInDetails?.trim() === '' ||
						checkInData[index].checkInDetails?.trim() === '<p></p>' ||
						checkInData[index].checkInDetails?.trim() === '<p><br></p>') &&
					element.checkInDetails === ''
				) {
				} else {
					isChanged = true;
				}
			}
		});
		return isChanged;
	};
	const handleClickOutside = (event: any) => {
		if (
			myRef.current &&
			!myRef.current?.contains(event.target) &&
			((isFormEdited && isDataChanged()) || isNewTaskEdited || isTaskEdited) &&
			checkUnSavePopUpVisible(event)
		) {
			const popupEditorElement = document.getElementsByClassName('ck-body-wrapper');
			let editorPopup = true;
			if (popupEditorElement.length > 0) {
				if (popupEditorElement[0]?.contains(event.target)) {
					editorPopup = false;
				}
			}
			const dialogDiv = document.getElementsByClassName('goals-dialog-paper');
			if (editorPopup && (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target))) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({ open: true, event: event });
			}
		} else {
		}
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			await setIsFormEdited(false);
			await setIsNewTaskEdited(false);
			await setIsTaskEdited(false);
			const { target } = modalProps.event;
			const clonedNativeEvent = document.createEvent('HTMLEvents');
			clonedNativeEvent.initEvent('click', true, false);
			target.dispatchEvent(clonedNativeEvent);
		} else {
		}
		setModalProps({ open: false, event: {} });
	};

	const handleTaskChange = (e: any) => {
		const { value } = e.target;
		setCreateTaskValue(value);
		if (value.includes(' /')) {
			setOpenKrList(true);
		}
	};
	const handleKrListClickAway = () => {
		setOpenKrList(false);
	};
	const handleKRLink = (e: any, kr: any) => {
		setLinkedKr(kr);
		let taskText = createTaskValue.split('/')[0];
		setOpenKrList(false);
		setCreateTaskValue(taskText);
	};

	useEffect(() => {
		setQuestonSaving(-1);
	}, [checkInData, selectedDate]);

	const handleBlur = (e: any, checkInQuestion: any, index: number) => {
		let checkInDataClone = [...checkInData];
		if (props.checkInDataCopy.length) {
			if (
				checkInDataClone[index].checkInDetails !== props.checkInDataCopy[index].checkInDetails &&
				props.checkInDataCopy.length
			) {
				setQuestonSaving(checkInDataClone[index].checkInDetailsId);
				handleCheckInUpdate(checkInDataClone[index]);
				props.setCheckInDataCopy([]);
				if (questonSaving !== -1) {
					setQuestonSaving(-1);
				}
			}
		}
	};

	const [importModalProps, setImportModalProps] = useState<boolean>(false);

	const handleImportTask = () => {
		setImportModalProps(true);
	};

	const handleImportCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		setImportModalProps(false);
		if (type === 1) {
			props.showLoader(true);
			const importResponse = await props.checkInImport();
			if (Boolean(importResponse) && importResponse.data.isSuccess) {
				props.showApiMsgs(t('taskImportedSuccess'), 'success');
				props.fetchCheckInData();
				setTimeout(() => {
					handleSaveCallBack('');
				}, 1000);
			} else {
				props.handleAPImessages(importResponse.data.messageList, 'error');
			}
		}
	};
	const checkIfHasEmptyData = () => {
		let hasEmptyData = false;
		if (checkInData && checkInData.length > 0) {
			checkInData.map((item: any, index: number) => {
				if (
					item.checkInPointsId === 2 &&
					(item.checkInDetails.trim() === '' ||
						item.checkInDetails.trim() === '<p></p>' ||
						item.checkInDetails.trim() === '<p><br></p>' ||
						item.checkInDetails === item.historyText)
				) {
					hasEmptyData = true;
				}
			});
		} else {
			hasEmptyData = true;
		}
		return hasEmptyData;
	};
	return (
		<>
			<div className='ques-ans-area' ref={myRef}>
				<div className='ques-ans-head'>
					{/* {showQuestionHeading() ? (
						<h3>{t('checkinsHeading')}</h3>
					) : (
						<h3>{t('checkinsHeading2')}</h3>
					)} */}
					{/* {selectedDate?.checkInStatus === Enums.STATUS_CHECKED_ID && checkInData?.length > 0 && canCheckInEdit() && (
						<div className='cont-style'>
							<OKRButton
								handleClick={(e) => editCheckIn()}
								icon={<EditIcon />}
								text={t('editResponses')}
								className={'btn-link'}
								disabled={isEdit}
								id={'edit-res-btn'}
							></OKRButton>

							{checkInData[0]?.isAfterCycleCutoff && (
								<span className='text-style'>
									Last updated on {moment(checkInData[0]?.checkInSubmitDate).format('MM/DD/YYYY')}
								</span>
							)}
						</div>
					)} */}
				</div>

				{viewToShow === 'missed' ? (
					<div className='checkins-no-data'>
						<div className='no-record'>
							<AnimatedIcon
								className='no-record-img'
								width={'212'}
								type='image/svg+xml'
								alt={'Not Yet Checked In'}
								imagePath={CheckInsMissed}
							/>
							<h2>{t('itwasMissedPrimaryText')}</h2>
							<span>
								{t('itwasMissedSecondaryText', { userName: `${selectedUser.firstName} ${selectedUser.lastName}` })}
							</span>
							<span>{t('itwasMissedTertiaryText')}</span>
						</div>
					</div>
				) : viewToShow === 'noYetChecked' ? (
					<div className='ques-ans-area'>
						<div className='checkins-no-data'>
							<div className='no-record'>
								<AnimatedIcon
									className='no-record-img'
									width={'296'}
									type='image/svg+xml'
									alt={'Not Yet Checked In'}
									imagePath={NotYetCheckedIn}
								/>
								<h2>{t('notYetCheckedInLabel')}</h2>
								<span>
									{t('notYetCheckedInSecondaryText', {
										userName: `${selectedUser?.firstName} ${selectedUser?.lastName}`,
									})}
								</span>
							</div>
						</div>
					</div>
				) : viewToShow === 'noYetCheckedPlanning' ? (
					<div className='ques-ans-area'>
						<div className='checkins-no-data'>
							<div className='no-record'>
								<AnimatedIcon
									className='no-record-img'
									width={'296'}
									type='image/svg+xml'
									alt={'Not Yet Checked In'}
									imagePath={NotYetCheckedIn}
								/>
								<h2>{t('notYetCheckedInLabelDRs')}</h2>
								<span>
									{t('notYetCheckedInSecondaryText', {
										userName: `${selectedUser?.firstName} ${selectedUser?.lastName}`,
									})}
								</span>
							</div>
						</div>
					</div>
				) : (
					<div className='ques-ans-list'>
						{checkInData &&
							checkInData.length > 0 &&
							checkInData.map((item: any, index: number) => (
								<>
									{item.checkInPointsId === 1 ? (
										<>
											{props.isOldVersion ? (
												<div className='ques-ans-list-inner editor-fifteen-line' key={index}>
													<span className='qa-list-index'>{index + 1}</span>
													<h4 className='ques-head'>{item.checkInPoints}</h4>
													<div className='ans-box editior-pane'>
														{canCheckInEdit() ? (
															<>
																{/* <ClickAwayListener
																	onClickAway={(e) => {
																		handleBlur(e, item, index);
																	}}
																> */}
																<div>
																	<CkEditor
																		key={index}
																		{...props}
																		className={selectedDate.checkInWeekType === Enums.PREVIOUS_WEEK ? 'inactive' : ''}
																		//isDisabled={currentDate.checkInStatus === Enums.STATUS_CHECKED_ID && !isEdit}
																		value={item.checkInDetails}
																		skipBlankCheck={true}
																		handleEditorChange={(value: string) => {
																			setIsFormEdited(true);
																			handleQuestionChange(value, item, index);
																		}}
																		id={`question-${index}`}
																		editorId={`question-${index}`}
																		removedPlugins={roleRemovePlugin}
																		showEmoticons={true}
																		// handleBlur={(value: string) => {
																		// 	handleBlur(value, item, index);
																		// }}
																		placeHolderText={
																			item.checkInPointsId === 1
																				? t('accomplishmentPlaceholder')
																				: item.checkInPointsId === 2
																				? t('learnPlaceholder')
																				: item.checkInPointsId === 4
																				? t('challengesPlaceholder')
																				: ''
																		}
																	/>
																	{/* {questonSaving === item.checkInDetailsId && props.isDataSaving ? (
																		<div className='common-save-loader'>
																			<RefreshIcon />
																			<h6>{t('savingChangesLevel')}</h6>
																		</div>
																	) : questonSaving === item.checkInDetailsId && !props.isDataSaving ? (
																		<div className='common-save-loader'>
																			<TickIcon />
																			<h6>{t('changesSavedLevel')}</h6>
																		</div>
																	) : (
																		<></>
																	)} */}
																</div>
																{/* </ClickAwayListener> */}
															</>
														) : (
															<div
																className='long-text'
																dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.checkInDetails ? item.checkInDetails : '--') }}
															></div>
														)}
													</div>
												</div>
											) : (
												<div className='ques-ans-list-inner editor-fifteen-line' key={index}>
													<span className='qa-list-index'>{index + 1}</span>
													<div className='accomplish-ques-title'>
														<h4>{item.checkInPoints}</h4>
														{!checkIfNotLoggedInUser() &&
															checkInResult?.isImportButtonVisible &&
															selectedDate.checkInWeekType === Enums.CURRENT_WEEK && (
																<OKRButton
																	className='acc-task-import-btn'
																	icon={<ImportTaskIcon />}
																	text={t('pullIncompleteTasks')}
																	handleClick={handleImportTask}
																/>
															)}
													</div>
													{/* <WeeklyTasks
														linkedKr={linkedKr}
														openKrList={openKrList}
														setIsNewTaskEdited={setIsNewTaskEdited}
														setIsTaskEdited={setIsTaskEdited}
														handleKrListClickAway={handleKrListClickAway}
														getCheckInDates={props.getCheckInDates}
														fetchCheckInTaskData={fetchCheckInTaskData}
														getCheckInDatesFromTask={getCheckInDatesFromTask}
														{...props}
													/> */}
													<WeeklyTaskDetails
														linkedKr={linkedKr}
														openKrList={openKrList}
														setIsNewTaskEdited={setIsNewTaskEdited}
														setIsTaskEdited={setIsTaskEdited}
														handleKrListClickAway={handleKrListClickAway}
														getCheckInDates={props.getCheckInDates}
														fetchCheckInTaskData={fetchCheckInTaskData}
														getCheckInDatesFromTask={getCheckInDatesFromTask}
														{...props}
														defaultTaskListRequest={defaultTaskListRequest}
														globalTaskRequest={globalTaskRequest}
														setGlobalTaskRequest={setGlobalTaskRequest}
														defaultRecentUserList={defaultRecentUserList}
														setDefaultRecentUserList={setDefaultRecentUserList}
														getAllTask={getAllTask}
														getRecentSearchesList={getRecentSearchesList}
														krList={krList}
														isLaunchFormEdited={isLaunchFormEdited}
														setIsLaunchFormEdited={setIsLaunchFormEdited}
														setIsCreateLinkPopupOpen={setIsCreateLinkPopupOpen}
														handleSaveCallBack={handleSaveCallBack}
													/>
												</div>
											)}
										</>
									) : (
										<div className='ques-ans-list-inner editor-fifteen-line' key={index}>
											<span className='qa-list-index'>{index + 1}</span>
											<h4 className='ques-head'>{item.checkInPoints}</h4>
											<div
												className={`ans-box editior-pane ${
													isDataSaving || !checkIfHasEmptyData() ? 'editor-active' : ''
												}`}
											>
												{canCheckInEdit() ? (
													<>
														{/* <ClickAwayListener
															onClickAway={(e) => {
																handleBlur(e, item, index);
															}}
														> */}
														<div>
															<CkEditor
																key={index}
																{...props}
																className={selectedDate.checkInWeekType === Enums.PREVIOUS_WEEK ? 'inactive' : ''}
																//isDisabled={currentDate.checkInStatus === Enums.STATUS_CHECKED_ID && !isEdit}
																value={item.checkInDetails}
																skipBlankCheck={true}
																handleEditorChange={(value: string) => {
																	setIsFormEdited(true);
																	handleQuestionChange(value, item, index);
																}}
																id={`question-${index}`}
																editorId={`question-${index}`}
																removedPlugins={roleRemovePlugin}
																showEmoticons={true}
																// handleBlur={(value: string) => {
																// 	handleBlur(value, item, index);
																// }}
																placeHolderText={
																	item.checkInPointsId === 2
																		? t('learnPlaceholder')
																		: item.checkInPointsId === 4
																		? t('challengesPlaceholder')
																		: ''
																}
															/>
															{/* {questonSaving === item.checkInDetailsId && props.isDataSaving ? (
																	<div className='common-save-loader'>
																		<RefreshIcon />
																		<h6>{t('savingChangesLevel')}</h6>
																	</div>
																) : questonSaving === item.checkInDetailsId && !props.isDataSaving ? (
																	<div className='common-save-loader'>
																		<TickIcon />
																		<h6>{t('changesSavedLevel')}</h6>
																	</div>
																) : (
																	<></>
																)} */}
														</div>
														{/* </ClickAwayListener> */}
													</>
												) : (
													<div
														className='long-text'
														dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.checkInDetails ? item.checkInDetails : '--') }}
													></div>
												)}
												{canCheckInEdit() && checkInData && checkInData.length > 0 && (
													<div className='ques-ans-list-bottom'>
														<div className='ques-ans-notes'>
															<span className='short-des-text'>{t('checkinsNotesText')}</span>
														</div>
														{isDataSaving || !checkIfHasEmptyData() ? (
															<div className='ques-and-action'>
																<div className='textfield-action-btn'>
																	<OKRButton
																		className='cancel-btn'
																		id={'cancel-btn'}
																		icon={<CancelIcon />}
																		handleClick={(e: any) => {
																			setIsFormEdited(false);
																			// handleCheckInCancel();
																			handleQuestionChange(item?.historyText || '', item, index);
																		}}
																	/>
																	<OKRButton
																		className='save-btn'
																		id={'save-btn'}
																		icon={<TickIcon />}
																		disabled={isDataSaving || checkIfHasEmptyData()}
																		handleClick={(e: any) => {
																			setIsFormEdited(false);
																			handleCheckInUpdate();
																		}}
																	/>
																</div>
																{/* <OKRButton
																handleClick={(e) => {
																	setIsFormEdited(false);
																	handleCheckInUpdate();
																}}
																className='btn-primary'
																disabled={isDataSaving || checkIfHasEmptyData()}
																text={t('submit')}
															/> */}
															</div>
														) : (
															<></>
														)}
													</div>
												)}
											</div>
										</div>
									)}
								</>
							))}
					</div>
				)}

				{modalProps.open && (
					<AlertDialog
						message={t('unSavedItemAlert')}
						handleCloseModal={handleCloseModal}
						modalOpen={modalProps.open}
					/>
				)}
				{importModalProps && (
					<AlertDialog
						message={t('checkinImport')}
						handleCloseModal={handleImportCloseModal}
						modalOpen={importModalProps}
					/>
				)}
			</div>
		</>
	);
};
