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

export const OKRProgressEditable: React.FC<any> = (props) => {
	const {
		contributorData,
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
		handleMenuClick,
		setAnchorEl,
		anchorEl,
		openProgressDetail,
		setOpenProgressDetail,
		isProgressUpdated,
		setIsProgressUpdated,
		popperError,
		setPopperError,
	} = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	return (
		<>
			<Box className='progress-contributor-left'>
				<Box className='progress-contributor-info'>
					<Box className='user-info'>
						<Box className='user-img'>
							{contributorData.isAssigned && (
								<Tooltip title={t('givenByYou')} arrow>
									<Box className='arrow-icon assign-arrow-icon'>
										<AlignNewArrow />
									</Box>
								</Tooltip>
							)}
							{contributorData.isAligned && (
								<Tooltip title={t('selfAlignedLabel')} arrow>
									<Box className='arrow-icon'>
										<AlignNewArrow />
									</Box>
								</Tooltip>
							)}
							<AvatarUser userDetail={contributorData} className='contributor-owner' />
						</Box>
						<Box className='user-info-details'>
							<Tooltip title={getFullName(contributorData)} arrow>
								<Typography variant='body1' className='user-name'>
									{getFullName(contributorData)}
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
								{contributorData.employeeId === loginUserAvatar.employeeId &&
								contributorData?.ownTargetValue &&
								contributorData?.ownStartValue ? (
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
								<Typography variant='h6'>
									{editAllowed() ? progressValuePercentage : loginUserAvatar.realScore}
									{'%'}
								</Typography>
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
														? getCurrencyIcon(getCurrencyName(kr?.metricId, kr?.currencyId, props.okrMasterData))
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
		</>
	);
};
