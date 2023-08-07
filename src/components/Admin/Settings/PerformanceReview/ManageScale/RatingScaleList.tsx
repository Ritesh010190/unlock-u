import React, { Fragment } from 'react';
import { Box, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DeleteIcon } from '../../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../../Common/OKRButton';
import { Enums } from '../../../../../config/enums';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';
import {
	getRemainingCharacter,
	getScaleNameBasedOnType,
	getScaleNamePlaceholderBasedOnType,
} from '../../../../../config/utils';

export const RatingScaleList: React.FC<any> = (props: any) => {
	const {
		customScaleDetails,
		customScaleType,
		handleRatingScaleNameChange,
		handleRatingScalePointChange,
		checkRatingScaleLength,
		handleDeleteRatingScaleItem,
	} = props;
	const { t } = useTranslation();
	const ratingScaleNameMaxLength = 30;

	return (
		<Box className='rating-type-content'>
			{customScaleDetails?.ratingScaleDetails && customScaleDetails?.ratingScaleDetails?.length ? (
				customScaleDetails?.ratingScaleDetails.map((scale: any, indexVal: number) => {
					const { ratingScale, point, scaleIndex, isDisable, isError, errorMessage, isPointError, pointErrorMessage } =
						scale;

					return (
						<>
							<Box className={`rating-row ${isDisable ? 'rating-row-option' : ''}`}>
								<Box className='col-1'>
									<Box className='question-text'>
										<Box className='question-label'>
											<Typography variant='h5'>
												{/* {customScaleDetails?.scaleTypeId !== Enums.THREE ? (
													<Typography component='span'>{scaleIndex}</Typography>
												) : (
													<></>
												)} */}
												{getScaleNameBasedOnType(customScaleDetails?.scaleTypeId, customScaleDetails?.scaleType)}
												{/* {customScaleDetails?.scaleTypeId === Enums.THREE ? (
													<Typography component='span' className='slide-txt'>
														{scaleIndex}
													</Typography>
												) : (
													<></>
												)} */}
												<Typography component='span' className='slide-txt'>
													{scaleIndex}
												</Typography>
											</Typography>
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
											{isDisable || customScaleType === 'View' ? (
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
													isPointError && pointErrorMessage ? (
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
													title={t('delete')}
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
	);
};
