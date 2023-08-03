import React, { Fragment, useState, useEffect } from 'react';
import { Box, ClickAwayListener, FormLabel, Grid, Popper, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ScaleTypeDropdown } from '../ScaleTypeDropdown';
import {
	MultiChoiceIcon,
	PointIcon,
	ReportsTooltipIcon,
	ScaleName,
	ScaleType,
} from '../../../../../config/svg/CommonSvgIcon';
import { DeleteIcon, DragIndicator, WeightIcon } from '../../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../../Common/OKRButton';
import { Enums } from '../../../../../config/enums';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';
import {
	getRemainingCharacter,
	getScaleNameBasedOnType,
	getScaleNamePlaceholderBasedOnType,
	numberOnly,
} from '../../../../../config/utils';
import AlertDialog from '../../../../Common/Dialog';

export const CustomScaleForm: React.FC<any> = (props: any) => {
	const {
		customScaleDetails,
		// setCustomScaleDetails,
		handleScaleNameChange,
		handleScaleActiveToggleClick,
		customScaleFormError,
		// setCustomScaleFormError,
		updateRatingScale,
		handleConfirmDeleteRatingScaleClick,
		// isCustomScaleEdited,
		// setIsCustomScaleEdited,
		customScaleType,
		scaleDetails,
	} = props;
	const { t } = useTranslation();
	const ratingScaleNameMaxLength = 30;

	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const [openDeleteDialog, setOpenDeleteDialog] = useState<any>({ open: false, details: null });

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const checkRatingScaleLength = () => {
		const val =
			customScaleDetails?.ratingScaleDetails && customScaleDetails?.ratingScaleDetails?.length
				? customScaleDetails?.ratingScaleDetails.filter((rec: any) => !rec?.isDisable)
				: [];
		return val && val?.length > 2 ? true : false;
	};
	const handleRatingScaleNameChange = (event: any, scale: any) => {
		const { value } = event?.target || {};
		updateRatingScale(scale, 'ratingScale', value);
	};
	const handleRatingScalePointChange = (event: any, scale: any) => {
		const { value } = event?.target || {};
		// Validate input using regular expression
		if (numberOnly(value)) {
			updateRatingScale(scale, 'point', value);
		}
	};
	const handleDeleteRatingScaleItem = (event: any, scale: any) => {
		setOpenDeleteDialog({ open: true, details: { scale } });
	};
	const handleDialogCancelClick = (e: any, type: any) => {
		e.preventDefault();
		if (type === 2) {
			const { scale } = openDeleteDialog?.details || {};
			if (scale) {
				setOpenDeleteDialog({ open: false, details: null });
				handleConfirmDeleteRatingScaleClick(e, scale);
			}
		} else {
			setOpenDeleteDialog({ open: false, details: null });
		}
	};
	// console.log('customScaleDetails ===> ', customScaleDetails, customScaleType, scaleDetails);

	return (
		<>
			<Box className='custom-scale-form'>
				<Box className='custom-scale-top'>
					<Box className='drawer-input-field helperText-bottom '>
						<FormLabel id='scale-type' component='legend'>
							<ScaleType />
							{t('scaleType')}
						</FormLabel>
						<ScaleTypeDropdown {...props} callingFrom={'manageScale'} />
					</Box>

					<Box className='scale-name-field'>
						<Box className='drawer-input-field '>
							<TextField
								id='scaleNameCustomScale'
								className='field-col2 helperText-bottom'
								label={
									<Fragment>
										<ScaleName />
										{t('scaleName')}
									</Fragment>
								}
								placeholder={t('scaleNamePlaceholder')}
								disabled={customScaleType === 'View' ? true : false}
								value={customScaleDetails?.scaleName || ''}
								name={'scaleName'}
								error={customScaleFormError?.scaleName || false}
								helperText={
									customScaleFormError?.scaleName ? (
										<>
											<ErrorIcon /> {customScaleFormError?.errorMessage || ''}
										</>
									) : null
								}
								onChange={handleScaleNameChange}
								inputProps={{ maxLength: 150 }}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('scaleNamePlaceholder'), disableUnderline: true }}
							/>
							<Box className='role-status-field'>
								<Grid component='label' container>
									<Grid item>
										<Box>
											<Switch
												id='isScaleActive'
												name='isScaleActive'
												disabled={customScaleType === 'View' ? true : false}
												checked={customScaleDetails?.isScaleActive || false}
												onChange={handleScaleActiveToggleClick}
												inputProps={{ 'aria-label': 'controlled' }}
											/>
										</Box>
									</Grid>
									<Grid item>{t('Active')}</Grid>
								</Grid>
							</Box>
						</Box>
						{/* <Typography variant='h6'>
							{t('charactersRemaining')}: {getRemainingCharacter(customScaleDetails?.scaleName, 150)}
						</Typography> */}
					</Box>
				</Box>
				<Box className='drawer-blue-bg-full'>
					<Box className='rating-type-listing'>
						<Box className='rating-type-head'>
							<Box className='rating-row'>
								<Box className='col-1'></Box>
								<Box className='col-2'>
									<Box className='weightage-head'>
										<Typography variant='h5'>
											<PointIcon />
											{t('points')}
										</Typography>
										<Box
											aria-owns={open ? 'mouse-over-popover' : undefined}
											aria-haspopup='true'
											onClick={handleOpen}
											//onMouseLeave={handleClose}
											component={'div'}
											className='filter-info-box'
										>
											<OKRButton id={'btnId'} icon={<ReportsTooltipIcon />} className={'info-icon'} />
											<Popper
												className={'role-description-popup point-tooltip'}
												open={open}
												anchorEl={anchorEl}
												transition
												placement={'right-start'}
											>
												<ClickAwayListener onClickAway={handleClose}>
													<Box className='textarea-expand generate-okr-filter-selected'>
														<Typography variant='body1'>{t('pointsTooltip')}</Typography>
													</Box>
												</ClickAwayListener>
											</Popper>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='rating-type-content'>
							{customScaleDetails?.ratingScaleDetails && customScaleDetails?.ratingScaleDetails?.length ? (
								customScaleDetails?.ratingScaleDetails.map((scale: any, indexVal: number) => {
									const {
										ratingScale,
										point,
										scaleIndex,
										isDisable,
										isError,
										errorMessage,
										isPointError,
										pointErrorMessage,
									} = scale;

									return (
										<>
											<Box className={`rating-row ${isDisable ? 'rating-row-option' : ''}`}>
												<Box className='col-1'>
													<Box className='question-text'>
														<Box className='question-label'>
															{/* <DragIndicator /> */}
															<Typography variant='h5'>
																{customScaleDetails?.scaleTypeId !== Enums.THREE ? (
																	<Typography component='span'>{scaleIndex}</Typography>
																) : (
																	<></>
																)}
																{getScaleNameBasedOnType(
																	customScaleDetails?.scaleTypeId,
																	customScaleDetails?.scaleType
																)}
																{customScaleDetails?.scaleTypeId === Enums.THREE ? (
																	<Typography component='span' className='slide-txt'>
																		{scaleIndex}
																	</Typography>
																) : (
																	<></>
																)}
															</Typography>
															{/* <Typography variant='h5'>
															<MultiChoiceIcon />
														</Typography>
														<Typography variant='h5'>Slide 1</Typography> */}
														</Box>
														<Box className='textbox-wrap'>
															<TextField
																id={`ratingScaleItem_${indexVal + 1}`}
																className='field-col2 helperText-bottom'
																label={<></>}
																placeholder={
																	isDisable
																		? t('addOption')
																		: t('ratingPlaceholder', {
																				scaleType: getScaleNamePlaceholderBasedOnType(
																					customScaleDetails?.scaleTypeId,
																					customScaleDetails?.scaleType
																				),
																		  })
																}
																disabled={customScaleType === 'View' ? true : false}
																value={ratingScale || ''}
																name={isDisable ? t('AddOption') : t('slideRating')}
																error={isError || false}
																helperText={
																	isError && errorMessage ? (
																		<>
																			<ErrorIcon /> {errorMessage || ''}
																		</>
																	) : null
																}
																onChange={(e: any) => handleRatingScaleNameChange(e, scale)}
																inputProps={{ maxLength: ratingScaleNameMaxLength }}
																InputLabelProps={{
																	shrink: true,
																}}
																InputProps={{
																	'aria-label': t('ratingPlaceholder', {
																		scaleType: getScaleNamePlaceholderBasedOnType(
																			customScaleDetails?.scaleTypeId,
																			customScaleDetails?.scaleType
																		),
																	}),
																	disableUnderline: true,
																}}
															/>
															{isDisable ? (
																<></>
															) : (
																<Typography variant='h6'>
																	{t('charactersRemaining')}: {getRemainingCharacter(ratingScale, 30)}
																</Typography>
															)}
														</Box>
													</Box>
												</Box>
												<Box className='col-2'>
													{isDisable ? (
														<></>
													) : (
														<Box className='weightage-wrap'>
															<TextField
																className='field-col2 helperText-bottom'
																label={<></>}
																placeholder={t('points')}
																disabled={customScaleType === 'View' ? true : false}
																value={point}
																onChange={(e: any) => handleRatingScalePointChange(e, scale)}
																error={isPointError || false}
																helperText={
																	isPointError ? (
																		<>
																			<ErrorIcon /> {pointErrorMessage || ''}
																		</>
																	) : null
																}
																inputProps={{ maxLength: ratingScaleNameMaxLength }}
																InputLabelProps={{
																	shrink: true,
																}}
																InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
															/>
															{checkRatingScaleLength() && customScaleType !== 'View' ? (
																<OKRButton
																	icon={<DeleteIcon />}
																	disabled={customScaleType === 'View' ? true : false}
																	handleClick={(e: any) => handleDeleteRatingScaleItem(e, scale)}
																	className='editIcon'
																/>
															) : (
																<></>
															)}
														</Box>
													)}
												</Box>
											</Box>
										</>
									);
								})
							) : (
								<></>
							)}
						</Box>
					</Box>
				</Box>
				<Box className='note-text'>
					<Typography variant='h6'>{t('customScaleNote')}</Typography>
				</Box>
			</Box>
			{openDeleteDialog && openDeleteDialog?.open && (
				<AlertDialog
					module='deleteMyObjective'
					message={t('deleteRatingScale')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={openDeleteDialog?.open}
				/>
			)}
		</>
	);
};
