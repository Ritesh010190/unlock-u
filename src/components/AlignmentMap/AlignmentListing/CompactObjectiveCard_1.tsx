import { Box, List, ListItem, Typography } from '@material-ui/core';
import React, { useState } from 'react';
import { IndividualSmallIcon, InfoIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { ListTooltip } from '../../OkrAction/ListTooltip';
import { getLocalStorageItem } from '../../../services/StorageService';
import { GoalAttributes } from '../../../components/V2/Goals/GoalAttributes';
import { Enums } from '../../../config/enums';
import moment from 'moment';
const year = getLocalStorageItem('currentYear') || null;
const selectedYear = getLocalStorageItem('year') || year;
const cycleId = getLocalStorageItem('cycleId') || 0;

export interface CompactObjectveCardProps {}

const CompactObjectveCard: React.FC<any> = (props: any) => {
	const {
		t,
		currentUser,
		data,
		handleDeleteOkr,
		goalDetailObject,
		keyDetailObject,
		goalDetail,
		setGoalDetail,
		fetchOkr,
		listOkrResult,
		currentCycleEndDate,
		isLocked,
	} = props;
	const okr = data.data;

	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const [openObjectAttribute, setOpenObjectAttribute] = useState(false);
	const defaultGaolDateError = { error: '', helperText: '', type: '' };
	const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [goalAttrDateError, setGaolAttrDateError] = useState<any>(defaultGaolDateError);
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [dataUpdated, setdataUpdated] = useState<any>({});
	const [krLoader, setKrLoader] = useState<Boolean>(false);
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');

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

	const isTeamArraySame = () => {
		//This check is here for only 1 team as of now;
		let isSame = true;
		if (goalsAttribute.teamOkrRequests.length !== objectiveDetail.teamOkrRequests.length) {
			isSame = false;
		} else if (goalsAttribute.teamOkrRequests.length === 0 && objectiveDetail.teamOkrRequests.length === 0) {
			isSame = true;
		} else if (!goalsAttribute.teamOkrRequests[0].id && objectiveDetail.teamOkrRequests[0].id) {
			isSame = false;
		} else if (goalsAttribute.teamOkrRequests[0].id !== objectiveDetail.teamOkrRequests[0].id) {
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
		if (!isUpdated && goalsAttribute.goalTypeId && goalsAttribute.goalTypeId !== objectiveDetail.goalTypeId) {
			isUpdated =
				goalsAttribute.goalTypeId !== 1 ||
				(goalsAttribute.teamOkrRequests !== undefined &&
					goalsAttribute.teamOkrRequests !== null &&
					goalsAttribute.teamOkrRequests.length !== 0 &&
					!isTeamArraySame());
		} else if (
			!isUpdated &&
			goalsAttribute.goalTypeId === 1 &&
			objectiveDetail.goalTypeId === 1 &&
			goalsAttribute.teamOkrRequests !== undefined &&
			objectiveDetail.teamOkrRequests !== undefined
		) {
			isUpdated = !isTeamArraySame();
		}
		if (goalsAttribute.goalTypeId === 2 || objectiveDetail.goalTypeId === 2) {
			//isUpdated = true;
		}
		return !isUpdated;
	};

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

	const openSettingsDrawer = async (okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(listOkrResult));
		setObjectiveDetail({ ...objectiveDetail, owner: okrObj.owner });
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
			// getKR[0] = {
			// 	...getKR[0],
			// 	contributors: getKR[0].contributors.filter(
			// 		(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
			// 	),
			// };
			setGoalsAttribute(currentORK[0]);
			setOpenObjectAttribute(true);
			setdataUpdated(obj);
			// setGoalDetail(obj);
		}
	};

	return (
		<React.Fragment>
			<Box className='alignment-card compact-view'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						{/*{okr?.isContributorExist === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{okr?.isSourceExist === true && (
							<IconButton className='connect-icon connect-icon-arrow'>
								<RightArrowIcon />
							</IconButton>
						)}*/}

						<Box className='cardHeader-col1'>
							<Box className='okr-nature-type-tag'>
								<Typography className='operational'>{t('operationalLevel')}</Typography>
								<Typography className='aspirational'>{t('aspirationalLevel')}</Typography>
							</Box>
							<Box display='flex'>
								<Box className='cardFlag'>
									<img src={OKRFlag} alt='Okr flag' />
								</Box>
								<Box className='okr-after-edit'>
									<ListTooltip
										objName={okr?.name || ''}
										description={okr?.objectiveDescription || ''}
										alignmentMapDescription={true}
										characterCount={68}
										titleClassName={'cardTitle'}
										diagramInstance={props.diagramInstance}
									/>
								</Box>
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							<Box
								className={`progressChart ${
									okr.okrViewKeyResults &&
									okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2)
										? ' '
										: 'no-kabab'
								}`}
							>
								<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
							</Box>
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
					<Box className='card-toggle'>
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
				</Box>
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
		</React.Fragment>
	);
};

export default CompactObjectveCard;
