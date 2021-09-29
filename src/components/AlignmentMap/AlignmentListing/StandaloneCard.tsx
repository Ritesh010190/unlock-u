import { Box, Chip, IconButton, Tooltip, List, ListItem, Typography } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import '../../../styles/alignmentMap.scss';
import { IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import { Enums } from '../../../config/enums';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import {
	formatDate,
	getMonthDate,
	getRandomBackgroundColor,
	getRandomColor,
	getUserDetails,
} from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';
import { ListTooltip } from '../../OkrAction/ListTooltip';
import DatePicker from '../../Common/DatePicker';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { getLocalStorageItem } from '../../../services/StorageService';
// import { GoalAttributes } from '../../../components/V2/Goals/GoalAttributes';
import { KeyResultAttributes } from '../../../components/V2/Goals/KeyResult/KeyResultAttributes';
import moment from 'moment';
import { getDifferenceBetweenDates } from '../../../config/utils';
import { getOkrProgressDetails } from '../../../config/utils';

const year = getLocalStorageItem('currentYear') || null;
const selectedYear = getLocalStorageItem('year') || year;
const cycleId = getLocalStorageItem('cycleId') || 0;

const StandaloneCard: React.FC<any> = (props: any) => {
	const {
		currentCycleEndDate,
		t,
		data,
		currentUser,
		setOpenDrawer,
		setModalProps,
		handleDeleteOkr,
		listOkrResult,
		isLocked,
		goalDetailObject,
		keyDetailObject,
		tabFilter,
		// goalDetail,
		// fetchOkr,
	} = props;
	// const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	// const okr = data.data;
	// const keyData = okr;
	// const { t, data, currentUser, setOpenDrawer, setModalProps, handleDeleteOkr, currentCycleEndDate, isLocked } = props;
	const okr = data.data;
	const [modalDate, setmodalDate] = useState<any>({ open: false, type: '', message: '' });
	const userDetail: any = getUserDetails();
	const { enqueueSnackbar } = useSnackbar();

	// const [openObjectAttribute, setOpenObjectAttribute] = useState(false);
	const [dataUpdated, setdataUpdated] = useState<any>({});
	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const defaultGaolDateError = { error: '', helperText: '', type: '' };
	// const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	// const [loader, setLoader] = useState<Boolean>(false);
	const [goalAttrDateError, setGaolAttrDateError] = useState<any>(defaultGaolDateError);
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [krLoader, setKrLoader] = useState<Boolean>(false);
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);
	const [keyAttribute, setKeyAttribute] = useState<any>({});
	const [keyData, setKeyData] = useState<any>(okr);
	const [keyRes, setKeyRes] = useState<boolean>(false);
	const [showKr, setShowKr] = useState(false);
	const [modalPropsKR, setmodalPropsKR] = useState<any>({ open: false, type: '', message: '' });

	const handleAcceptDeclineClick = async (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		const krDetail = await props.getKrDetail(okr.objectiveId);
		if (krDetail.status === 200) {
			if (krDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
				setOpenDrawer({
					open: true,
					okr: krDetail.data.entity,
					kr: {},
					type: type,
					KRType: 'Standalone',
				});
			} else {
				setModalProps({
					open: true,
					type: 'AcceptKR',
					message: t('actionAlreadyTaken'),
					module: 'user',
					isCancel: true,
				});
			}
		}
	};
	const updateAlignmentDueDate = async (dueDate: any, okr: any) => {
		const data = {
			goalType: 2,
			goalId: okr.objectiveId,
			endDate: formatDate(dueDate),
			startDate: formatDate(okr.startDate),
		};
		const response = await props.updateObjetciveDueDate(data);
		if (response && response.data && response.data.status === 200) {
			okr.fetchOkr();
			if (props.tabValue === 0) {
				props.getAlignmentData();
			} else if (props.tabValue === 1) {
				const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
				props.fetchTeamsAlignmentMap(data);
			}
		} else if (response && response.data && response.data.status === 400) {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		}

		//setmodalDate({ open: true, type: '', message: 'dsdsd', module: '' });
	};
	const handleCloseModal1 = async (event: any, type: Number) => {
		setmodalDate({ open: false, type: '', message: '', module: '' });
	};
	const openSettingsDrawer = async (okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(props.listOkrResult));
		if (okrs && okrs.myGoalOkrResponses && okrs.myGoalOkrResponses.length) {
			let currentORK = okrs.myGoalOkrResponses.filter((item: any) => item.goalKeyId === okrObj.objectiveId);
			let getKR = currentORK[0].myGoalsDetails;
			currentORK[0].goalTypeId = currentORK[0].goalTypeId || 2;
			currentORK[0] = {
				...currentORK[0],
				contributors: currentORK[0].contributors.filter(
					(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
				),
			};

			let obj = {
				okr: currentORK[0],
				kr: getKR,
				actionType: 'editKR',
				goalDetail: {},
				showAttributeDrawer: true,
			};
			//console.log(obj);
			setGoalsAttribute(currentORK[0]);
			setKeyRes(true);
			setKeyAttribute(currentORK[0]);
			setdataUpdated(obj);
		}
	};

	const handleCloseObjectiveAttribute = async (event: any, type: String) => {
		// setShowKr(false);
		setGaolAttrDateError(defaultGaolDateError);
		if (type === 'save') {
			setSnackbarProps({});
			const datesDifferenceInDays = moment(
				new Date(keyAttribute.startDate ? keyAttribute.startDate : keyData?.startDate || new Date())
			).isAfter(new Date(keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate || new Date()), 'days');
			if (Boolean(datesDifferenceInDays)) {
				setGaolAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateDueDateError'),
					type: 'dueDate',
				});
			} else {
				const { showAttributeDrawer, actionType } = dataUpdated || {};
				if (showAttributeDrawer && actionType === 'editKR') {
					const data = { ...keyAttribute, year };
					if (validateAddKRForm(data)) {
						const response = await props.updateKrAttributes(data);
						if (response && response.data && response.data.status === 200) {
							setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
							props.fetchOkr();
							if (props.tabValue === 0) {
								props.getAlignmentData();
							} else if (props.tabValue === 1) {
								const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
								props.fetchTeamsAlignmentMap(data);
							}
						} else {
							setSnackbarProps({ show: true, message: response?.data?.messageList, variant: 'error' });
							setKrLoader(false);
						}
						setKRAttrDateError(defaultKRDateError);
						// setOpenDrawer(false);
						// setKeyAttribute({});
					}
				} else {
					if (validateAddKRForm(keyAttribute)) {
						if (showAttributeDrawer && actionType === 'addNewKr') {
							setdataUpdated({ ...dataUpdated, kr: { ...dataUpdated.kr, ...keyAttribute }, saved: true });
							setKRAttrDateError(defaultKRDateError);
							setOpenDrawer(false);
							setKeyAttribute({});
							setShowKr(false);
						} else {
							updateFormDetail(keyData, '', '', true, keyAttribute);
							setKRAttrDateError(defaultKRDateError);
							setOpenDrawer(false);
							setKeyAttribute({});
							setShowKr(false);
						}
					}
				}
			}
		} else if (type === 'close') {
			if (!isKRAttributeUpdated()) {
				setmodalPropsKR({
					open: true,
					type: 'editKR',
					message: t('unSavedItemAlert'),
					module: 'user',
					details: { id: '' },
				});
			} else {
				setKeyRes(false);
				setGoalsAttribute({});
				setOpenDrawer(false);
			}
		}
	};

	const isKRAttributeUpdated = () => {
		if (dataUpdated && dataUpdated.actionType === 'editKR') {
			const keyDetailsRes = dataUpdated.okr; //dataUpdated?.kr.assignmentTypeId === 1 ? dataUpdated.kr : dataUpdated.okr;
			return checkFormValues(keyDetailsRes);
		} else {
			return checkFormValues(keyData);
		}
	};

	const checkFormValues = (keyData: any) => {
		return (keyAttribute.startDate && !getDifferenceBetweenDates(keyData.startDate, keyAttribute.startDate)) ||
			(keyAttribute.dueDate && !getDifferenceBetweenDates(keyAttribute.dueDate, keyData.dueDate)) ||
			(keyAttribute.metricId && keyAttribute.metricId !== keyData.metricId) ||
			(keyAttribute.currencyId && keyAttribute.currencyId !== keyData.currencyId) ||
			(keyAttribute.startValue && keyAttribute.startValue !== keyData.startValue) ||
			(keyAttribute.targetValue && keyAttribute.targetValue !== keyData.targetValue) ||
			(keyAttribute?.keyNotes && keyAttribute?.keyNotes !== keyData.keyNotes) ||
			(keyAttribute?.keyDescription && keyAttribute?.keyDescription !== keyData.keyDescription) ||
			(keyAttribute.contributors && keyAttribute.contributors.length !== keyData.contributors.length - 1)
			? false
			: true;
	};

	/* const isTeamArraySame = (goal: any, objective: any) => {
		//This check is here for only 1 team as of now;
		let isSame = true;
		if (goal.teamOkrRequests.length != objective.teamOkrRequests.length) {
			isSame = false;
		} else if (goal.teamOkrRequests.length === 0 && objective.teamOkrRequests.length === 0) {
			isSame = true;
		} else if (!goal.teamOkrRequests[0].id && objective.teamOkrRequests[0].id) {
			isSame = false;
		} else if (goal.teamOkrRequests[0].id != objective.teamOkrRequests[0].id) {
			isSame = false;
		}
		return isSame;
	};

	const isGoalAttributeUpdated = (isPopup: boolean = false) => {
		let goalPrev = goalsAttribute;
		let goalNew = objectiveDetail;
		if (isPopup === true) {
			goalNew = dataUpdated.okr;
			if (goalNew.goalTypeId == 2 && goalPrev.teamOkrRequests && goalPrev.teamOkrRequests.length > 0) {
				goalNew.teamOkrRequests[0].id = goalNew.teamOkrRequests[0].teamId;
			}
		}
		let isUpdated =
			(goalPrev.objectiveDescription && goalNew.objectiveDescription !== goalPrev.objectiveDescription) ||
			goalNew.objectiveName !== goalPrev.objectiveName ||
			goalNew.isPrivate !== goalPrev?.isPrivate ||
			(goalPrev?.owner && goalNew.owner !== goalPrev?.owner);

		if (!isUpdated) {
			if (isPopup === true) {
				isUpdated =
					goalNew?.linkedObjective?.objectiveId !== goalPrev?.linkedObjective?.objectiveId ||
					(goalPrev.startDate && formatDate(goalPrev.startDate) !== formatDate(goalNew.startDate)) ||
					(goalPrev.endDate && formatDate(goalPrev.endDate) !== formatDate(goalNew.endDate));
			} else {
				isUpdated =
					(goalPrev?.linkedObjective && goalNew.linkedObjectiveId !== goalPrev?.linkedObjectiveId) ||
					(goalPrev.startDate && goalNew.startDate !== goalPrev.startDate) ||
					(goalPrev.endDate && goalNew.endDate !== goalPrev.endDate);
			}
		}
		if (!isUpdated && goalPrev.goalTypeId && goalPrev.goalTypeId != goalNew.goalTypeId) {
			isUpdated =
				goalPrev.goalTypeId !== 1 ||
				(goalPrev.teamOkrRequests !== undefined &&
					goalPrev.teamOkrRequests !== null &&
					goalPrev.teamOkrRequests.length !== 0 &&
					!isTeamArraySame(goalPrev, goalNew));
		} else if (
			!isUpdated &&
			goalPrev.goalTypeId == 1 &&
			goalNew.goalTypeId == 1 &&
			goalPrev.teamOkrRequests !== undefined &&
			goalNew.teamOkrRequests !== undefined
		) {
			isUpdated = !isTeamArraySame(goalPrev, goalNew);
		}
		if (
			(isUpdated || isUpdated === undefined) &&
			!isPopup &&
			(goalPrev.goalTypeId == 2 || (goalPrev.goalTypeId == undefined && goalNew.goalTypeId == 2))
		) {
			isUpdated = true;
		}
		return !isUpdated;
	};
 */
	const validateAddKRForm = (formData: any) => {
		if (formData?.metricId === Enums.ONE || formData?.metricId === Enums.TWO || formData?.metricId === Enums.THREE) {
			if (formData.startValue === formData.targetValue) {
				setKRAttrDateError({
					error: t('startCurrentSameError'),
					helperText: t('startCurrentSameError'),
					type: 'targetValue',
				});
				return false;
			}
		}
		if (formData.keyDescription === '') {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyDescription',
			});
			return false;
		} else if (formData.keyDescription.trim() === '') {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyDescription',
			});
			return false;
		}
		return true;
	};

	const updateFormDetail = (item: any, key: any, value: any, isKeyData: Boolean, keyAttribute: any) => {
		const { myGoalsDetails } = objectiveDetail;
		let updatedDetail = [];
		if (isKeyData) {
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					element.startDate = keyAttribute.startDate ? keyAttribute.startDate : element.startDate;
					element.dueDate = keyAttribute.dueDate ? keyAttribute.dueDate : element.dueDate;
					element.startValue = keyAttribute.startValue ? keyAttribute.startValue : element.startValue;
					element.targetValue = keyAttribute.targetValue ? keyAttribute.targetValue : element.targetValue;
					element.metricId = keyAttribute.metricId ? keyAttribute.metricId : element.metricId;
					element.currencyId = keyAttribute.currencyId ? keyAttribute.currencyId : element.currencyId;
					element.showCurrentTarget = keyAttribute.showCurrentTarget
						? keyAttribute.showCurrentTarget
						: element.showCurrentTarget;
					element.metricName = keyAttribute.metricName ? keyAttribute.metricName : element.metricName;
					element.contributors = keyAttribute.contributors ? keyAttribute.contributors : element.contributors;
					element.keyNotes = keyAttribute.keyNotes ? keyAttribute.keyNotes : element.keyNotes;
					element.keyDescription = keyAttribute.keyDescription ? keyAttribute.keyDescription : element.keyDescription;
					element.isNewKey = false;
				}
				return element;
			});
		} else {
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					if (key === 'keyDescription' || key === 'dueDate') {
						element.isTyped = true;
						element.isNewKey = false;
					}
					element[key] = value;
				} else {
					element.isTyped = false;
				}
				return element;
			});
		}

		setObjectiveDetail({ ...objectiveDetail, isTyped: false, myGoalsDetails: updatedDetail });
		// if (key === 'keyDescription' || key === 'dueDate') {
		// 	getCallAutoSave({ ...objectiveDetail, isTyped: false, myGoalsDetails: updatedDetail });
		// }
	};

	const handleCloseModal = async (event: any, type: Number) => {
		if (type === 1) {
			if (modalPropsKR.type === 'updateDateForOKR') {
				setmodalPropsKR({ open: false, type: '', message: '', module: '', data: {} });
				updateAlignmentDueDate(modalPropsKR.data.date, modalPropsKR.data.okr);
			} else {
				setmodalPropsKR({ open: false, type: '', message: '', module: '' });
				setKeyRes(false);
			}
		} else {
			setmodalPropsKR({ open: false, type: '', message: '', module: '' });
		}
	};

	const { color } = getOkrProgressDetails({
		value: okr.score || okr.krScore,
		dueDate: okr.dueDate || okr.krDueDate,
	});

	const popperMenu = () => {
		return (
			<OkrPopperMenu
				{...props}
				poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
				okr={okr}
				type={3}
				t={t}
				handleDeleteOkr={handleDeleteOkr}
				KRType={'Standalone'}
				handleAcceptDeclineClick={handleAcceptDeclineClick}
				alignmentMap={true}
				currentUser={currentUser}
				//poperPlacement={'bottom-start'}
				poperContainer={false}
				diagramInstance={props.diagramInstance}
				handleKRClick={openSettingsDrawer}
				keyAttribute={keyAttribute}
				setKeyAttribute={setKeyAttribute}
				keyRes={keyRes}
				// setKeyRes={setKeyRes}
				dataUpdated={dataUpdated}
				setdataUpdated={setdataUpdated}
				goalDetail={dataUpdated}
				setGoalDetail={setdataUpdated}
				handleDrawerClose={handleCloseObjectiveAttribute}
				keyData={dataUpdated.kr}
			/>
		);
	};

	const ultraCompactView = () => {
		return (
			<>
				<Box
					className={
						okr?.krStatusId === Enums.KR_STATUS_PENDING
							? 'alignment-card ultra-compact-view ultra-view-orphan orphan-btn-active'
							: 'alignment-card ultra-compact-view ultra-view-orphan '
					}
				>
					<Box className='objective-section'>
						<Box className='cardHeader'>
							<Box className='cardHeader-col1'>
								<Box className='cardFlag'>
									<img src={krFlag} alt='Kr Flag' />
								</Box>
								<Box className='okr-after-edit'>
									<ListTooltip
										objName={okr?.name || ''}
										description={okr?.keyNotes || ''}
										alignmentMapDescription={true}
										characterCount={18}
										titleClassName={'cardTitle'}
										diagramInstance={props.diagramInstance}
									/>
								</Box>
							</Box>
							<Box className='cardHeader-col2'>
								{!currentUser && okr?.krStatusId === Enums.KR_STATUS_PENDING && (
									<Box className='card-toggle'>
										<Box className='action-message-wrap'>
											<Box className='orphen-action-btn'>
												<OKRButton
													className='button-accept'
													text={t('acceptLabel')}
													handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'accept', 'Standalone')}
												/>
												<OKRButton
													className='button-decline'
													text={t('decline')}
													handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'decline', 'Standalone')}
												/>
											</Box>
											<Box className='action-message'>
												<InfoIcon />
											</Box>
										</Box>
									</Box>
								)}
								{okr?.krStatusId === Enums.KR_STATUS_ACCEPTED && (
									<Box className='progressText'>
										<Typography variant='body1' style={{ color: color }}>
											{okr?.score}%
										</Typography>
									</Box>
								)}
								{popperMenu()}
							</Box>
						</Box>
					</Box>
				</Box>
			</>
		);
	};

	return (
		<>
			{tabFilter === 'ultracompact' ? (
				ultraCompactView()
			) : (
				<React.Fragment>
					<Box
						className={`alignment-card ${tabFilter === 'compact' ? 'compact-view compact-view-orphan' : 'orphan-card'}`}
					>
						<Box className='objective-section wrapper-grey'>
							<Box className='alignment-card-top'>
								<Box className='cardHeader'>
									<Box className='cardHeader-col1'>
										<Box className='cardFlag'>
											<img alt='' src={krFlag} />
										</Box>
										<Box className='okr-after-edit'>
											<ListTooltip
												objName={okr?.name || ''}
												description={okr?.keyNotes || ''}
												alignmentMapDescription={true}
												characterCount={92}
												titleClassName={'cardTitle'}
												diagramInstance={props.diagramInstance}
											/>
										</Box>
									</Box>
									<Box className='cardHeader-col2'>
										{tabFilter === 'compact' && (
											<Box className='progressChart'>
												<OkrProgressBar
													parentOkr={[]}
													okr={okr}
													type={'krAlignmentMap'}
													t={t}
													updateProgress={props.updateProgress}
													showEditLoader={props.showEditLoader}
													currentUser={currentUser}
													okrMasterData={props.okrMasterData}
													diagramInstance={props.diagramInstance}
												/>
											</Box>
										)}
										{popperMenu()}
									</Box>
								</Box>
								<Box className='card-toggle'>
									{tabFilter === 'relaxed' && (
										<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={t('keyResult')} />
									)}
									{okr?.teamName && okr?.teamName.length > 0 ? (
										<Box className='teams-chips'>
											<Chip
												style={{
													backgroundColor: getRandomBackgroundColor(),
													color: getRandomColor(),
												}}
												label={okr.teamName}
												title={okr.teamName}
											/>
										</Box>
									) : (
										<></>
									)}
									{!isLocked &&
										tabFilter === 'relaxed' &&
										!currentUser &&
										((okr.teamId && okr.owner === userDetail.employeeId && okr.owner === okr.employeeId) ||
											(!okr.teamId && userDetail.employeeId === okr.employeeId)) &&
										okr.isMyOkr && (
											<Box className='okr-field-actions' onClick={() => openSettingsDrawer(okr)}>
												<OKRButton className='settings-btn' icon={<SettingsIcon />} title={t('attributesLabel')} />
											</Box>
										)}
									{!currentUser && okr?.krStatusId === Enums.KR_STATUS_PENDING && (
										<Box className='action-message-wrap'>
											<Box className='action-message'>
												<InfoIcon />
												<Typography variant='body2'>{t('actionRequired')}</Typography>
											</Box>

											<Box className='orphen-action-btn'>
												<OKRButton
													className='button-accept'
													text={t('acceptLabel')}
													handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'accept', 'Standalone')}
												/>
												<OKRButton
													className='button-decline'
													text={t('decline')}
													handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'decline', 'Standalone')}
												/>
											</Box>
										</Box>
									)}
									{tabFilter === 'compact' && okr?.krStatusId === Enums.KR_STATUS_ACCEPTED && (
										<List className='card-key-result'>
											<ListItem>
												<IndividualSmallIcon /> <Typography variant='body2'>{okr?.contributorCount}</Typography>
											</ListItem>
										</List>
									)}
								</Box>
							</Box>
							{tabFilter === 'relaxed' && (
								<>
									<Box className='alignedRow'>
										<Box className='usersAligned'>
											<UserAvatarGroup
												{...props}
												loginUserAvatar={okr && okr.okrViewContributors && okr.okrViewContributors[0]}
												contributorDetails={
													okr &&
													okr.okrViewContributors &&
													okr.okrViewContributors.filter((item: any, idx: any) => idx !== 0)
												}
												addButtonClassName='add-btn'
												avatarClassName=''
												isButtonVisible={false}
												handleAddUserClick={() => {}}
												max={3}
												currentUser={currentUser}
												contributorDetailsType={true}
												poperContainer={false}
												contributorClassName={'contributor-details-popover alignmentmap-contributorPopup'}
												diagramInstance={props.diagramInstance}
												alignmentMapTab={true}
											/>
										</Box>

										<Box className='cycleProgress'>
											<Box className='quaterCycle'>
												<Box className='date-settings alignment-date-settings'>
													<Box className='calender-date'>
														{(isLocked ||
															(okr.teamId && okr.owner !== userDetail.employeeId && okr.owner !== okr.employeeId) ||
															(!okr.teamId && userDetail.employeeId !== okr.employeeId)) &&
														!okr.isMyOkr ? (
															getMonthDate(okr?.dueDate)
														) : (
															<DatePicker
																currentCycleEndDate={currentCycleEndDate}
																durationCycleDetail={null}
																value={okr.dueDate}
																handleDateChange={(date: any) => {
																	setmodalPropsKR({
																		open: true,
																		type: 'updateDateForOKR',
																		message: t('updateObjectiveAttribute'),
																		module: 'user',
																		data: { date: date, okr: okr },
																	});
																}}
																name={''}
																showLabel={false}
																minDate={okr?.startDate}
																maxDate={new Date(currentCycleEndDate)}
																error={''}
																helperText={''}
																format='MMM d'
																handleKeyboardButtonClick={() => {}}
																disableToolbar={false}
																handleEndOfMonthDateSelection={null}
															/>
														)}
													</Box>
													<Typography variant='body2'>
														{t('cycle')}: {okr?.cycle}
													</Typography>
												</Box>
											</Box>

											<Box className='progressChart'>
												<OkrProgressBar
													parentOkr={[]}
													okr={okr}
													type={'krAlignmentMap'}
													t={t}
													updateProgress={props.updateProgress}
													showEditLoader={props.showEditLoader}
													currentUser={currentUser}
													okrMasterData={props.okrMasterData}
													diagramInstance={props.diagramInstance}
												/>
											</Box>
										</Box>
									</Box>
									<Box>
										{keyRes && keyData && (
											<KeyResultAttributes
												{...props}
												open={keyRes}
												// keyData={keyData}
												handleDrawerClose={handleCloseObjectiveAttribute}
												isKRAttributeUpdated={true}
												krAttrDateError={krAttrDateError}
												keyAttribute={keyAttribute}
												setKRAttrDateError={setKRAttrDateError}
												goalDetail={dataUpdated}
												objectiveDetail={dataUpdated.okr}
												setKeyAttribute={setKeyAttribute}
												dataUpdated={dataUpdated}
												setdataUpdated={setdataUpdated}
												// setGoalDetail={setdataUpdated}
												keyData={dataUpdated.okr}
											/>
										)}
									</Box>
								</>
							)}
						</Box>
					</Box>
				</React.Fragment>
			)}
			{modalPropsKR.open && (
				<AlertDialog
					module={modalPropsKR.module ? modalPropsKR.module : 'user'}
					message={modalPropsKR.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalPropsKR.open}
				/>
			)}
		</>
	);
};
export default StandaloneCard;
