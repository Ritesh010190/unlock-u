import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Box, ClickAwayListener, Collapse, Slider, TextField, Tooltip, Typography } from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { Enums } from '../../../config/enums';
import DatePicker from '../../Common/DatePicker';
import { SaveAsDraft, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { CreateKeyResult } from './../../V2/Goals/KeyResult/CreateKeyResult';
import { OKRButton } from '../../Common/OKRButton';
import { getUserDetails } from '../../../config/utils';
import { AddIconSvg, DeleteIcon, HayHandIcon } from '../../../config/svg/CommonSvg';
import { CallOutTooltip } from '../CallOutTooltip';
import { getLocalStorageItem, removeLocalStorageItem } from '../../../services/StorageService';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import AlertDialog from '../../Common/Dialog';

export const CreateObjectiveDetail: React.FC<any> = (props) => {
	const {
		t,
		addNewKR,
		deleteAddedKR,
		updateFormDetail,
		openCalender,
		handleSaveObjective,
		showAddGoal,
		durationCycleDetail,
		handleKeyboardButtonClick,
		quarterSymbol,
		handleDrawerOpen,
		handleEndOfMonthDateSelection,
		handleCloseCreateGoal,
		objectiveDetail,
		handleObjectiveNameChange,
		handleDateChange,
		currentCycleEndDate,
		year,
		resetKeyAttributeById,
		formSubmit,
		goalFormError,
		setShowKr,
		autoSaveData,
		isAutoSaving,
		isDataSaved,
		setIsDataSaved,
		activeOnboardingPanel,
		finalSubmitted,
		setFinalSubmitted,
	} = props;

	const loginUserAvatar = getUserDetails();
	const [modalPropsOKR, setModalPropsOKR] = useState<any>({ open: false, type: '', message: '', module: '', data: {} });
	const handleDateCloseModal = (event: any, type: Number) => {
		if (type === 1) {
			if (modalPropsOKR.type === 'updateDateForOKR') {
				setModalPropsOKR({ open: false, type: '', message: '', module: '', data: {} });
				handleDateChange(modalPropsOKR.data.date, '');
			}
		}
		setModalPropsOKR({ open: false, type: '', message: '', module: '' });
	};
	const hasContributor = (objectiveDetail: any) => {
		const krWithContributor = objectiveDetail.myGoalsDetails.filter(
			(item: any) => item.contributors && item.contributors.length > 0
		);
		if (krWithContributor.length > 0) {
			return true;
		}
		return false;
	};

	const isDisabled = () => {
		return Boolean(objectiveDetail) &&
			objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR &&
			Boolean(objectiveDetail.myGoalsDetails) &&
			objectiveDetail.myGoalsDetails.length &&
			objectiveDetail.myGoalsDetails.find((item: any) => item.keyDescription.length >= Enums.DEFAULT_TYPE_CHAR)
			? false
			: true;
	};

	const checkMandatoryFieldforObjective = () => {
		return (
			Boolean(objectiveDetail) &&
			objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR &&
			objectiveDetail?.goalNatureId &&
			objectiveDetail?.goalTypeId
		);
	};
	const checkMandatoryFieldforKR = () => {
		let isValid = Boolean(objectiveDetail) && Boolean(objectiveDetail.myGoalsDetails);
		if (isValid && objectiveDetail.myGoalsDetails.length) {
			let validKrs = objectiveDetail.myGoalsDetails.find((item: any) => {
				if (item?.metricId === Enums.ONE || item?.metricId === Enums.TWO || item?.metricId === Enums.THREE) {
					item.startValue = !item.startValue ? 0 : item.startValue;
					item.targetValue = !item.targetValue ? 0 : item.targetValue;
					if (item.startValue === item.targetValue) {
						return true;
					}
				}
				return (
					item.keyDescription.length >= Enums.DEFAULT_TYPE_CHAR && (item.metricId === 0 || item.metricId === undefined)
				);
			});
			isValid = !Boolean(validKrs);
		}
		return isValid;
	};

	const validateOkrData = (e: any, type: number) => {
		setFinalSubmitted(true);
		if (checkMandatoryFieldforObjective() && checkMandatoryFieldforKR()) {
			setFinalSubmitted(false);
			handleSaveObjective(e, type);
		} else {
			setModalPropsOKR({
				open: true,
				type: 'validateForm',
				message: t('confirmMandatoryOkrField'),
				module: 'validateForm',
				data: {},
			});
		}
	};

	/**
	 * This method adds placeholder based on its index
	 * @param key Number
	 */
	const getPlaceHolderText = (key: Number, isFirstTimeUser: any) => {
		//Checking if first time user
		if (isFirstTimeUser) {
			switch (key) {
				case 0:
					return t('letsAddFirstKR');
				case 1:
					return t('letsAddAnotherKR');
				case 2:
					return t('wantAddAnother');
				case 3:
					return t('addFourthKey');
				case 4:
					return t('addFifthKey');
				case 5:
					return t('specialObjectiveKey');
				default:
					return t('specialObjectiveKey');
			}
		} else {
			switch (key) {
				case 0:
					return t('addKeyRes');
				case 1:
					return t('AddAnotherKeyRes');
				case 2:
					return t('wantAddAnother');
				case 3:
					return t('addFourthKey');
				case 4:
					return t('addFifthKey');
				case 5:
					return t('specialObjectiveKey');
				default:
					return t('specialObjectiveKey');
			}
		}
	};

	//callout popup
	const [showCallouts, setShowCallouts] = useState<boolean>(false);
	useEffect(() => {
		if (getLocalStorageItem('showCallouts')) {
			setShowCallouts(true);
		}
	}, []);

	const initialCallout = {
		open: false,
		text: '',
		placement: '',
		classname: '',
		currentCallout: '',
		currentCalloutIndex: 0,
		prev: false,
		next: false,
		done: false,
		tooltipIcon: <></>,
	};
	const calloutsData = [
		{
			open: true,
			text: `${t('createokrTitleGuidedText')}`,
			placement: '',
			classname: '',
			currentCallout: 'okrTitle',
			currentCalloutIndex: 0,
			prev: false,
			next: true,
			done: false,
			tooltipIcon: <></>,
		},
		{
			open: true,
			text: `${t('settingGuidedText')}`,
			placement: '',
			classname: '',
			currentCallout: 'okrSetting',
			currentCalloutIndex: 1,
			prev: true,
			next: true,
			done: false,
			tooltipIcon: <></>,
		},
		{
			open: true,
			text: '',
			placement: '',
			classname: 'create-title-guidedtext',
			currentCallout: 'krTitle',
			currentCalloutIndex: 2,
			prev: true,
			next: true,
			done: false,
			tooltipIcon: <></>,
		},
		{
			open: true,
			text: `${t('settingKrGuidedText')}`,
			placement: '',
			classname: 'setting-kr-guidedtext',
			currentCallout: 'krSetting',
			currentCalloutIndex: 3,
			prev: true,
			next: false,
			done: true,
			tooltipIcon: <></>,
		},
		{
			open: true,
			text: `${t('okrSettingTooltipText')}`,
			placement: '',
			classname: 'okr-tooltip',
			currentCallout: 'okrSettingTooltip',
			currentCalloutIndex: 4,
			prev: false,
			next: false,
			done: false,
			tooltipIcon: <HayHandIcon />,
		},
		{
			open: true,
			text: `${t('okrSettingTooltipText')}`,
			placement: '',
			classname: 'okr-tooltip kr-tooltip',
			currentCallout: 'okrSettingTooltip',
			currentCalloutIndex: 5,
			prev: false,
			next: false,
			done: false,
			tooltipIcon: <HayHandIcon />,
		},
	];
	const [callOut, setCallOut] = useState(initialCallout);
	const [anchorElCallouts, setAnchorElCallouts] = useState(null);
	const [showKrCallouts, setShowKrCallouts] = useState(false);
	const [showKrSettingCallouts, setShowKrSettingCallouts] = useState(false);
	const inputRefOkrTitle: any = useRef();
	const inputRefOkrSetting: any = useRef();
	const nextCallout = (currentCalloutIndex: Number) => {
		setShowKrCallouts(false);
		setShowKrSettingCallouts(false);

		if (currentCalloutIndex === 0) {
			setAnchorElCallouts(inputRefOkrSetting.current);
			setCallOut(calloutsData[1]);
		} else if (currentCalloutIndex === 1) {
			setShowKrCallouts(true);
		} else if (currentCalloutIndex === 2) {
			setShowKrSettingCallouts(true);
			setCallOut(calloutsData[3]);
		} else {
			setAnchorElCallouts(null);
			setCallOut(initialCallout);
		}
	};

	const prevCallout = (currentCalloutIndex: Number) => {
		setShowKrCallouts(false);
		setShowKrSettingCallouts(false);

		if (currentCalloutIndex === 3) {
			setShowKrCallouts(true);
		} else if (currentCalloutIndex === 2) {
			setAnchorElCallouts(inputRefOkrSetting.current);
			setCallOut(calloutsData[1]);
		} else if (currentCalloutIndex === 1) {
			inputRefOkrTitle.current.focus();
			//Callout for OKR Title Field
			setAnchorElCallouts(inputRefOkrTitle.current);
			setCallOut(calloutsData[0]);
		} else {
			setAnchorElCallouts(null);
			setCallOut(initialCallout);
		}
	};

	useEffect(() => {
		if (showAddGoal) {
			const timeout = setTimeout(() => {
				inputRefOkrTitle.current.focus();
				//Callout for OKR Title Field
				setAnchorElCallouts(inputRefOkrTitle.current);
				setCallOut(calloutsData[0]);
			}, 500);
			return () => {
				clearTimeout(timeout);
			};
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [inputRefOkrTitle]);

	const [handIconShowed, setHandIconShowed] = useState(false);
	//black tooltip for seeting icon
	useEffect(() => {
		//Callout for Setting OKR Icon
		if (
			(!getLocalStorageItem('showCallouts') || getLocalStorageItem('hideCallouts')) &&
			Boolean(objectiveDetail) &&
			objectiveDetail.objectiveName.length >= 1
		) {
			if (!handIconShowed) {
				setHandIconShowed(true);
				setShowCallouts(true);
				setAnchorElCallouts(inputRefOkrSetting.current);
				setCallOut(calloutsData[4]);
				setTimeout(() => {
					setAnchorElCallouts(null);
					setCallOut(initialCallout);
				}, 5000);
			}
		}
		if (Boolean(objectiveDetail) && objectiveDetail.objectiveName.length <= 0) {
			setAnchorElCallouts(null);
			setCallOut(initialCallout);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [objectiveDetail.objectiveName]);

	useEffect(() => {
		if (showAddGoal && activeOnboardingPanel === 'createOkr') {
			setShowCallouts(true);
			const timeout = setTimeout(() => {
				inputRefOkrTitle.current.focus();
				//Callout for OKR Title Field
				setAnchorElCallouts(inputRefOkrTitle.current);
				setCallOut(calloutsData[0]);
			}, 500);
			return () => {
				clearTimeout(timeout);
			};
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeOnboardingPanel]);

	return (
		<Collapse in={showAddGoal}>
			<Box className='create-okr-card' id='create-okr-card'>
				<OKRButton
					className='cancel-btn'
					title={!getLocalStorageItem('showCallouts') || getLocalStorageItem('hideCallouts') ? t('saveAndClose') : ''}
					icon={<CancelIcon />}
					handleClick={(e) => handleCloseCreateGoal(e, 'cancel')}
				/>
				<Box className='create-obj'>
					<Box className='create-obj-col'>
						<Box className='okr-col1'>
							<TextField
								className='add-objective'
								value={objectiveDetail?.objectiveName}
								onChange={handleObjectiveNameChange}
								multiline
								error={(goalFormError.type === 'objectiveName' && goalFormError?.error) || ''}
								helperText={(goalFormError.type === 'objectiveName' && goalFormError?.helperText) || ''}
								rows={2}
								placeholder={t('AddAnobjective')} //listOkrResult?.isFirstTimeUser ? t('AddFirstObjective')
								InputProps={{ 'aria-label': 'Add Objective', disableUnderline: true }}
								inputRef={inputRefOkrTitle}
							/>
						</Box>
						{Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR ? (
							<Fragment>
								<Box className='okr-col2 contributors'>
									<Box className='contributors-avatar-group'>
										<UserAvatarGroup
											{...props}
											contributorDetails={objectiveDetail?.contributors}
											avatarClassName=''
											isButtonVisible={false}
											max={3}
											handleAddUserClick={() => {}}
											loginUserAvatar={
												objectiveDetail?.isCoach === true
													? {
															firstName: objectiveDetail?.ownerFirstName,
															lastName: objectiveDetail?.ownerLastName,
															imagePath: objectiveDetail?.ownerImagePath,
															employeeId: objectiveDetail?.employeeId,
													  }
													: loginUserAvatar
											}
											currentUser={false}
											contributorDetailsType={true}
											showTarget={false}
										/>
									</Box>
								</Box>
								<Box className='okr-col3'>
									<Box className='date-settings'>
										<Box className='calender-date'>
											<DatePicker
												value={objectiveDetail.endDate}
												handleDateChange={(date: any) => {
													setModalPropsOKR({
														open: true,
														type: 'updateDateForOKR',
														message: hasContributor(objectiveDetail)
															? t('updateObjectiveAttribute')
															: t('updateObjAttrNoContributor'),
														module: 'user',
														data: { date: date, okr: objectiveDetail },
													});
												}}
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
												handleEndOfMonthDateSelection={handleEndOfMonthDateSelection}
												module='goal'
												type={
													!getLocalStorageItem('showCallouts') || getLocalStorageItem('hideCallouts')
														? 'createGoal'
														: ''
												}
											/>
										</Box>
										<Typography variant='body2'>{`${t('cycle')} ${quarterSymbol}, ${year}`}</Typography>
									</Box>
								</Box>
								<Box className='okr-col4'>
									<Box className='obj-progress'>
										<Slider aria-label={t('MyGoalProgressSlider')} valueLabelDisplay='off' marks={false} disabled />
										<Typography variant='body2'>{t('notSubmitted')}</Typography>
									</Box>
								</Box>
							</Fragment>
						) : (
							<></>
						)}
					</Box>
					{Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR ? (
						<Typography component='div' className='okr-field-actions' ref={inputRefOkrSetting}>
							<OKRButton
								className={
									!checkMandatoryFieldforObjective() && finalSubmitted
										? 'settings-btn settings-btn-error'
										: 'settings-btn'
								}
								icon={<SettingsIcon />}
								handleClick={(e) => {
									props.updateCalloutPanel('');
									setTimeout(() => {
										props.updateCalloutPanel('okrDrawer');
									}, 500);
									setCallOut(initialCallout);
									handleDrawerOpen(e);
									removeLocalStorageItem('hideCallouts');
								}}
								handleOver={(e) => {
									if (!getLocalStorageItem('showCallouts')) {
										props.updateCalloutPanel('');
										setCallOut(initialCallout);
									}
								}}
								text={t('attributesLabel')}
								title={
									!getLocalStorageItem('showCallouts') || getLocalStorageItem('hideCallouts') ? t('okrHoverText') : ''
								}
								tooltipClassName='tooltip-layout1'
							/>
							<OKRButton
								className='delete-btn'
								icon={<DeleteIcon />}
								handleClick={(e) => handleCloseCreateGoal(e, 'delete')}
								handleOver={(e) => {}}
								text={t('deleteObjective')}
								title={
									!getLocalStorageItem('showCallouts') || getLocalStorageItem('hideCallouts')
										? t('okrDeleteHoverText')
										: ''
								}
							/>
							{objectiveDetail?.isTyped && isAutoSaving ? (
								<Box className='spinner'>
									<Box className='bounce1'></Box>
									<Box className='bounce2'></Box>
									<Box className='bounce3'></Box>
								</Box>
							) : (
								objectiveDetail?.isTyped &&
								isAutoSaving === false && <Typography variant='body2'>{t('saved')}</Typography>
							)}
						</Typography>
					) : getLocalStorageItem('showCallouts') ? (
						//This is non clickable button to show callouts
						<Typography component='div' className='okr-field-actions' ref={inputRefOkrSetting}>
							<OKRButton
								className='settings-btn settings-btn-disable'
								icon={<SettingsIcon />}
								handleClick={(e) => {}}
								text={t('attributesLabel')}
							/>
						</Typography>
					) : (
						<></>
					)}
				</Box>
				{Boolean(objectiveDetail?.myGoalsDetails) && objectiveDetail?.myGoalsDetails.length ? (
					objectiveDetail.myGoalsDetails.map((item: Number, index: Number) => (
						<CreateKeyResult
							placeHolderTxt={t('addKeyRes')} //getPlaceHolderText(index)
							currentCycleEndDate={currentCycleEndDate}
							objectiveEndDate={objectiveDetail.endDate || new Date()}
							objectiveStartDate={objectiveDetail.startDate || new Date()}
							objectiveDetail={objectiveDetail}
							durationCycleDetail={durationCycleDetail}
							defaultTypeChar={Enums.DEFAULT_TYPE_CHAR}
							t={t}
							addNewKR={addNewKR}
							updateFormDetail={updateFormDetail}
							resetKeyAttributeById={resetKeyAttributeById}
							keyData={item}
							deleteAddedKR={deleteAddedKR}
							formData={objectiveDetail.myGoalsDetails.find((krData: any) => krData.index === item)}
							goalFormError={goalFormError}
							setShowKr={setShowKr}
							autoSaveData={autoSaveData}
							isAutoSaving={isAutoSaving}
							setIsDataSaved={setIsDataSaved}
							setCallOut={setCallOut}
							setAnchorElCallouts={setAnchorElCallouts}
							initialCallout={initialCallout}
							showKrCallouts={showKrCallouts}
							showKrSettingCallouts={showKrSettingCallouts}
							setShowKrSettingCallouts={setShowKrSettingCallouts}
							setShowKrCallouts={setShowKrCallouts}
							index={index}
							calloutsData={calloutsData}
							finalSubmitted={finalSubmitted}
							{...props}
						/>
					))
				) : (
					<></>
				)}

				<Box display='flex' justifyContent='flex-end'>
					{/* <Box
						className={`create-okr-actions ${
							Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR
								? ''
								: 'hidden-actions'
						}`}
					>
						<OKRButton
							className='button-blue-text draft-btn'
							icon={<SaveAsDraft />}
							text={t('saveAsDraft')}
							disabled={isAutoSaving || formSubmit || objectiveDetail?.objectiveName?.trim() === ''}
							handleClick={(event: any) => handleSaveObjective(event, 3)}
						/>
					</Box> */}
					<Box
						className={`create-okr-actions ${
							Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR
								? ''
								: 'hidden-actions'
						}`}
						display='flex'
						justifyContent='flex-end'
					>
						<OKRButton
							className='button-blue-text create-add-another'
							icon={<AddIconSvg />}
							text={t('createAddAnother')}
							disabled={isDisabled() || isAutoSaving || formSubmit || objectiveDetail?.objectiveName?.trim() === ''}
							handleClick={(event: any) => validateOkrData(event, 1)} //handleSaveObjective(event, 1)
							title={
								!getLocalStorageItem('showCallouts') || getLocalStorageItem('hideCallouts')
									? isDisabled()
										? t('okrButtonDisableTooltip')
										: t('okrSubmitAnotherButtonTooltip')
									: ''
							}
							tooltipClassName='tooltip-layout1 tooltip-layout-button'
							buttonType='createOkr'
						/>
						<OKRButton
							className='button-blue-filled'
							text={t('createObjective')}
							disabled={
								isDisabled() ||
								isDataSaved ||
								isAutoSaving ||
								formSubmit ||
								objectiveDetail?.objectiveName?.trim() === ''
							}
							handleClick={(event: any) => validateOkrData(event, 2)} //handleSaveObjective(event, 2)
							title={
								!getLocalStorageItem('showCallouts') || getLocalStorageItem('hideCallouts')
									? isDisabled()
										? t('okrButtonDisableTooltip')
										: t('okrSubmitButtonTooltip')
									: ''
							}
							tooltipClassName='tooltip-layout1'
							buttonType='createOkr'
						/>
					</Box>
				</Box>
				{showCallouts && (
					<CallOutTooltip
						open={callOut.open}
						anchorEl={anchorElCallouts}
						setAnchorEl={setAnchorElCallouts}
						setCallOut={setCallOut}
						text={callOut.text}
						placement={callOut.placement}
						classname={callOut.classname}
						handlePrev={() => prevCallout(callOut.currentCalloutIndex)}
						handleNext={() => nextCallout(callOut.currentCalloutIndex)}
						showNext={callOut.next}
						showPrevious={callOut.prev}
						showDone={callOut.done}
						initialCallout={initialCallout}
						tooltipIcon={callOut.tooltipIcon}
					/>
				)}
				{modalPropsOKR.open && (
					<AlertDialog
						module={modalPropsOKR.module ? modalPropsOKR.module : 'user'}
						message={modalPropsOKR.message}
						handleCloseModal={handleDateCloseModal}
						modalOpen={modalPropsOKR.open}
						isCancel={modalPropsOKR.module === 'validateForm' ? true : false}
					/>
				)}
			</Box>
		</Collapse>
	);
};
