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
import { getRemainingCharacter } from '../../../../../config/utils';

export const CustomScaleForm: React.FC<any> = (props: any) => {
	const {
		customScaleDetails,
		setCustomScaleDetails,
		handleScaleNameChange,
		handleScaleActiveToggleClick,
		customScaleFormError,
		setCustomScaleFormError,
	} = props;
	const { t } = useTranslation();
	const ratingScaleNameMaxLength = 30;

	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	console.log('customScaleDetails ===> ', customScaleDetails, customScaleDetails?.defaultRatingScale);

	return (
		<Box className='custom-scale-form'>
			<Box className='custom-scale-top'>
				<Box className='drawer-input-field helperText-bottom '>
					<FormLabel id='scale-type' component='legend'>
						<ScaleType />
						{t('scaleType')}
					</FormLabel>
					<ScaleTypeDropdown {...props} />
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
							value={customScaleDetails?.scaleName || ''}
							name={'scaleName'}
							error={customScaleFormError?.scaleName || false}
							helperText={
								customScaleFormError?.scaleName ? (
									<>
										<ErrorIcon /> {'Please enter scale name'}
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
					<Typography variant='h6'>
						{t('charactersRemaining')}: {getRemainingCharacter(customScaleDetails?.scaleName, 150)}
					</Typography>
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
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<DragIndicator />
										<Typography variant='h5'>1 Star</Typography>
										{/* <Typography variant='h5'>
											<MultiChoiceIcon />
										</Typography>
										<Typography variant='h5'>Slide 1</Typography> */}
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('ratingPlaceholder')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											inputProps={{ maxLength: ratingScaleNameMaxLength }}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('ratingPlaceholder'), disableUnderline: true }}
										/>
										<Typography variant='h6'>
											{t('charactersRemaining')}: {ratingScaleNameMaxLength}
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={1}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										inputProps={{ maxLength: ratingScaleNameMaxLength }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
									<OKRButton icon={<DeleteIcon />} className='editIcon' />
								</Box>
							</Box>
						</Box>
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<DragIndicator />
										<Typography variant='h5'>2 Star</Typography>
										{/* <Typography variant='h5'>
											<MultiChoiceIcon />
										</Typography>
										<Typography variant='h5'>Slide 2</Typography> */}
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('Enter star rating scale')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('Enter slide rating scale'), disableUnderline: true }}
										/>
										<Typography variant='h6'>
											{t('charactersRemaining')}: {ratingScaleNameMaxLength}
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={2}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
									<OKRButton icon={<DeleteIcon />} className='editIcon' />
								</Box>
							</Box>
						</Box>
						<Box className='rating-row rating-row-option'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										{/* <DragIndicator /> */}
										<Typography variant='h5'>3 Star</Typography>
										{/* <Typography variant='h5'>
											<MultiChoiceIcon />
										</Typography>
										<Typography variant='h5'>Slide 3</Typography> */}
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('addOption')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('AddOption')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('addOption'), disableUnderline: true }}
										/>
										{/* <Typography variant='h6'>Characters remaining: {ratingScaleNameMaxLength}</Typography> */}
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								{/* <Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('Weightage')}
										value={2}
										name={t('Weightage')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('Weightage'), disableUnderline: true }}
									/>
									<OKRButton icon={<DeleteIcon />} className='editIcon' />
								</Box> */}
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='note-text'>
				<Typography variant='h6'>{t('customScaleNote')}</Typography>
			</Box>
		</Box>
	);
};
