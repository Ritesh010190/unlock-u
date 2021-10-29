import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Avatar, Box, Collapse, Slider, TextField, Typography } from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { Enums } from '../../../config/enums';
import DatePicker from '../../Common/DatePicker';
import { SaveAsDraft, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { CreateKeyResult } from './../../V2/Goals/KeyResult/CreateKeyResult';
import { OKRButton } from '../../Common/OKRButton';
import { getReadTimer, getUserDetails, getUserName } from '../../../config/utils';
import { AvatarGroup, Skeleton } from '@material-ui/lab';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { CallOutTooltip } from '../CallOutTooltip';
import { getLocalStorageItem } from '../../../services/StorageService';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';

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
		listOkrResult,
		isDataSaved,
		setIsDataSaved,
	} = props;

	const loginUserAvatar = getUserDetails();
	const isDisabled = () => {
		return Boolean(objectiveDetail) &&
			objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR &&
			Boolean(objectiveDetail.myGoalsDetails) &&
			objectiveDetail.myGoalsDetails.length &&
			objectiveDetail.myGoalsDetails.find((item: any) => item.keyDescription.length >= Enums.DEFAULT_TYPE_CHAR)
			? false
			: true;
	};

	/**
	 * This method adds placeholder based on its index
	 * @param key Number
	 */
	const getPlaceHolderText = (key: Number) => {
		//Checking if first time user
		if (listOkrResult?.isFirstTimeUser) {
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
		timer: 0,
		placement: '',
		classname: '',
		currentCallout: '',
		prev: false,
		next: false,
		done: false,
	};
	const [callOut, setCallOut] = useState(initialCallout);
	const [anchorElCallouts, setAnchorElCallouts] = useState(null);
	const [showKrCallouts, setShowKrCallouts] = useState(false);
	const [showKrSettingCallouts, setShowKrSettingCallouts] = useState(false);
	const [showKrDrawerTeam, setshowKrDrawerTeam] = useState(false);
	const [showKrDrawerTitle, setshowKrDrawerTitle] = useState(false);
	const [showKrDrawerDueDate, setshowKrDrawerDuedate] = useState(false);
	const [showKrmeasurement, setshowKrmeasurement] = useState(false);
	const [showKrcontributors, setshowKrcontributors] = useState(false);

	const inputRefOkrTitle: any = useRef();
	const inputRefOkrSetting: any = useRef();
	const nextCallout = (currentCallout: string) => {
		setShowKrCallouts(false);
		setShowKrSettingCallouts(false);
		setshowKrDrawerTeam(false);
		setshowKrDrawerTitle(false);
		setshowKrDrawerDuedate(false);
		setshowKrmeasurement(false);
		setshowKrcontributors(false);
		if (currentCallout === 'okrTitle') {
			setAnchorElCallouts(inputRefOkrSetting.current);
			setCallOut({
				open: true,
				timer: getReadTimer(t('settingGuidedText')),
				text: `${t('settingGuidedText')}`,
				placement: '',
				classname: '',
				currentCallout: 'okrSetting',
				prev: true,
				next: true,
				done: false,
			});
		} else if (currentCallout === 'okrSetting') {
			setShowKrCallouts(true);
		} else if (currentCallout === 'krTitle') {
			setShowKrSettingCallouts(true);
		} else if (currentCallout === 'krTeamText') {
			setshowKrDrawerTitle(true);
		} else if (currentCallout === 'KrTitleText') {
			setshowKrDrawerDuedate(true);
		} else if (currentCallout === 'KrDueDate') {
			setshowKrmeasurement(true);
		} else if (currentCallout === 'Krmeasurement') {
			setshowKrcontributors(true);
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

				setCallOut({
					open: true,
					timer: getReadTimer(t('createokrTitleGuidedText')),
					text: `${t('createokrTitleGuidedText')}`,
					placement: '',
					classname: '',
					currentCallout: 'okrTitle',
					prev: false,
					next: true,
					done: false,
				});
			}, 500);
			return () => {
				clearTimeout(timeout);
			};
		}
	}, [inputRefOkrTitle]);

	/*useEffect(() => {
		//Callout for Setting OKR Icon
		if (objectiveDetail?.isTyped && isAutoSaving === false) {
			setAnchorElCallouts(inputRefOkrSetting.current);
			setCallOut({
				open: true,
				timer: getReadTimer(t('settingGuidedText')),
				text: `${t('settingGuidedText')}`,
				placement: '',
				classname: '',
			});
		}
	}, [objectiveDetail, isAutoSaving]);*/

	return (
		<Collapse in={showAddGoal}>
			<Box className='create-okr-card'>
				<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleCloseCreateGoal} />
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
								placeholder={listOkrResult?.isFirstTimeUser ? t('AddFirstObjective') : t('AddAnobjective')}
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
												handleDateChange={handleDateChange}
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
											/>
										</Box>
										<Typography variant='body2'>{`${t('cycle')} ${quarterSymbol}, ${year}`}</Typography>
									</Box>
								</Box>
								<Box className='okr-col4'>
									<Box className='obj-progress'>
										<Slider aria-label={t('MyGoalProgressSlider')} valueLabelDisplay='off' marks={false} disabled />
										<Typography variant='body2'>{t('MyGoalPdfNotStarted')}</Typography>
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
								className='settings-btn'
								icon={<SettingsIcon />}
								handleClick={(e) => {
									setCallOut(initialCallout);
									handleDrawerOpen(e);
								}}
								text={t('attributesLabel')}
							/>
							{objectiveDetail?.isTyped && isAutoSaving ? (
								<Box className='spinner'>
									<Box className='bounce1'></Box>
									<Box className='bounce2'></Box>
									<Box className='bounce3'></Box>
								</Box>
							) : (
								objectiveDetail?.isTyped && isAutoSaving === false && <Typography variant='body2'>Saved</Typography>
							)}
						</Typography>
					) : (
						//This is non clickable button to show callouts
						<Typography component='div' className='okr-field-actions' ref={inputRefOkrSetting}>
							<OKRButton
								className='settings-btn settings-btn-disable'
								icon={<SettingsIcon />}
								handleClick={(e) => {}}
								text={t('attributesLabel')}
							/>
						</Typography>
					)}
				</Box>
				{Boolean(objectiveDetail?.myGoalsDetails) && objectiveDetail?.myGoalsDetails.length ? (
					objectiveDetail.myGoalsDetails.map((item: Number, index: Number) => (
						<CreateKeyResult
							placeHolderTxt={getPlaceHolderText(index)}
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
							setshowKrDrawerTeam={setshowKrDrawerTeam}
							setshowKrDrawerTitle={setshowKrDrawerTitle}
							showKrDrawerTeam={showKrDrawerTeam}
							showKrDrawerTitle={showKrDrawerTitle}
							showKrDrawerDueDate={showKrDrawerDueDate}
							setshowKrDrawerDuedate={setshowKrDrawerDuedate}
							setshowKrcontributors={setshowKrcontributors}
							setshowKrmeasurement={setshowKrmeasurement}
							showKrcontributors={showKrcontributors}
							showKrmeasurement={showKrmeasurement}
							index={index}
							{...props}
						/>
					))
				) : (
					<></>
				)}

				{/* {Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR ? ( */}
				<Box display='flex' justifyContent='space-between'>
					<Box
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
					</Box>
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
							handleClick={(event: any) => handleSaveObjective(event, 1)}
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
							handleClick={(event: any) => handleSaveObjective(event, 2)}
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
						timer={callOut.timer}
						placement={callOut.placement}
						classname={callOut.classname}
						handlePrev={() => {}}
						handleNext={() => nextCallout(callOut.currentCallout)}
						showNext={callOut.next}
						showPrevious={callOut.prev}
						showDone={callOut.done}
					/>
				)}
			</Box>
		</Collapse>
	);
};
