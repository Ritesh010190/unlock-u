import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import '../../../styles/alignmentMap.scss';
import OKRFlag from '../../../images/okrFlag.svg';
import { IndividualSmallIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { getMonthDate } from '../../../config/utils';
import DatePicker from '../../Common/DatePicker';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { GoalAttributes } from './GoalAttributes';
import { getDifferenceBetweenDates } from '../../../config/utils';
import moment from 'moment';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';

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
		setModalProps,
		updateProgress,
	} = props;
	const okr = data.data;
	const [openObjectAttribute, setOpenObjectAttribute] = useState(false);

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
	return (
		<React.Fragment>
			<Box className='alignment-card relaxed-card'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						{okr?.isContributorExist === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{okr?.parent !== '' && (
							<IconButton className='connect-icon connect-icon-arrow'>
								<RightArrowIcon />
							</IconButton>
						)}
						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={OKRFlag} />
							</Box>
							<Box className='okr-after-edit'>
								{okr?.name.length > 92 ? (
									<Tooltip title={okr?.name} arrow>
										<Typography variant='h4' className='cardTitle'>
											{okr?.name.substring(0, 95)}...
										</Typography>
									</Tooltip>
								) : (
									<Typography variant='h4' className='cardTitle'>
										{okr?.name}
									</Typography>
								)}
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							{/* {okr.okrViewKeyResults &&
								okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && ( */}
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
							/>
							{/* )} */}
						</Box>
					</Box>
					<Box className='card-toggle'>
						<OKRButton className='button-gray-kr ' text={'Individual'} icon={<IndividualSmallIcon />} />
						<Box className='okr-field-actions' onClick={() => setOpenObjectAttribute(true)}>
							{/* <OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} /> */}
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
								poperContainer={false}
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
								{okr?.parent !== '' && (
									<IconButton className='connect-icon connect-icon-link'>
										<LinkIcon />
									</IconButton>
								)}
								<Box className='kr-item-col1'>
									<img src={krFlag} alt='kr flag' />
									{kr?.krName.length > 40 ? (
										<Tooltip arrow placement='top' title={kr?.krName}>
											<Typography variant='h4' className='kr-details'>
												{kr?.krName.substring(0, 40)}...
											</Typography>
										</Tooltip>
									) : (
										<Typography variant='h4' className='kr-details'>
											{kr?.krName}
										</Typography>
									)}
								</Box>
								<Box className='kr-item-col2'>
									<OkrProgressBar
										parentOkr={okr}
										okr={kr}
										type={'krAlignmentMap'}
										t={t}
										updateProgress={props.updateProgress}
										showEditLoader={() => {}}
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
