import { Box, Chip, IconButton, Typography } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import '../../../styles/alignmentMap.scss';
import OKRFlag from '../../../images/okrFlag.svg';
import { IndividualSmallIcon, InfoIcon, LinkIcon, PrivateIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { getMonthDate, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
// import { GoalAttributes } from './GoalAttributes';
import { GoalAttributes } from '../../../components/V2/Goals/GoalAttributes';
import { getDifferenceBetweenDates } from '../../../config/utils';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';
import moment from 'moment';
import { getLocalStorageItem } from '../../../services/StorageService';
import AlertDialog from '../../Common/Dialog';
import { ListTooltip } from '../../OkrAction/ListTooltip';
const year = getLocalStorageItem('currentYear') || null;
const selectedYear = getLocalStorageItem('year') || year;
const cycleId = getLocalStorageItem('cycleId') || 0;

export interface RelaxedCardProps {}

const ObjectiveCard: React.FC<any> = (props: any) => {
	const {
		t,
		currentUser,
		data,
		currentCycleEndDate,
		handleDeleteOkr,
		setOpenDrawer,
		goalDetailObject,
		keyDetailObject,
		setModalProps,
		goalDetail,
		setGoalDetail,
		fetchOkr,
		listOkrResult,
		isLocked,
	} = props;
	const okr = data.data;
	const [openObjectAttribute, setOpenObjectAttribute] = useState(false);
	const [showKr, setShowKr] = useState(false);
	const [modalPropsKR, setmodalPropsKR] = useState<any>({ open: false, type: '', message: '' });

	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);

	const defaultGaolDateError = { error: '', helperText: '', type: '' };
	const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [loader, setLoader] = useState<Boolean>(false);
	const [goalAttrDateError, setGaolAttrDateError] = useState<any>(defaultGaolDateError);
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [keyAttribute, setKeyAttribute] = useState<any>({});
	const [keyRes, setKeyRes] = useState<boolean>(false);
	const [dataUpdated, setdataUpdated] = useState<any>({});

	// const year = getLocalStorageItem('currentYear');
	const [krLoader, setKrLoader] = useState<Boolean>(false);
	const [keyData, setKeyData] = useState<any>({});
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');

	const handleKRClick = async (krObj: any, okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(listOkrResult));
		let currentORK = okrs.myGoalOkrResponses.filter((item: any) => item.goalObjectiveId === okrObj.objectiveId);
		let getKR = currentORK[0].myGoalsDetails.filter((kr: any) => kr.goalKeyId === krObj.krId);
		let obj = {
			kr: getKR[0],
			okr: currentORK[0],
			actionType: 'editKR',
			goalDetail: {},
			showAttributeDrawer: true,
		};
		getKR[0] = {
			...getKR[0],
			contributors: getKR[0].contributors.filter(
				(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
			),
		};
		setKeyRes(true);
		setKeyAttribute(getKR[0]);
		setdataUpdated(obj);
	};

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

		// setObjectiveDetail({ ...objectiveDetail, isTyped: false, myGoalsDetails: updatedDetail });
		// if (key === 'keyDescription' || key === 'dueDate') {
		// 	getCallAutoSave({ ...objectiveDetail, isTyped: false, myGoalsDetails: updatedDetail });
		// }
	};

	const handleDrawerClose = async (_event: any, type: String) => {
		setShowKr(false);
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
						setKrLoader(true);
						const response = await props.updateKrAttributes(data);
						if (response && response.data && response.data.status === 200) {
							setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
							setKrLoader(false);
							setGoalDetail({});
							setdataUpdated({});
							setShowKr(false);
							props.fetchOkr();
							if (props.tabValue === 0) {
								props.getAlignmentData();
							} else if (props.tabValue === 1) {
								const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
								props.fetchTeamsAlignmentMap(data);
							}
						} else {
							setSnackbarProps({
								show: true,
								message: t('someErrorOccurred'),
								variant: 'error',
							});
							setKrLoader(false);
						}
						setKRAttrDateError(defaultKRDateError);
						setOpenDrawer(false);
						setKeyAttribute({});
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
		if ((dataUpdated && dataUpdated.actionType === 'editKR') || dataUpdated.actionType === 'addNewKr') {
			const keyDetailsRes = dataUpdated?.okr.assignmentTypeId === 1 ? dataUpdated.okr : dataUpdated.kr;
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

	/* useEffect(() => {
		setShowKr(false);
		const { showAttributeDrawer, actionType, okr } = goalDetail || {};
		
		console.log('updated goal details', goalDetail, openObjectAttribute, actionType)
		if (showAttributeDrawer && actionType === 'editGoal') {
			// setGoalsAttribute(okr);
			// setOpenDrawer(true);
			setOpenObjectAttribute(true);
		} 
		// else if (openObjectAttribute && (actionType === 'editKr' || actionType === 'addNewKr')) {
		// 	setObjectiveDetail(okr);
		// 	setShowKr(true);
		// }

		return () => {
			setShowKr(false);
		};
	}, [goalDetail]); */

	const handleCloseObjectiveAttribute = async (event: any, type: String) => {
		// setShowKr(false);
		setGaolAttrDateError(defaultGaolDateError);
		if (type === 'save') {
			setSnackbarProps({});
			const datesDifferenceInDays = moment(
				new Date(goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate || new Date())
			).isAfter(
				new Date(goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate || new Date()),
				'days'
			);
			if (Boolean(datesDifferenceInDays)) {
				setGaolAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateDueDateError'),
					type: 'dueDate',
				});
			} else {
				if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
					if (validGoalAttributeAlignmentForm(goalsAttribute)) {
						setKrLoader(true);
						const data = { ...goalsAttribute };
						const response = await props.updateGoalAttributes(data);
						if (response && response.data && response.data.status === 200) {
							setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
							setKrLoader(false);
							// setIsSaveDisabled(true);
							setGaolAttrDateError(defaultGaolDateError);
							// setOpenDrawer(false);
							setOpenObjectAttribute(false);
							setGoalsAttribute({});
							// setGoalDetail({});
							setdataUpdated({});
							fetchOkr();
							if (props.tabValue === 0) {
								props.getAlignmentData();
							} else if (props.tabValue === 1) {
								const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
								props.fetchTeamsAlignmentMap(data);
							}
						}
					}
				} else {
					if (validGoalAttributeAlignmentForm(goalsAttribute)) {
						if (goalsAttribute.teamOkrRequests?.length > 0) {
							objectiveDetail.goalTypeId = 1;
						}
						setObjectiveDetail({
							...objectiveDetail,
							objectiveName: goalsAttribute.objectiveName
								? goalsAttribute.objectiveName
								: objectiveDetail.objectiveName,
							isPrivate:
								goalsAttribute.isPrivate === false
									? goalsAttribute.isPrivate
									: objectiveDetail.isPrivate
									? objectiveDetail.isPrivate
									: goalsAttribute.isPrivate,
							objectiveDescription: goalsAttribute.objectiveDescription
								? goalsAttribute.objectiveDescription
								: objectiveDetail.objectiveDescription,
							startDate: goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate,
							endDate: goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate,
							myGoalsDetails: goalsAttribute.myGoalsDetails
								? goalsAttribute.myGoalsDetails
								: objectiveDetail.myGoalsDetails,
							teamOkrRequests: goalsAttribute.teamOkrRequests
								? goalsAttribute.teamOkrRequests
								: objectiveDetail.teamOkrRequests,
						});
						setIsSaveDisabled(true);
						setGaolAttrDateError(defaultGaolDateError);
						setOpenObjectAttribute(false);
						setGoalsAttribute({});
					}
				}
			}
		} else if (type === 'close') {
			// setShowKr(false);
			// setGoalDetail({});
			// if (!isGoalAttributeUpdated()) {
			// 	setModalProps({
			// 		open: true,
			// 		type: 'GoalAttr',
			// 		message: t('unSavedItemAlert'),
			// 		module: 'user',
			// 		details: { id: '' },
			// 	});
			// } else {
				setGoalsAttribute({});
				setOpenObjectAttribute(false);
			// }
		}
	};

	const validGoalAttributeAlignmentForm = (formAlignData: any) => {
		if (!formAlignData.objectiveName) {
			setGaolAttrDateError({
				helperText: t('objectiveNameError'),
				type: 'objectiveName',
				error: t('objectiveNameError'),
			});
			return false;
		} else if (formAlignData.objectiveName?.trim() === '') {
			setGaolAttrDateError({
				type: 'objectiveName',
				helperText: t('objectiveNameError'),
				error: t('objectiveNameError'),
			});
			return false;
		}
		return true;
	};

	const handleKebabClick = (kr: any, type: any) => {
		// let krDlt = okr.filter((item:any ) => item.goalObjectiveId)
		if (type === 2) {
			setKeyData(okr);
		} else if (type === 4) {
			setKeyData(kr);
		}
	};

	useEffect(() => {
		setGoalsAttribute(okr);
		// setGoalDetail({ ...goalDetail, actionType: 'editGoal', showAttributeDrawer: true });
	}, []);

	const isTeamArraySame = () => {
		//This check is here for only 1 team as of now;
		let isSame = true;
		if (goalsAttribute.teamOkrRequests.length != objectiveDetail.teamOkrRequests.length) {
			isSame = false;
		} else if (goalsAttribute.teamOkrRequests.length === 0 && objectiveDetail.teamOkrRequests.length === 0) {
			isSame = true;
		} else if (!goalsAttribute.teamOkrRequests[0].id && objectiveDetail.teamOkrRequests[0].id) {
			isSame = false;
		} else if (goalsAttribute.teamOkrRequests[0].id != objectiveDetail.teamOkrRequests[0].id) {
			isSame = false;
		}
		return isSame;
	};

	const isGoalAttributeUpdated = () => {
		let isUpdated =
			(goalsAttribute.objectiveDescription &&
				objectiveDetail.objectiveDescription !== goalsAttribute.objectiveDescription) ||
			objectiveDetail.objectiveName !== goalsAttribute.objectiveName ||
			(goalsAttribute.startDate && objectiveDetail.startDate !== goalsAttribute.startDate) ||
			(goalsAttribute.endDate && objectiveDetail.endDate !== goalsAttribute.endDate) ||
			objectiveDetail.isPrivate !== goalsAttribute?.isPrivate ||
			(goalsAttribute?.linkedObjectiveId && objectiveDetail.linkedObjectiveId !== goalsAttribute?.linkedObjectiveId) ||
			(goalsAttribute?.owner && objectiveDetail.owner !== goalsAttribute?.owner);
		if (!isUpdated && goalsAttribute.goalTypeId && goalsAttribute.goalTypeId != objectiveDetail.goalTypeId) {
			isUpdated =
				goalsAttribute.goalTypeId !== 1 ||
				(goalsAttribute.teamOkrRequests !== undefined &&
					goalsAttribute.teamOkrRequests !== null &&
					goalsAttribute.teamOkrRequests.length !== 0 &&
					!isTeamArraySame());
		} else if (
			!isUpdated &&
			goalsAttribute.goalTypeId == 1 &&
			objectiveDetail.goalTypeId == 1 &&
			goalsAttribute.teamOkrRequests !== undefined &&
			objectiveDetail.teamOkrRequests !== undefined
		) {
			isUpdated = !isTeamArraySame();
		}
		if (goalsAttribute.goalTypeId == 2 || objectiveDetail.goalTypeId == 2) {
			//isUpdated = true;
		}
		return !isUpdated;
	};

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		if (okr.objectiveId > 0) {
			Promise.allSettled([props.getOkrDetail(okr.objectiveId), props.getKrDetail(kr.krId)]).then((response: any) => {
				if (response) {
					let getOKRDetail =
						Boolean(response) && response.length && response[0] && response[0].value ? response[0].value : '';
					let getKRDetail =
						Boolean(response) && response.length && response[1] && response[1].value ? response[1].value : '';
					if (getOKRDetail.status === 200 && getKRDetail.status === 200) {
						if (getKRDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
							setOpenDrawer({
								open: true,
								okr: getOKRDetail.data.entity,
								kr: getKRDetail.data.entity,
								type: type,
								KRType: 'WithParent',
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
				}
			});
		}
	};

	const openSettingsDrawer = async (okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(listOkrResult));
		let currentORK = okrs.myGoalOkrResponses.filter((item: any) => item.goalObjectiveId === okrObj.objectiveId);
		let getKR = currentORK[0].myGoalsDetails;

		// getKR[0] = {
		// 	...getKR[0],
		// 	contributors: getKR[0].contributors.filter(
		// 		(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
		// 	),
		// };

		currentORK[0] = {
			...currentORK[0],
			myGoalsDetails: currentORK[0].myGoalsDetails.map((i: any) => ({
				...i,
				contributors: i.contributors.filter((item: any) => !item.isSource && item.employeeId !== userDetail.employeeId),
			})),
		};

		let obj = {
			kr: getKR,
			okr: currentORK[0],
			actionType: 'editGoal',
			goalDetail: {},
			showAttributeDrawer: true,
		};

		// console.log(getKR, currentORK[0].myGoalsDetails);
		setGoalsAttribute(currentORK[0]);
		setOpenObjectAttribute(true);
		setdataUpdated(obj);
		// setGoalDetail(obj);
	};

	const handleCloseModal = async (event: any, type: Number) => {
		if (type === 1) {
			setmodalPropsKR({ open: false, type: '', message: '', module: '' });
			setKeyRes(false);
		} else {
			setmodalPropsKR({ open: false, type: '', message: '', module: '' });
		}
	};

	return (
		<React.Fragment>
			<Box className='alignment-card relaxed-card'>
				<Box className='objective-section'>
					<Box className='alignment-card-top'>
						<Box className='cardHeader'>
							<Box className='cardHeader-col1'>
								<Box className='cardFlag'>
									<img src={OKRFlag} alt={'Okr flag'} />
								</Box>
								<Box className='okr-after-edit'>
									<ListTooltip
										objName={okr?.name || ''}
										description={okr?.objectiveDescription || ''}
										alignmentMapDescription={true}
										characterCount={86}
										titleClassName={'cardTitle'}
										currentUser={currentUser}
									/>
								</Box>
							</Box>

							<Box className='cardHeader-col2'>
								{okr.okrViewKeyResults &&
									okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && (
										<OkrPopperMenu
											{...props}
											poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
											okr={okr}
											type={1}
											t={t}
											currentUser={currentUser}
											handleDeleteOkr={handleDeleteOkr}
											alignmentMap={true}
											poperPlacement={'bottom-start'}
											poperContainer={false}
											openSettingsDrawer={openSettingsDrawer}
											dataUpdated={dataUpdated}
											setdataUpdated={setdataUpdated}
											goalDetail={goalDetail}
											setGoalDetail={setGoalDetail}
											isLocked={isLocked}
										/>
									)}
							</Box>
						</Box>
						<Box className='card-toggle'>
							{okr?.teamName && okr?.teamName.length > 0 ? (
								<Box className='teams-chips'>
									<Chip
										style={{
											backgroundColor: getRandomBackgroundColor(okr.backGroundColorCode),
											color: getRandomColor(okr.colorCode),
										}}
										label={okr.teamName}
										title={okr.teamName}
									/>
								</Box>
							) : (
								<Fragment>
									{okr?.isPrivate === false ? (
										<OKRButton className='button-gray-kr ' text={'Individual'} icon={<IndividualSmallIcon />} />
									) : (
										<OKRButton className='button-gray-kr ' text={'Private'} icon={<PrivateIcon />} />
									)}
								</Fragment>
							)}
							{okr.okrViewKeyResults &&
								okr.okrViewKeyResults.find((item: any) => item.krStatusId === Enums.KR_STATUS_PENDING) && (
									<Box className='action-message-wrap'>
										<Box className='action-message'>
											<InfoIcon />
											<Typography variant='body2'>Action Required</Typography>
										</Box>
									</Box>
								)}
							{!isLocked &&
								!currentUser &&
								((okr.teamId && okr.owner === userDetail.employeeId && okr.owner === okr.employeeId) ||
									(!okr.teamId && userDetail.employeeId === okr.employeeId)) &&
								okr.okrViewKeyResults &&
								okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && (
									<Box className='okr-field-actions' onClick={() => openSettingsDrawer(okr)}>
										<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
									</Box>
								)}
						</Box>
					</Box>
					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<UserAvatarGroup
								{...props}
								loginUserAvatar={okr.okrViewContributors && okr.okrViewContributors[0]}
								contributorDetails={
									okr.okrViewContributors && okr.okrViewContributors.filter((item: any, idx: any) => idx !== 0)
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								max={3}
								currentUser={currentUser}
								contributorDetailsType={true}
								isOnHoverVisible={true}
								poperContainer={false}
								contributorClassName={'contributor-details-popover alignmentmap-contributorPopup'}
							/>
						</Box>

						<Box className='cycleProgress'>
							<Box className='quaterCycle'>
								<Box className='date-settings alignment-date-settings'>
									<Box className='calender-date'>{getMonthDate(okr?.dueDate)}</Box>
									<Typography variant='body2'>Cycle: {okr?.cycle}</Typography>
								</Box>
							</Box>

							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className={`${props.tabValue !== 1 && 'hidden-kr-list'} hidden-kr-list kr-list`}>
					{okr.okrViewKeyResults &&
						okr.okrViewKeyResults.map((kr: any, index: Number) => (
							<Box className='kr-item' key={`kr_${kr?.krId}`}>
								{/*{okr?.parent !== '' && (
									<IconButton className='connect-icon connect-icon-link'>
										<LinkIcon />
									</IconButton>
								)}*/}
								<Box className='kr-item-col1'>
									<img src={krFlag} alt='kr flag' />
									<ListTooltip
										objName={kr?.krName || ''}
										description={kr?.keyNotes || ''}
										alignmentMapDescription={true}
										characterCount={37}
										titleClassName={'kr-details'}
										currentUser={currentUser}
									/>
								</Box>
								<Box className='kr-item-col2'>
									<OkrProgressBar
										parentOkr={okr}
										okr={kr}
										type={'krAlignmentMap'}
										t={t}
										updateProgress={props.updateProgress}
										showEditLoader={props.showEditLoader}
										currentUser={currentUser}
										okrMasterData={props.okrMasterData}
									/>

									{kr.krStatusId === Enums.KR_STATUS_PENDING ? (
										<OkrPopperMenu
											{...props}
											poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
											okr={okr}
											kr={kr}
											type={4}
											t={t}
											handleDeleteOkr={handleDeleteOkr}
											KRType={'WithParent'}
											alignmentMap={true}
											handleAcceptDeclineClick={handleAcceptDeclineClick}
											currentUser={currentUser}
											poperPlacement={'bottom-start'}
											poperContainer={false}
											handleKRClick={handleKRClick}
											keyAttribute={keyAttribute}
											setKeyAttribute={setKeyAttribute}
											keyRes={keyRes}
											// setKeyRes={setKeyRes}
											dataUpdated={dataUpdated}
											setdataUpdated={setdataUpdated}
											goalDetail={dataUpdated}
											setGoalDetail={setdataUpdated}
											handleDrawerClose={handleDrawerClose}
											keyData={dataUpdated.kr}
											handleKebabClick={handleKebabClick}
											loader={krLoader}
											showKr={showKr}
											isLocked={isLocked}
										/>
									) : (
										<OkrPopperMenu
											{...props}
											poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
											okr={okr}
											kr={kr}
											type={2}
											t={t}
											handleDeleteOkr={handleDeleteOkr}
											alignmentMap={true}
											currentUser={currentUser}
											poperPlacement={'bottom-start'}
											poperContainer={false}
											handleKRClick={handleKRClick}
											keyAttribute={keyAttribute}
											setKeyAttribute={setKeyAttribute}
											keyRes={keyRes}
											// setKeyRes={setKeyRes}
											showKr={showKr}
											dataUpdated={dataUpdated}
											setdataUpdated={setdataUpdated}
											goalDetail={dataUpdated}
											setGoalDetail={setdataUpdated}
											handleDrawerClose={handleDrawerClose}
											keyData={dataUpdated.kr}
											loader={krLoader}
											handleKebabClick={handleKebabClick}
											isLocked={isLocked}
										/>
									)}
								</Box>
							</Box>
						))}

					{/* {openObjectAttribute && ( */}
					<GoalAttributes
						currentCycleEndDate={currentCycleEndDate}
						open={openObjectAttribute}
						handleDrawerClose={handleCloseObjectiveAttribute}
						objectiveDetail={objectiveDetail}
						t={t}
						{...props}
						isGoalAttributeUpdated={isGoalAttributeUpdated}
						setIsSaveDisabled={setIsSaveDisabled}
						setGoalsAttribute={setGoalsAttribute}
						goalsAttribute={goalsAttribute}
						loader={krLoader}
						goalAttrDateError={goalAttrDateError}
						setGaolAttrDateError={setGaolAttrDateError}
						setdataUpdated={setdataUpdated}
						goalDetail={dataUpdated}
						setGoalDetail={setdataUpdated}
					/>
					{/* )} */}
				</Box>
			</Box>

			{modalPropsKR.open && (
				<AlertDialog
					module={modalPropsKR.module ? modalPropsKR.module : 'user'}
					message={modalPropsKR.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalPropsKR.open}
				/>
			)}
		</React.Fragment>
	);
};

export default ObjectiveCard;
