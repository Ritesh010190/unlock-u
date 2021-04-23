import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import '../../../styles/alignmentMap.scss';
import OKRFlag from '../../../images/okrFlag.svg';
import { IndividualSmallIcon, InfoIcon, KebabIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import cardLink from '../../../images/cardLink.svg';
import CircularProgress from '../CircularProgress';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { getMonthDate, getOkrProgressDetails } from '../../../config/utils';
import DatePicker from '../../Common/DatePicker';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OkrPopperMenu } from '../../V2/Goals/OkrPopperMenu';
import { GoalAttributes } from './GoalAttributes';
import {
	getCurrentQuarterAndYear,
	formatDate,
	createUUID,
	getUserDetails,
	getDifferenceBetweenDates,
} from '../../../config/utils';
import moment from 'moment';

export interface RelaxedCardProps {}

const ObjectiveCard: React.FC<any> = (props: any) => {
	const {
		t,
		currentUser,
		data,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		currentCycleEndDate,
		handleDeleteOkr,
		setOpenDrawer,
		goalDetailObject,
		keyDetailObject,
		setGoalDetail,
	} = props;
	const okr = data.data;
	const [openObjectAttribute, setOpenObjectAttribute] = useState(false);
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '', details: { id: '' } });

	const defaultGaolDateError = { error: '', helperText: '', type: '' };
	const defaultFormError = { error: '', helperText: '', type: '' };

	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const [goalAttrDateError, setGaolAttrDateError] = useState<any>(defaultGaolDateError);
	const [goalFormError, setGoalFormError] = useState<any>(defaultFormError);

	const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [showKr, setShowKr] = useState<Boolean>(false);
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [loader, setLoader] = useState<Boolean>(false);
	const [autoSaveData, setAutoSaveData] = useState<any>(null);
	const [isAutoSaving, setIsAutoSaving] = useState<any>(null);

	const validGoalAttributeForm = (formData: any) => {
		if (!formData.objectiveName) {
			setGaolAttrDateError({
				error: t('objectiveNameError'),
				helperText: t('objectiveNameError'),
				type: 'objectiveName',
			});
			return false;
		} else if (formData.objectiveName?.trim() === '') {
			setGaolAttrDateError({
				error: t('objectiveNameError'),
				helperText: t('objectiveNameError'),
				type: 'objectiveName',
			});
			return false;
		}
		return true;
	};

	const handleCloseObjectiveAttribute = async (event: any, type: String) => {
		setOpenObjectAttribute(false);
		/* setShowKr(false);
		setGaolAttrDateError(defaultGaolDateError);
		console.log('type', type);
		if (type === 'save') {
			setSnackbarProps({});
			const datesDifferenceInDays = moment(
				new Date(goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate || new Date())
			).isAfter(
				new Date(goalsAttribute.dueDate ? goalsAttribute.dueDate : objectiveDetail.dueDate || new Date()),
				'days'
			);
			if (Boolean(datesDifferenceInDays)) {
				setGaolAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateDueDateError'),
					type: 'dueDate',
				});
			} else {
				if (goalDetailObject && goalDetailObject.showAttributeDrawer && goalDetailObject.actionType === 'editGoal') {
					if (validGoalAttributeForm(goalsAttribute)) {
						setLoader(true);
						const data = { ...goalsAttribute };
						const response = await props.updateGoalAttributes(data);
						if (response && response.data && response.data.status === 200) {
							setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
							setLoader(false);
							setIsSaveDisabled(true);
							setGaolAttrDateError(defaultGaolDateError);
							setOpenDrawer(false);
							setGoalsAttribute({});
							// setGoalDetail({});
							// fetchOkr();
						}
					}
				} else {
					if (validGoalAttributeForm(goalsAttribute)) {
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
						setOpenDrawer(false);
						setGoalsAttribute({});
					}
				}
			}
		} else if (type === 'close') {
			setShowKr(false);
			setGoalDetail({});
			if (!isGoalAttributeUpdated()) {
				setModalProps({
					open: true,
					type: 'GoalAttr',
					message: t('unSavedItemAlert'),
					module: 'user',
					details: { id: '' },
				});
			} else {
				setGoalsAttribute({});
				setOpenDrawer(false);
			}
		} */
	};

	useEffect(() => {
		setGoalsAttribute(okr);
	}, []);

	const isGoalAttributeUpdated = () => {
		return objectiveDetail &&
			!isSaveDisabled &&
			((goalsAttribute.objectiveDescription &&
				objectiveDetail.objectiveDescription !== goalsAttribute.objectiveDescription) ||
				objectiveDetail.name !== goalsAttribute.name ||
				objectiveDetail.isPrivate !== goalsAttribute?.isPrivate ||
				(goalsAttribute.startDate && !getDifferenceBetweenDates(objectiveDetail.startDate, goalsAttribute.startDate)) ||
				(goalsAttribute.endDate && !getDifferenceBetweenDates(goalsAttribute.endDate, objectiveDetail.endDate)))
			? false
			: isSaveDisabled
			? true
			: true;
	};

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		setOpenDrawer({ open, okr, kr, type, KRType });
	};
	const getProgessPercentage = (kr: any) => {
		const { color } = getOkrProgressDetails({
			value: kr.krScore,
			dueDate: kr.krDueDate,
		});

		return (
			<Typography className='kr-percentage' style={{ color: color }}>
				{kr?.krScore}%
			</Typography>
		);
	};
	return (
		<React.Fragment>
			<Box className='alignment-card relaxed-card'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						<IconButton className='connect-icon connect-icon-first'>
							<IndividualSmallIcon />
						</IconButton>
						<IconButton className='connect-icon connect-icon-arrow'>
							<RightArrowIcon />
						</IconButton>

						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={OKRFlag} />
							</Box>
							<Box className='okr-after-edit'>
								<Tooltip title={okr?.name} arrow>
									<Typography variant='h4' className='cardTitle'>
										{okr?.name}
									</Typography>
								</Tooltip>
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							{/* {okr.okrViewKeyResults &&
								okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && ( */}
							<OkrPopperMenu
							    poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								type={1}
								t={t}
								currentUser={currentUser}
								handleDeleteOkr={handleDeleteOkr}
								poperPlacement ={'bottom-start'}
								{...props}
							/>
							{/* )} */}
						</Box>
					</Box>
					<Box className='card-toggle'>
						<OKRButton className='button-gray-kr ' text={'Individual'} icon={<IndividualSmallIcon />} />
						<Box className='okr-field-actions' onClick={() => setOpenObjectAttribute(true)}>
							<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
						</Box>
						{/*	<Box className='action-message-wrap'>
							<Box className='action-message'>
								<InfoIcon />
								<Typography variant='body2'>Action Required</Typography>
							</Box>
	                	</Box>*/}
					</Box>
					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<UserAvatarGroup
								{...props}
								contributorDetails={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.filter(
												(items: any) =>
													(items.goalStatusId && items.goalStatusId === Enums.KR_STATUS_ACCEPTED) ||
													items.userType !== 'Owner'
										  )
										: []
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								max={3}
								loginUserAvatar={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											: okr
										: okr
								}
								currentUser={currentUser}
								contributorDetailsType={true}
								isOnHoverVisible={true}
							/>
						</Box>

						<Box className='cycleProgress'>
							<Box className='quaterCycle'>
								<Box className='date-settings alignment-date-settings'>
									<Box className='calender-date'>
										<DatePicker
											currentCycleEndDate={currentCycleEndDate}
											value={getMonthDate(okr?.dueDate)}
											handleDateChange={() => {}} //(date: any) => handleDateChange(date, okr)
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date(currentCycleEndDate)}
											//error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={() => {}} //handleKeyboardButtonClick
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={(detail: any) =>
												handleKREndOfMonthDateSelection(detail.endOfMonthDate)
											}
											module='goal'
										/>
									</Box>
									<Typography variant='body2'>Cycle: {okr?.cycle}</Typography>
								</Box>
							</Box>

							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='kr-list'>
					{okr.okrViewKeyResults &&
						okr.okrViewKeyResults.map((kr: any, index: Number) => (
							<Box className='kr-item' key={`kr_${kr?.krId}`}>
								<IconButton className='connect-icon connect-icon-link'>
									<LinkIcon />
								</IconButton>
								<Box className='kr-item-col1'>
									<img src={krFlag} />
									<Tooltip arrow placement='top' title={kr?.krName}>
										<Typography variant='h4' className='kr-details'>
											{kr?.krName}
										</Typography>
									</Tooltip>
								</Box>
								<Box className='kr-item-col2'>
									{getProgessPercentage(kr)}

									{kr.krStatusId === Enums.KR_STATUS_PENDING ? (
										<OkrPopperMenu
										    poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
											okr={okr}
											kr={kr}
											type={4}
											t={t}
											handleDeleteOkr={handleDeleteOkr}
											KRType={'WithParent'}
											handleAcceptDeclineClick={handleAcceptDeclineClick}
											{...props}
											currentUser={currentUser}
											poperPlacement ={'bottom-start'}
										/>
									) : (
										<OkrPopperMenu
										    poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
											okr={okr}
											kr={kr}
											type={2}
											t={t}
											handleDeleteOkr={handleDeleteOkr}
											{...props}
											currentUser={currentUser}
											poperPlacement ={'bottom-start'}
										/>
									)}
								</Box>
							</Box>
						))}

					{openObjectAttribute && (
						<GoalAttributes
							durationCycleDetail={durationCycleDetail}
							currentCycleEndDate={currentCycleEndDate}
							open={openObjectAttribute}
							handleDrawerClose={handleCloseObjectiveAttribute}
							objectiveDetail={objectiveDetail}
							t={t}
							{...props}
							isGoalAttributeUpdated={isGoalAttributeUpdated}
							goalAttrDateError={goalAttrDateError}
							setIsSaveDisabled={setIsSaveDisabled}
							setGoalsAttribute={setGoalsAttribute}
							goalsAttribute={goalsAttribute}
							setGaolAttrDateError={setGaolAttrDateError}
							loader={loader}
						/>
					)}
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default ObjectiveCard;
