import { Box, Chip, Collapse, List, ListItem, Typography } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import '../../../styles/alignmentMap.scss';
import OKRFlag from '../../../images/okrFlag.svg';
import { IndividualSmallIcon, InfoIcon, PrivateIcon } from '../../../config/svg/CommonSvg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import {
	formatDate,
	getRandomBackgroundColor,
	getRandomColor,
	getUserDetails,
	getTeamFilterQueryString,
} from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { GoalAttributes } from '../../../components/V2/Goals/GoalAttributes';
import { getMonthDate } from '../../../config/utils';
import moment from 'moment';
import { getLocalStorageItem } from '../../../services/StorageService';
import AlertDialog from '../../Common/Dialog';
import { ListTooltip } from '../../OkrAction/ListTooltip';
import DatePicker from '../../Common/DatePicker';
import { useSnackbar } from 'notistack';
import KrResultItemCard from './KrResultItemCard';
import UltraCompactObjectiveCard from './UltraCompactObjectiveCard';

const year = getLocalStorageItem('currentYear') || null;
const selectedYear = getLocalStorageItem('year') || year;
const cycleId = getLocalStorageItem('cycleId') || 0;

export interface RelaxedCardProps { }

const ObjectiveCard: React.FC<any> = (props: any) => {
	const {
		t,
		currentUser,
		data,
		tabFilter,
		currentCycleEndDate,
		handleDeleteOkr,
		// setOpenDrawer,
		goalDetailObject,
		keyDetailObject,
		// setModalProps,
		goalDetail,
		setGoalDetail,
		fetchOkr,
		listOkrResult,
		isLocked,
		updateGoalDueDate,
		teamOkrFilterData,
	} = props;
	const okr = data.data;
	const [openObjectAttribute, setOpenObjectAttribute] = useState(false);
	// const [showKr, setShowKr] = useState(false);
	const [modalPropsKR, setmodalPropsKR] = useState<any>({ open: false, type: '', message: '' });
	const [modalDate, setmodalDate] = useState<any>({ open: false, type: '', message: '' });

	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	// const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);

	const defaultGaolDateError = { error: '', helperText: '', type: '' };
	const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [loader, setLoader] = useState<Boolean>(false);
	const [goalAttrDateError, setGaolAttrDateError] = useState<any>(defaultGaolDateError);
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	// const [keyAttribute, setKeyAttribute] = useState<any>({});
	const [keyRes, setKeyRes] = useState<boolean>(false);
	const [dataUpdated, setdataUpdated] = useState<any>({});

	// const year = getLocalStorageItem('currentYear');
	const [krLoader, setKrLoader] = useState<Boolean>(false);
	// const [keyData, setKeyData] = useState<any>({});
	const userDetail: any = getUserDetails();
	const { enqueueSnackbar } = useSnackbar();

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
						if (data.linkedObjective && data.linkedObjective.objectiveId && !data.linkedObjectiveId) {
							data.linkedObjectiveId = data.linkedObjective.objectiveId;
						}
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
								const teamFilter = getTeamFilterQueryString(teamOkrFilterData);
								const data = `empId=${userDetail && userDetail.employeeId
									}&cycle=${cycleId}&year=${selectedYear}${teamFilter}`;
								props.fetchTeamsAlignmentMap(data);
							}
						} else if (response && response.data && response.data.status === 400) {
							setKrLoader(false);
							const responseAPI = response.data.messageList;
							const keys = Object.keys(responseAPI);
							const messages = keys.map((item) => responseAPI[item]);
							enqueueSnackbar(`${messages} `, {
								variant: 'error',
								autoHideDuration: 5000,
								TransitionComponent: Collapse,
							});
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
						// setIsSaveDisabled(true);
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

	useEffect(() => {
		setGoalsAttribute(okr);
		// setGoalDetail({ ...goalDetail, actionType: 'editGoal', showAttributeDrawer: true });
	}, []);

	const isTeamArraySame = (goal: any, objective: any) => {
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
			if (goalNew.goalTypeId == 1 && goalPrev.teamOkrRequests && goalPrev.teamOkrRequests.length > 0) {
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

	const openSettingsDrawer = async (okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(listOkrResult));
		if (okrs && okrs.myGoalOkrResponses && okrs.myGoalOkrResponses.length) {
			let currentORK = okrs.myGoalOkrResponses.filter((item: any) => item.goalObjectiveId === okrObj.objectiveId);
			let getKR = currentORK[0].myGoalsDetails;

			currentORK[0] = {
				...currentORK[0],
				myGoalsDetails: currentORK[0].myGoalsDetails.map((i: any) => ({
					...i,
					contributors: i.contributors.filter(
						(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
					),
				})),
			};

			let obj = {
				kr: getKR,
				okr: currentORK[0],
				actionType: 'editGoal',
				goalDetail: {},
				showAttributeDrawer: true,
			};

			setGoalsAttribute(currentORK[0]);
			setOpenObjectAttribute(true);
			setdataUpdated(obj);
		}
	};

	const handleCloseModal = async (event: any, type: Number) => {
		if (type === 1) {
			if (modalPropsKR.type === 'updateDateForOKR') {
				setmodalPropsKR({ open: false, type: '', message: '', module: '', data: {} });
				updateAlignmentDueDate(modalPropsKR.data.date, modalPropsKR.data.okr);
			} else {
				setmodalPropsKR({ open: false, type: '', message: '', module: '', data: {} });
				setKeyRes(false);
			}
		}
		setmodalPropsKR({ open: false, type: '', message: '', module: '' });
		setmodalDate({ open: false, type: '', message: '', module: '' });
	};

	const updateAlignmentDueDate = async (dueDate: any, okr: any) => {
		const data = {
			goalType: 1,
			goalId: okr.objectiveId,
			endDate: formatDate(dueDate),
			startDate: formatDate(okr.startDate),
		};
		const response = await props.updateObjetciveDueDate(data);
		if (response && response.data && response.data.status === 200) {
			fetchOkr();
			if (props.tabValue === 0) {
				props.getAlignmentData();
			} else if (props.tabValue === 1) {
				const teamFilter = getTeamFilterQueryString(teamOkrFilterData);
				const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}${teamFilter}`;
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

	return (
		<React.Fragment>
			<Box className={'bg'}>
				{(tabFilter === 'compact' || tabFilter === 'relaxed') && <Box
					className={`alignment-card ${tabFilter === 'compact' && okr?.activeNode !== true
						? 'compact-view no-active'
						: tabFilter === 'compact' && okr?.activeNode === true
							? 'relaxed-card relaxed-card-active'
							: 'relaxed-card'
						}`}
				>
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
											characterCount={tabFilter === 'compact' && okr?.activeNode !== true ? 68 : 86}
											titleClassName={'cardTitle'}
											currentUser={currentUser}
											diagramInstance={props.diagramInstance}
										/>
									</Box>
								</Box>

								<Box className='cardHeader-col2'>
									{tabFilter === 'compact' && (
										<Box
											className={`progressChart ${okr.okrViewKeyResults &&
												okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2)
												? ' '
												: 'no-kabab'
												}`}
										>
											<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
										</Box>
									)}
									{okr.okrViewKeyResults &&
										// ((!okr.isMyOkr && !okr.isVirtualLink) || (okr.isMyOkr && okr.isVirtualLink)) &&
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
												//poperPlacement={'bottom-start'}
												poperContainer={false}
												openSettingsDrawer={openSettingsDrawer}
												dataUpdated={dataUpdated}
												setdataUpdated={setdataUpdated}
												goalDetail={goalDetail}
												setGoalDetail={setGoalDetail}
												isLocked={isLocked}
												diagramInstance={props.diagramInstance}
											/>
										)}
								</Box>
							</Box>
							{tabFilter === 'compact' && (
								<Box className='card-toggle card-toggle-compact'>
									<List className='card-key-result'>
										<ListItem>
											<Typography variant='body2'>{`${(okr.okrViewKeyResults && okr.okrViewKeyResults.length) || 0} ${t(
												'keyResults'
											)}`}</Typography>
										</ListItem>
										<ListItem>
											<IndividualSmallIcon /> <Typography variant='body2'>{okr?.contributorCount}</Typography>
										</ListItem>
									</List>
									{okr.okrViewKeyResults &&
										okr.okrViewKeyResults.find((item: any) => item.krStatusId === Enums.KR_STATUS_PENDING) && (
											<Box className='action-message-wrap'>
												<Box className='action-message'>
													<InfoIcon />
													<Typography variant='body2'>{t('actionRequired')}</Typography>
												</Box>
											</Box>
										)}
								</Box>
							)}
							<Box className='card-toggle card-toggle-relaxed'>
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
											<OKRButton className='button-gray-kr ' text={t('individualLabel')} icon={<IndividualSmallIcon />} />
										) : (
											<OKRButton className='button-gray-kr ' text={t('privateLabel')} icon={<PrivateIcon />} />
										)}
									</Fragment>
								)}
								{okr.okrViewKeyResults &&
									okr.okrViewKeyResults.find((item: any) => item.krStatusId === Enums.KR_STATUS_PENDING) && (
										<Box className='action-message-wrap'>
											<Box className='action-message'>
												<InfoIcon />
												<Typography variant='body2'>{t('actionRequired')}</Typography>
											</Box>
										</Box>
									)}
								{!isLocked &&
									!currentUser &&
									((okr.teamId && okr.owner === userDetail.employeeId && okr.owner === okr.employeeId) ||
										(!okr.teamId && userDetail.employeeId === okr.employeeId)) &&
									okr.okrViewKeyResults &&
									okr.isMyOkr &&
									okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && (
										<Box className='okr-field-actions' onClick={() => openSettingsDrawer(okr)}>
											<OKRButton className='settings-btn' icon={<SettingsIcon />} title={t('attributesLabel')} />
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
									diagramInstance={props.diagramInstance}
									alignmentMapTab={true}
								/>
							</Box>

							<Box className='cycleProgress'>
								<Box className='quaterCycle'>
									<Box className='date-settings alignment-date-settings'>
										<Box className={`calender-date ${okr?.isMyOkr !== true ? 'no-click' : ''}`}>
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
													handleKeyboardButtonClick={() => { }}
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
									<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
								</Box>
							</Box>
						</Box>
					</Box>
					<Box>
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
					</Box>
					<Box className={`alignment-kr-card relaxed-card ${props.tabFilter === 'compact' ? 'compact-kr-view' : ''}`}>
						<Box className='alignment-kr kr-list'>
							{okr && tabFilter == 'relaxed' && okr.okrViewKeyResults
								&& okr.okrViewKeyResults.map((krItem: any) => (
									<KrResultItemCard
										{...props}
										krItem={krItem}
									/>
								))}
						</Box>
					</Box>
				</Box>
				}
				{tabFilter === 'ultracompact' &&
					<UltraCompactObjectiveCard
						{...props}
					/>
				}
			</Box>

			{modalDate.open && (
				<AlertDialog
					module={modalDate.module ? modalDate.module : 'user'}
					message={modalDate.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalDate.open}
				/>
			)}
		</React.Fragment>
	);
};

export default ObjectiveCard;
