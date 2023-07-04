import React, { useState, useEffect, Fragment, useRef } from 'react';
import {
	Avatar,
	Badge,
	Box,
	ClickAwayListener,
	Collapse,
	Fade,
	Grow,
	InputAdornment,
	Paper,
	Popper,
	Slide,
	Slider,
	TextField,
	Typography,
	Zoom,
	Tooltip,
	ListItem,
	List,
	ListItemText,
	IconButton,
	Chip,
} from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { AlignNewArrow, LeftArrow, RightArrowIcon } from '../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';
import { ClapIcon, ConversationIcon, KebabIcon } from '../../config/svg/CommonSvg';
import { CancelIcon, TickIcon } from '../../config/svg/Action';
import { CreateOKRIcon, NumbersIcon, PercentageIcon } from '../../config/svg/MyGoalSvg';
import clapAnim from '../../images/clapAnim.svg';
import { AnimatedIcon } from './AnimatedIcon';
import {
	abbreviateNumber,
	getCurrencyIcon,
	getCurrencyName,
	getFullName,
	getOkrProgressDetails,
	getPercentageOfKr,
	getTargetValueFormated,
	getUserDetails,
	getUserName,
	getValueFromPercentage,
} from '../../config/utils';
import { OkrProgressBar } from '../OkrAction/OkrProgressBar';
import { Enums } from '../../config/enums';
import { AvatarUser } from './User/AvatarUser';
import { NumberFormatComponent } from './NumberFormat';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { USER_VIEW } from '../../config/app-url';
import { useHistory } from 'react-router-dom';
import { dragDisabled } from '../../action/myGoal';
import { useDispatch } from 'react-redux';

