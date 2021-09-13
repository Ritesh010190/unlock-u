import { Box, Chip, IconButton, Tooltip, Typography } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import '../../../styles/alignmentMap.scss';
import { IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import { Enums } from '../../../config/enums';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { getMonthDate, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';
import { ListTooltip } from '../../OkrAction/ListTooltip';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { getLocalStorageItem } from '../../../services/StorageService';
// import { GoalAttributes } from '../../../components/V2/Goals/GoalAttributes';
import { KeyResultAttributes } from '../../../components/V2/Goals/KeyResult/KeyResultAttributes';
import moment from 'moment';
import { getDifferenceBetweenDates } from '../../../config/utils';

const year = getLocalStorageItem('currentYear') || null;
const selectedYear = getLocalStorageItem('year') || year;
const cycleId = getLocalStorageItem('cycleId') || 0;

const StandaloneCard: React.FC<any> = (props: any) => {
	const {
		// currentCycleEndDate,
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
		goalDetail,
		fetchOkr,
	} = props;
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const okr = data.data;
	// const keyData = okr;

	const [openObjectAttribute, setOpenObjectAttribute] = useState(false);
	const [dataUpdated, setdataUpdated] = useState<any>({});
	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const defaultGaolDateError = { error: '', helperText: '', type: '' };
	const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [loader, setLoader] = useState<Boolean>(false);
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

	const openSettingsDrawer = async (okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(listOkrResult));
		if (okrs && okrs.myGoalOkrResponses && okrs.myGoalOkrResponses.length) {
			console.log(okrs, okrObj);
			let currentORK = okrs.myGoalOkrResponses.filter((item: any) => item.goalKeyId === okrObj.objectiveId);
			let getKR = currentORK[0].myGoalsDetails;
			currentORK[0] = {
				...currentORK[0],
				contributors: currentORK[0].contributors.filter(
					(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
				),
			};

			let obj = {
				kr: currentORK[0],
				okr: getKR,
				actionType: 'editKR',
				goalDetail: {},
				showAttributeDrawer: true,
			};
			console.log(obj);
			setGoalsAttribute(currentORK[0]);
			setKeyRes(true);
			setKeyAttribute(currentORK[0]);
			setdataUpdated(obj);
		}
	};

	const handleCloseObjectiveAttribute = async (event: any, type: String) => {
		// setShowKr(false);
		debugger;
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
							// setKrLoader(false);
							// setGoalDetail({});
							// setdataUpdated({});
							// setShowKr(false);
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

	return (
		<React.Fragment>
			<Box className='alignment-card orphan-card '>
				<Box className='objective-section wrapper-grey'>
					<Box className='alignment-card-top'>
						<Box className='cardHeader'>
							{/* {okr?.isContributorExist === true && (
								<IconButton className='connect-icon connect-icon-first'>
									<IndividualSmallIcon />
								</IconButton>
							)}
							<IconButton className='connect-icon connect-icon-link'>
								<LinkIcon />
							</IconButton> */}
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
								/>
							</Box>
						</Box>
						<Box className='card-toggle'>
							<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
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
								!currentUser &&
								((okr.teamId && okr.owner === userDetail.employeeId && okr.owner === okr.employeeId) ||
									(!okr.teamId && userDetail.employeeId === okr.employeeId)) &&
								okr.isMyOkr && (
									<Box className='okr-field-actions' onClick={() => openSettingsDrawer(okr)}>
										<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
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
											text={'Accept'}
											handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'accept', 'Standalone')}
										/>
										<OKRButton
											className='button-decline'
											text={'Decline'}
											handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'decline', 'Standalone')}
										/>
									</Box>
								</Box>
							)}
						</Box>
					</Box>
					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<UserAvatarGroup
								{...props}
								loginUserAvatar={okr && okr.okrViewContributors && okr.okrViewContributors[0]}
								contributorDetails={
									okr && okr.okrViewContributors && okr.okrViewContributors.filter((item: any, idx: any) => idx !== 0)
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
									<Box className='calender-date'>{getMonthDate(okr?.dueDate)} </Box>
									<Typography variant='body2'>Cycle: {okr?.cycle}</Typography>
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
						{console.log('keyData', keyData)}
						{keyRes && keyData && (
							<KeyResultAttributes
								open={keyRes}
								keyData={keyData}
								handleDrawerClose={handleCloseObjectiveAttribute}
								isKRAttributeUpdated={true}
								krAttrDateError={krAttrDateError}
								keyAttribute={keyAttribute}
								setKRAttrDateError={setKRAttrDateError}
								goalDetail={goalDetail}
								objectiveDetail={okr}
								setKeyAttribute={setKeyAttribute}
								{...props}
							/>
						)}
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};
export default StandaloneCard;