export const OKRListProgressBar: React.FC<any> = (props) => {
	const {
		loginUserAvatar,
		contributorDetails,
		okr,
		kr,
		updateProgress,
		showEditLoader,
		currentUser,
		okrMasterData,
		showArchiveList,
		listOkrResult,
		enqueueSnackbar,
		handlePraise,
		krObj,
		setOpenKrId,
		isScoreLocked,
		handleCfrOpen,
		parentOkr,
		type,
		newKr = false,
	} = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [openProgressDetail, setOpenProgressDetail] = useState(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const history = useHistory();
	const [openPopperMenu, setOpenPopperMenu] = useState(false);
	const [clickedUser, setClickedUser] = useState<any>(null);
	const [anchorElPopperMenu, setAnchorElPopperMenu] = useState(null);
	const [progressValuePercentage, setProgressValuePercentage] = useState<any>(kr?.myScore);
	const [popperError, setPopperError] = useState(false);

	useEffect(() => {
		dispatch(dragDisabled(openProgressDetail));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [openProgressDetail]);
	const handleToggle = (e: any) => {
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenProgressDetail((previousOpen: any) => !previousOpen);
	};
	const handleClose = (event: any) => {
		//event.preventDefault();
		//event.stopPropagation();
		console.log(' ibsdfsdfds');
		if (!isProgressUpdated) {
			setAnchorEl(null);
			setOpenProgressDetail(false);
			setPopperError(false);
		} else {
			setPopperError(true);
		}
	};

	const handleMenuClick = (e: any, clickedContributor: any) => {
		setAnchorElPopperMenu(anchorElPopperMenu ? null : e.currentTarget);
		setOpenPopperMenu((previousOpen: any) => !previousOpen);
		setClickedUser(clickedContributor);
	};
	const handleMenuClose = (event: any = {}) => {
		setAnchorElPopperMenu(null);
		setOpenPopperMenu(false);
	};
	const userDetail = getUserDetails();

	//NEW
	const [progressPercentageValue, setProgressPercentageValue] = useState<number>();
	const [progressValue, setProgressValue] = useState<any>(kr?.myScore);
	const [isProgressUpdated, setIsProgressUpdated] = useState<boolean>(false);
	const [isReset, setIsReset] = useState<boolean>(false);
	const [scoreInNumber, setScoreInNumber] = useState<any>(0);
	let currentYear = getLocalStorageItem('currentYear');
	useEffect(() => {
		if (anchorEl !== null) {
			if (kr?.isScored) {
				setScoreInNumber(kr?.currentValue);
			} else {
				setScoreInNumber('');
			}

			let percentage: any;
			if (kr?.ownStartValue === 0 && kr?.ownTargetValue === 0) {
				percentage = getPercentageOfKr(kr?.startValue, kr?.currentValue, kr?.targetValue);
			} else {
				percentage = getPercentageOfKr(kr?.ownStartValue, kr?.currentValue, kr?.ownTargetValue);
			}
			setProgressValuePercentage(Number(percentage) < 0 ? 0 : Number(percentage));
			setProgressValue(Number(percentage) < 0 ? 0 : Number(percentage));
			setOpenKrId(kr.goalKeyId);
			setIsProgressUpdated(false);
		} else {
			setOpenKrId(0);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [anchorEl]);

	const resetProgress = () => {
		setIsReset(true);
		if (kr?.isScored) {
			setScoreInNumber(kr?.currentValue);
		} else {
			setScoreInNumber('');
		}

		let percentage: any;
		if (kr?.ownStartValue === 0 && kr?.ownTargetValue === 0) {
			percentage = getPercentageOfKr(kr?.startValue, kr?.currentValue, kr?.targetValue);
		} else {
			percentage = getPercentageOfKr(kr?.ownStartValue, kr?.currentValue, kr?.ownTargetValue);
		}
		setProgressValuePercentage(Number(percentage) < 0 ? 0 : Number(percentage));
		setProgressValue(Number(percentage) < 0 ? 0 : Number(percentage));
		setIsProgressUpdated(false);
	};

	const handleFieldChange = (newValue: any) => {
		let assignmentTypeId = kr.assignmentTypeId;
		if (Boolean(parentOkr) && Boolean(parentOkr.goalObjectiveId)) {
			assignmentTypeId = parentOkr.assignmentTypeId;
		}
		const regexp = /^[0-9\\.b]+$/;
		if (newValue === '' || regexp.test(newValue)) {
			newValue = !Boolean(newValue) ? '' : newValue;
			// setProgressValue(newValue);
			setProgressPercentageValue(newValue);
			if (!isReset) {
				setIsProgressUpdated(true);
			} else {
				setIsReset(false);
			}
			setScoreInNumber(newValue);
			let score: any = 0;
			let percentage: any = 0;
			if (kr?.ownStartValue === 0 && kr?.ownTargetValue === 0) {
				score = getPercentageOfKr(kr?.startValue, newValue, kr?.targetValue);
				percentage = getPercentageOfKr(kr?.startValue, newValue, kr?.targetValue);
			} else {
				score = getPercentageOfKr(kr.ownStartValue, newValue, kr.ownTargetValue);
				percentage = getPercentageOfKr(kr.ownStartValue, newValue, kr.ownTargetValue);
			}
			setProgressValuePercentage(Number(percentage) < 0 ? 0 : Number(percentage));
			setProgressValue(score < 0 ? 0 : score);
			setPopperError(false);
		}
	};

	const handleSliderChange = (event: any, newValue: number | number[]) => {
		let assignmentTypeId = kr.assignmentTypeId;
		if (Boolean(parentOkr) && Boolean(parentOkr.goalObjectiveId)) {
			assignmentTypeId = parentOkr.assignmentTypeId;
		}
		let score: any = getValueFromPercentage(kr.ownTargetValue, newValue, kr.ownStartValue, kr.currentValue);
		let percentage: any = getPercentageOfKr(kr.ownStartValue, score, kr.ownTargetValue);
		if (Number(score) === 0) {
			setScoreInNumber(0);
		} else {
			setScoreInNumber(score);
		}
		setProgressPercentageValue(percentage);
		setProgressValuePercentage(Number(percentage) < 0 ? 0 : Number(percentage));
		setIsProgressUpdated(true);
	};

	const saveProgress = () => {
		let assignmentTypeId = kr.assignmentTypeId;
		if (Boolean(parentOkr) && Boolean(parentOkr.goalObjectiveId)) {
			assignmentTypeId = parentOkr.assignmentTypeId;
		}
		if (parseFloat(kr.currentValue) !== parseFloat(scoreInNumber) || !kr?.isScored) {
			updateProgress(kr.goalKeyId || kr.krId, assignmentTypeId, scoreInNumber || 0, currentYear, parentOkr);
			setAnchorEl(null);
			setOpenProgressDetail(false);
			setIsProgressUpdated(false);
		}
	};
	const handleProgressCfr = async (e: any) => {
		await handleMenuClose();
		handleCfrOpen(e, 2, kr, parentOkr, 'conversation', clickedUser);
	};
	const handleViewOkr = async () => {
		await handleMenuClose();
		setLocalStorageItem('currentUser', JSON.stringify(clickedUser));
		history.push(USER_VIEW);
		props.updateRoute(USER_VIEW);
		let krId = clickedUser.goalId;
		setLocalStorageItem('highlightGoal', krId);
		setLocalStorageItem('highlightGoalKey', krId);
		setLocalStorageItem('goalType', krId);
	};
	const editAllowed = () => {
		return !isScoreLocked && !currentUser;
	};
	const handlePopperScroll = (event: any, elementId: any) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
			}
		}, 100);
	};

	const getPercentage = (user: any) => {
		let percentage: any;
		if (user?.ownStartValue === 0 && user?.ownTargetValue === 0) {
			percentage = getPercentageOfKr(user?.startValue, user?.currentValue, user?.targetValue);
		} else {
			percentage = getPercentageOfKr(user?.ownStartValue, user?.currentValue, user?.ownTargetValue);
		}
		return Number(percentage) < 0 ? 0 : Number(percentage);
	};

	return (
		<Box className='okr-list-progressbar'>
			<div
				className={`okr-list-progressbar-inner ${openProgressDetail ? 'progressbar-active' : ''}`}
				onClick={(e: any) => {
					if (!newKr) {
						console.log('inininin');
						handleToggle(e);
						handlePopperScroll(e, 'kr-popper-progress-detail');
					}
				}}
			>
				<Box className='okr-list-progress-head'>
					<Box className='contributor-avatar-section'>
						<Badge
							color='primary'
							badgeContent={
								contributorDetails && contributorDetails.length > 0 ? (
									<Typography component='span'>+{contributorDetails && contributorDetails.length}</Typography>
								) : (
									<></>
								)
							}
							invisible={contributorDetails && contributorDetails.length > 0 ? false : true}
						>
							<AvatarUser userDetail={loginUserAvatar} className='contributor-owner' />
						</Badge>
					</Box>
					<Box className='progress-bar-section'>
						<Box className='progress-slider'>
							<OkrProgressBar
								{...props}
								parentOkr={okr}
								okr={kr}
								type={'kr'}
								t={t}
								updateProgress={updateProgress}
								showEditLoader={showEditLoader}
								currentUser={currentUser}
								okrMasterData={okrMasterData}
								teamsOkr={props.teamsOkr}
								showArchiveList={showArchiveList}
								isScoreLocked={isScoreLocked}
								enqueueSnackbar={enqueueSnackbar}
								isAnyDrawerOpened={props.isAnyDrawerOpened}
								appDrawerInfo={props.appDrawerInfo}
								drawerOpen={openProgressDetail}
								newKr={newKr}
							/>
						</Box>
						{/* <Box className='kr-progress-bottom'>
							{openProgressDetail ? <></> : <Typography variant='h6'>3 days ago</Typography>}
							{drawerOpen ? <Typography variant='h6'>$ 5,000,000</Typography> : <></>}
						</Box> */}
					</Box>
					<Box className='progress-accordion-arrow'>
						<OKRButton className='accordion-icon' icon={<LeftArrow />} />
					</Box>
				</Box>
			</div>
			{openProgressDetail && (
				<Popper
					open={openProgressDetail}
					anchorEl={anchorEl}
					placement='bottom'
					transition
					className={`popper-okr-progress-bar`}
					//className={`popper-okr-progress-bar popper-progress-bar popper-progress-bar-bottom`}
					modifiers={{
						preventOverflow: {
							enabled: false,
							boundariesElement: window,
						},

						flip: {
							enabled: false, // true by default
						},
					}}
					id={`kr-popper-progress-detail`}
					container={anchorEl}
				>
					{({ TransitionProps }) => (
						<Fade {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handleClose}>
									<Box>
										<Box className={`progress-contributor-list`}>
											{!currentUser && loginUserAvatar.employeeId !== userDetail.employeeId && (
												<Box className='assign-align-user-info'>
													<Chip
														avatar={<AvatarUser userDetail={loginUserAvatar} className='contributor-owner' />}
														label={
															<>
																<Tooltip title={getFullName(loginUserAvatar)} arrow>
																	<span>{getFullName(loginUserAvatar)}</span>
																</Tooltip>
															</>
														}
														className='chip-avatar'
													/>
													<Typography className='parent-chip'>{t('parentLabel')}</Typography>
												</Box>
											)}
											{/* parent row start */}
											{/* progress-not-set class when target not set */}

											{(currentUser || loginUserAvatar.employeeId === userDetail.employeeId) && (
												<Box
													className={`progress-contributor-row ${
														!currentUser ? 'progress-parent-row' : ''
													} ${loginUserAvatar.employeeId !== userDetail.employeeId ? 'parent-row-space' : ''} ${
														!loginUserAvatar?.ownTargetValue && !loginUserAvatar?.ownStartValue
															? 'progress-not-set'
															: ''
													}`}
												>
													<Box className='progress-contributor-left'>
														<Box className='progress-contributor-info'>
															<Box className='user-info'>
																<Box className='user-img'>
																	<AvatarUser userDetail={loginUserAvatar} className='contributor-owner' />
																</Box>
																<Box className='user-info-details'>
																	<Tooltip title={getFullName(loginUserAvatar)} arrow>
																		<Typography variant='body1' className='user-name'>
																			{getFullName(loginUserAvatar)}
																		</Typography>
																	</Tooltip>
																	<Typography className='parent-chip'>{t('parentLabel')}</Typography>
																</Box>
															</Box>
														</Box>
														<Box className='progress-contributor-progress'>
															<Box className='progress-contributor-progress-inner'>
																<Box className='popup-progress-box'>
																	<Box className='popup-progress-track'>
																		{!(!loginUserAvatar?.ownTargetValue && !loginUserAvatar?.ownStartValue) ? (
																			<Box className='popup-progress-value'>
																				<Typography variant='h6'>
																					{getTargetValueFormated(
																						loginUserAvatar?.ownStartValue,
																						loginUserAvatar?.metricId,
																						loginUserAvatar?.currencyId,
																						props.okrMasterData
																					)}
																				</Typography>
																				<Typography variant='h6'>
																					{getTargetValueFormated(
																						loginUserAvatar?.ownTargetValue,
																						loginUserAvatar?.metricId,
																						loginUserAvatar?.currencyId,
																						props.okrMasterData
																					)}
																				</Typography>
																			</Box>
																		) : (
																			<></>
																		)}
																		<Box className='popup-progress-rail'>
																			<Slider
																				aria-label={t('MyGoalProgressSlider')}
																				//style={{ color }}
																				value={!currentUser ? progressValue : loginUserAvatar.contributorsContribution}
																				disabled={kr?.ownTargetValue === 0}
																				min={0}
																				max={100}
																				className={'show-blue-slider'}
																				onChange={(e, val) => {
																					if (editAllowed()) {
																						setProgressValue(val);
																						handleSliderChange(e, val);
																					}
																				}}
																			/>
																		</Box>
																	</Box>
																	{!(!loginUserAvatar?.ownTargetValue && !loginUserAvatar?.ownStartValue) && (
																		<Typography variant='h6'>{editAllowed()
																			? progressValuePercentage
																			: loginUserAvatar.contributorsContribution}
																		{'%'}</Typography>
																	)}
																</Box>
																<Box className='progress-input-area'>
																	{!loginUserAvatar?.ownTargetValue && !loginUserAvatar?.ownStartValue ? (
																		<Box className='popup-progress-value-bottom'>
																			<Typography variant='h6'>Target not set</Typography>
																		</Box>
																	) : editAllowed() ? (
																		<Box className={`progress-input-box ${isProgressUpdated ? 'action-btn-show' : ''}`}>
																			<TextField
																				placeholder={kr.metricId === 2 ? '100.00' : '100.00'}
																				className={`${popperError ? 'progress-input-unsaved' : ''}`}
																				value={scoreInNumber}
																				inputProps={{
																					maxLength: Enums.MAX_LENGTH_CURRENT_TARGET,
																					inputType: 'numberFieldProgress',
																				}}
																				onChange={(e: any) => {
																					handleFieldChange(e.target.value);
																				}}
																				name='percentage'
																				InputProps={{
																					inputComponent: NumberFormatComponent,
																					startAdornment: (
																						<InputAdornment position='start'>
																							{kr.metricId === 1
																								? '%'
																								: kr.metricId === 2
																								? getCurrencyIcon(
																										getCurrencyName(kr?.metricId, kr?.currencyId, props.okrMasterData)
																								  )
																								: '#'}
																						</InputAdornment>
																					),
																				}}
																			/>
																			{isProgressUpdated && (
																				<Box className='textfield-action-btn'>
																					<OKRButton
																						className='cancel-btn'
																						id={'cancel-btn'}
																						icon={<CancelIcon />}
																						handleClick={() => resetProgress()}
																					/>
																					<OKRButton
																						className='save-btn'
																						id={'save-btn'}
																						icon={<TickIcon />}
																						disabled={!isProgressUpdated}
																						handleClick={(e: any) => {
																							saveProgress();
																						}}
																					/>
																				</Box>
																			)}
																		</Box>
																	) : (
																		<Box className='popup-progress-value-bottom'>
																			<Typography variant='h6'>
																				{getTargetValueFormated(
																					loginUserAvatar?.myScore,
																					kr?.metricId,
																					kr?.currencyId,
																					props.okrMasterData
																				)}
																			</Typography>
																		</Box>
																	)}
																	{!(!loginUserAvatar?.ownTargetValue && !loginUserAvatar?.ownStartValue) && (
																		<Box className='progress-link-icon'></Box>
																	)}
																</Box>
															</Box>

															{/* Target not set */}

															<Box className='progress-kebab-icon'></Box>
														</Box>
													</Box>
													<Box className='progress-contributor-right'>
														<Typography variant='h5'>{getPercentage(loginUserAvatar)} %</Typography>
													</Box>
												</Box>
											)}
											{/* parent row end */}

											{/* contributor row start */}
											{contributorDetails && contributorDetails.length > 0 ? (
												contributorDetails.map(
													(item: any) =>
														item && (
															<Box
																className={`progress-contributor-row ${
																	item.employeeId === userDetail.employeeId
																		? 'progress-parent-row'
																		: 'contributor-list-info'
																} ${loginUserAvatar.employeeId !== userDetail.employeeId ? 'parent-row-space' : ''}`}
															>
																{' '}
																<Box className='progress-contributor-left'>
																	<Box className='progress-contributor-info'>
																		<Box className='user-info'>
																			<Box className='user-img'>
																				{item.isAssigned && (
																					<Tooltip title={t('givenByYou')} arrow>
																						<Box className='arrow-icon assign-arrow-icon'>
																							<AlignNewArrow />
																						</Box>
																					</Tooltip>
																				)}
																				{item.isAligned && (
																					<Tooltip title={t('selfAlignedLabel')} arrow>
																						<Box className='arrow-icon'>
																							<AlignNewArrow />
																						</Box>
																					</Tooltip>
																				)}
																				<AvatarUser userDetail={item} className='' />
																			</Box>
																			<Box className='user-info-details'>
																				<Tooltip title={getFullName(item)} arrow>
																					<Typography variant='body1' className='user-name'>
																						{getFullName(item)}
																					</Typography>
																				</Tooltip>
																				{item.employeeId === loginUserAvatar.employeeId && (
																					<Typography className='parent-chip'>{t('parentLabel')}</Typography>
																				)}
																				<Box className='kr-clap-icon'>
																					{userDetail.employeeId !== item.employeeId &&
																						userDetail.employeeId === loginUserAvatar.employeeId &&
																						item?.praiseType !== Enums.PRAISE_HIDE && (
																							<>
																								{item?.praiseType === Enums.PRAISE_SEND ? (
																									<Tooltip
																										arrow
																										title={
																											<>
																												{t('sendPraiseTooltip')} <br />{' '}
																												{`"${item?.firstName} ${item?.lastName}"`}
																											</>
																										}
																									>
																										<IconButton onClick={() => handlePraise(item, krObj)}>
																											<ClapIcon />
																										</IconButton>
																									</Tooltip>
																								) : item?.praiseType === Enums.PRAISE_SENT ? (
																									<Tooltip
																										arrow
																										title={
																											<>
																												{t('praiseSentTooltip')} <br />{' '}
																												{`"${item?.firstName} ${item?.lastName}"`}
																											</>
																										}
																									>
																										<IconButton>
																											<AnimatedIcon
																												className=''
																												width='26'
																												type='image/svg+xml'
																												alt={t('globalSearchNoRecord')}
																												imagePath={clapAnim}
																											/>
																											{/* <ClapAnimationIcon /> */}
																										</IconButton>
																									</Tooltip>
																								) : (
																									<></>
																								)}
																							</>
																						)}
																					{/* <Tooltip
																		arrow
																		title={
																			<>
																				{t('praiseSentTooltip')} <br /> {`User Name`}
																			</>
																		}
																	>
																		<IconButton>
																			<AnimatedIcon
																				className=''
																				width='26'
																				type='image/svg+xml'
																				alt={t('clap')}
																				imagePath={clapAnim}
																			/>
																		</IconButton>
																	</Tooltip> */}
																				</Box>
																			</Box>
																		</Box>
																	</Box>
																	<Box className='progress-contributor-progress'>
																		<Box className='progress-contributor-progress-inner'>
																			<Box className='popup-progress-box'>
																				<Box className='popup-progress-track'>
																					<Box className='popup-progress-value'>
																						<Typography variant='h6'>
																							{getTargetValueFormated(
																								item?.ownStartValue,
																								item?.metricId,
																								item?.currencyId,
																								props.okrMasterData
																							)}
																						</Typography>
																						<Typography variant='h6'>
																							{getTargetValueFormated(
																								item?.ownTargetValue,
																								item?.metricId,
																								item?.currencyId,
																								props.okrMasterData
																							)}
																						</Typography>
																					</Box>
																					<Box className='popup-progress-rail'>
																						<Slider
																							aria-label={t('MyGoalProgressSlider')}
																							//style={{ color }}
																							value={
																								item.employeeId === userDetail.employeeId && editAllowed()
																									? progressValue
																									: item.contributorsContribution
																							}
																							min={0}
																							max={100}
																							className={'show-blue-slider'}
																							onChange={(e, val) => {
																								if (item.employeeId === userDetail.employeeId && editAllowed()) {
																									setProgressValue(val);
																									handleSliderChange(e, val);
																								}
																							}}
																						/>
																					</Box>
																				</Box>
																				<Typography variant='h6'>
																					{item.employeeId === userDetail.employeeId && editAllowed()
																						? progressValuePercentage
																						: item.contributorsContribution}
																					{'%'}
																				</Typography>
																			</Box>
																			<Box className='progress-input-area'>
																				{item.employeeId === userDetail.employeeId && editAllowed() ? (
																					<Box
																						className={`progress-input-box  ${
																							isProgressUpdated ? 'action-btn-show' : ''
																						}`}
																					>
																						<TextField
																							placeholder={kr.metricId === 2 ? '100.00' : '100.00'}
																							className={`${popperError ? 'progress-input-unsaved' : ''}`}
																							value={scoreInNumber}
																							inputProps={{
																								maxLength: Enums.MAX_LENGTH_CURRENT_TARGET,
																								inputType: 'numberFieldProgress',
																							}}
																							onChange={(e: any) => {
																								handleFieldChange(e.target.value);
																							}}
																							name='percentage'
																							InputProps={{
																								inputComponent: NumberFormatComponent,
																								startAdornment: (
																									<InputAdornment position='start'>
																										{kr.metricId === 1
																											? '%'
																											: kr.metricId === 2
																											? getCurrencyIcon(
																													getCurrencyName(
																														kr?.metricId,
																														kr?.currencyId,
																														props.okrMasterData
																													)
																											  )
																											: '#'}
																									</InputAdornment>
																								),
																							}}
																						/>
																						{isProgressUpdated && (
																							<Box className='textfield-action-btn'>
																								<OKRButton
																									className='cancel-btn'
																									id={'cancel-btn'}
																									handleClick={() => resetProgress()}
																									icon={<CancelIcon />}
																								/>
																								<OKRButton
																									className='save-btn'
																									id={'save-btn'}
																									icon={<TickIcon />}
																									disabled={!isProgressUpdated}
																									handleClick={(e: any) => {
																										saveProgress();
																									}}
																								/>
																							</Box>
																						)}
																					</Box>
																				) : (
																					<Box className='popup-progress-value-bottom'>
																						<Typography variant='h6'>
																							{getTargetValueFormated(
																								item?.myScore,
																								item?.metricId,
																								item?.currencyId,
																								props.okrMasterData
																							)}
																						</Typography>
																					</Box>
																				)}
																				<Box className='progress-link-icon'></Box>
																			</Box>
																		</Box>
																		<Box className='progress-kebab-icon'>
																			{editAllowed() && item.employeeId !== userDetail.employeeId && (
																				<OKRButton
																					className={'more-btn'}
																					title={t('moreActionsLevel')}
																					icon={<KebabIcon />}
																					handleClick={(e: any) => handleMenuClick(e, item)}
																					tooltipPlacement={'top'}
																				/>
																			)}
																		</Box>
																	</Box>
																</Box>
																<Box className='progress-contributor-right'>
																	<Typography variant='h5'>{getPercentage(item)}%</Typography>
																</Box>
															</Box>
														)
												)
											) : (
												<></>
											)}
											{/* contributor row end */}
											{/* contributor row start */}
											{/* contributor row end */}
										</Box>
										{/* Group progress target code start here */}
										{/* <Box className='group-progress-block'>
											<Box className='group-progress-top'>
												<Box className='group-progress-left'>
													<Typography>Group Progress</Typography>
												</Box>
												<Box className='group-progress-right'>
													<Box className='progress-contributor-progress-inner'>
														<Box className='popup-progress-box'>
															<Box className='popup-progress-track'>
																<Box className='popup-progress-value'>
																	<Typography variant='h6'>$ 0</Typography>
																	<Typography variant='h6'>$ 2,500,000</Typography>
																</Box>
																<Box className='popup-progress-rail'>
																	<Slider
																		aria-label={t('MyGoalProgressSlider')}
																		min={0}
																		max={100}
																		className={'show-blue-slider'}
																	/>
																</Box>
															</Box>
															<Typography variant='h6'>{'67'}%</Typography>
														</Box>
														<Box className='progress-input-area'>
															<Box className='progress-input-box'>
																<TextField
																	placeholder={'100.00'}
																	inputProps={{
																		inputType: 'numberFieldProgress',
																	}}
																	name='percentage'
																	InputProps={{
																		startAdornment: <InputAdornment position='start'>%</InputAdornment>,
																	}}
																/>
																<Box className='textfield-action-btn'>
																	<OKRButton className='cancel-btn' id={'cancel-btn'} icon={<CancelIcon />} />
																	<OKRButton className='save-btn' id={'save-btn'} icon={<TickIcon />} />
																</Box>
															</Box>
															<Box className='progress-link-icon'></Box>
														</Box>
													</Box>
												</Box>
											</Box>
											<Box className='group-progress-bottom'>
												<Box className='group-progress-contributor-list'>
													<Box className='group-progress-contributor-row'>
														<Box className='progress-contributor-info'>
															<Box className='user-info'>
																<Box className='user-img'>
																	<Tooltip title={t('selfAligned')} arrow>
																		<Box className='arrow-icon'>
																			<AlignNewArrow />
																		</Box>
																	</Tooltip>
																	<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																		SG
																	</Avatar>
																</Box>
																<Box className='user-info-details'>
																	<Tooltip title={'Smrita Gupta'} arrow>
																		<Typography variant='body1' className='user-name'>
																			Smrita Gupta
																		</Typography>
																	</Tooltip>
																	<Typography className='parent-chip'>{t('parentLabel')}</Typography>
																</Box>
															</Box>
														</Box>
													</Box>
													<Box className='group-progress-contributor-row'>
														<Box className='progress-contributor-info'>
															<Box className='user-info'>
																<Box className='user-img'>
																	<Tooltip title={t('selfAligned')} arrow>
																		<Box className='arrow-icon'>
																			<AlignNewArrow />
																		</Box>
																	</Tooltip>
																	<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																		SG
																	</Avatar>
																</Box>
																<Box className='user-info-details'>
																	<Tooltip title={'Smrita Gupta'} arrow>
																		<Typography variant='body1' className='user-name'>
																			Smrita Gupta
																		</Typography>
																	</Tooltip>
																	<Box className='progress-kebab-icon'>
																		<OKRButton
																			className={'more-btn'}
																			title={t('moreActionsLevel')}
																			icon={<KebabIcon />}
																			//handleClick={handleMenuClick}
																			tooltipPlacement={'top'}
																		/>
																	</Box>
																</Box>
															</Box>
														</Box>
													</Box>
												</Box>
											</Box>
										</Box> */}
										{/* Group progress target code end here */}
									</Box>
								</ClickAwayListener>
							</Paper>
						</Fade>
					)}
				</Popper>
			)}

			<Popper
				open={openPopperMenu}
				anchorEl={anchorElPopperMenu}
				placement='bottom-end'
				transition
				className={`popper-menu-list progress-popper-menu`}
				id={`popper-menu`}
			>
				{({ TransitionProps }) => (
					<Fade {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleMenuClose}>
								<List>
									<ListItem id='conversation-icon' onClick={(e: any) => handleProgressCfr(e)}>
										<ConversationIcon />
										<ListItemText primary={t('conversationLabel')} />
									</ListItem>
									<ListItem id='viewOkr-icon' onClick={() => handleViewOkr()}>
										<CreateOKRIcon />
										<ListItemText primary={t('viewOkr')} />
									</ListItem>
								</List>
							</ClickAwayListener>
						</Paper>
					</Fade>
				)}
			</Popper>
		</Box>
	);
};

{
	/* <Box className='kr-progress-top'>
							<Typography variant='h6'>$ 0</Typography>
							{openProgressDetail ? (
								<Typography variant='h6' className='full-format'>
									$ 5,000,000
								</Typography>
							) : (
								<Typography variant='h6'>$ 5M</Typography>
							)}
						</Box> */
}
{
	/* <Box className='progress-contributor-progress-inner'>
														<Box className='popup-progress-box'>
															<Box className='popup-progress-track'>
																<Box className='popup-progress-rail'>
																	<Slider
																		aria-label={t('MyGoalProgressSlider')}
																		//style={{ color }}

																		//value={progressValue}
																		min={0}
																		max={100}
																		className={'show-blue-slider'}
																	/>
																</Box>
															</Box>
															<Typography variant='h6'>--</Typography>
														</Box>
														<Box className='progress-input-area'>
															<Box className='popup-progress-value-bottom'>
																<Typography variant='h6'>Target not set</Typography>
															</Box>
														</Box>
													</Box> */
}
{
	/* <Box className='progress-contributor-row progress-parent-row progress-not-set'>
											<Box className='progress-contributor-left'>
												<Box className='progress-contributor-info'>
													<Box className='user-info'>
														<Box className='user-img'>
															<Tooltip title={t('selfAligned')} arrow>
																<Box className='arrow-icon'>
																	<AlignNewArrow />
																</Box>
															</Tooltip>
															<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																SG
															</Avatar>
														</Box>
														<Box className='user-info-details'>
															<Tooltip title={'Smrita Gupta'} arrow>
																<Typography variant='body1' className='user-name'>
																	Smrita Gupta
																</Typography>
															</Tooltip>
															<Typography className='parent-chip'>{t('parentLabel')}</Typography>
														</Box>
													</Box>
												</Box>
												<Box className='progress-contributor-progress'>
													<Box className='progress-contributor-progress-inner'>
														<Box className='popup-progress-box'>
															<Box className='popup-progress-track'>
																<Box className='popup-progress-rail'>
																	<Slider
																		aria-label={t('MyGoalProgressSlider')}
																		//style={{ color }}

																		//value={progressValue}
																		min={0}
																		max={100}
																		className={'show-blue-slider'}
																	/>
																</Box>
															</Box>
															<Typography variant='h6'>--</Typography>
														</Box>
														<Box className='progress-input-area'>
															<Box className='popup-progress-value-bottom'>
																<Typography variant='h6'>Target not set</Typography>
															</Box>
														</Box>
													</Box>
													<Box className='progress-kebab-icon'></Box>
												</Box>
											</Box>
											<Box className='progress-contributor-right'>
												<Typography variant='h5'>30%</Typography>
											</Box>
										</Box> */
}
