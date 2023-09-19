import React from 'react';
import { Box, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkrCard.scss';
import { OKRButton } from '../../../../../Common/OKRButton';
import { Enums } from '../../../../../../config/enums';
import { DeleteIcon } from '../../../../../../config/svg/CommonSvg';
import { CalendarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { SettingsIcon } from '../../../../../../config/svg/MyGoalSvg';
import { getMonthDate } from '../../../../../../config/utils';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';

export const CreateDefaultOkrDetails = (props: any) => {
	const {
		defaultOkrFormDetails,
		handleObjectiveNameChange,
		handleKrNameChange,
		handleKrDrawerOpen,
		handleOkrDeletionClick,
		handleKRDeletionClick,
		selectedCycleDetails,
		handleDraftDefaultOkrClick,
		handleSaveAndPublishLaterDefaultOkrClick,
		handlePublishDefaultOkrClick,
		okrNameError,
		showLoader,
	} = props;
	const { t } = useTranslation();

	const getQuarterDetails = () => {
		const { symbol, year } = selectedCycleDetails || {};

		return symbol && year ? `(${symbol}, ${year})` : '';
	};
	const checkKrDIsable = () => {
		return !defaultOkrFormDetails?.name || defaultOkrFormDetails?.name?.trim() === '' ? true : false;
	};

	return (
		<>
			{defaultOkrFormDetails?.assignType === Enums.ZERO ? (
				<> Let's add an objective</>
			) : (
				<Box className='create-default-okr-card'>
					<Box className='create-default-okr-card-inner'>
						<Box className='create-default-obj'>
							<TextField
								className='add-objective'
								id='create-default-obj-field'
								multiline
								autoFocus={true}
								maxRows={2}
								placeholder={t('AddAnobjective')}
								InputProps={{ 'aria-label': 'Add Default Objective', disableUnderline: true }}
								name={'name'}
								value={defaultOkrFormDetails?.name || ''}
								onChange={handleObjectiveNameChange}
								error={okrNameError?.error}
								helperText={
									okrNameError?.error && okrNameError?.errorText ? (
										<>
											<ErrorIcon />
											{okrNameError?.errorText}
										</>
									) : (
										''
									)
								}
							/>
							{defaultOkrFormDetails?.name && defaultOkrFormDetails?.name?.trim() !== '' ? (
								<Box className='default-okr-field-actions'>
									<OKRButton
										className='delete-btn'
										id='objective-delete-btn'
										icon={<DeleteIcon />}
										text={t('delete')}
										title={t('delete')}
										handleClick={handleOkrDeletionClick}
									/>
								</Box>
							) : (
								<></>
							)}
						</Box>
						{defaultOkrFormDetails?.defaultGoalKeys && defaultOkrFormDetails?.defaultGoalKeys.length ? (
							defaultOkrFormDetails?.defaultGoalKeys.map((krItem: any, krIndex: number) => {
								return (
									<Box className='create-default-kr'>
										<Box className='create-default-kr-inner'>
											<TextField
												className='add-kr'
												id={`create_default_kr_field_index_${krIndex}`}
												multiline
												maxRows={2}
												placeholder={t('addKeyRes')}
												InputProps={{ 'aria-label': 'Add Default Key Result', disableUnderline: true }}
												disabled={checkKrDIsable()}
												value={krItem?.name || ''}
												onChange={(event) => handleKrNameChange(event, krItem, krIndex)}
												error={krItem?.isKrNameError}
												helperText={
													krItem?.isKrNameError && krItem?.krNameErrorMsg ? (
														<>
															<ErrorIcon />
															{krItem?.krNameErrorMsg}
														</>
													) : (
														''
													)
												}
											/>
											{krItem?.name && krItem?.name?.trim() !== '' ? (
												<Box className='default-okr-field-actions'>
													<Box className='set-timeline-area'>
														<Box className='timeline-field'>
															<Box className='calendar-btn'>
																<OKRButton
																	title={t('blankSelection')}
																	text={
																		krItem?.endDate ? `${getMonthDate(krItem?.endDate)} ${getQuarterDetails()}` : ''
																	}
																	icon={<CalendarIcon />}
																	disabled={checkKrDIsable()}
																	handleClick={(e) => {
																		handleKrDrawerOpen(e, krItem, krIndex);
																	}}
																/>
															</Box>
														</Box>
													</Box>
													<OKRButton
														className={`settings-btn ${
															krItem?.isMetricTypeError || krItem?.isMetricCurrencyError ? 'settings-btn-error' : ''
														}`}
														id='default-obj-setting-btn'
														icon={<SettingsIcon />}
														disabled={checkKrDIsable()}
														handleClick={(e) => {
															handleKrDrawerOpen(e, krItem, krIndex);
														}}
														text={t('attributesLabel')}
														title={t('okrHoverText')}
														tooltipClassName={`tooltip-layout3 ${
															krItem?.isMetricTypeError || krItem?.isMetricCurrencyError ? 'tooltip-error-new' : ''
														}`}
													/>
													<OKRButton
														className='delete-btn'
														id='objective-delete-btn'
														icon={<DeleteIcon />}
														text={t('delete')}
														title={t('delete')}
														disabled={checkKrDIsable()}
														handleClick={(e) => handleKRDeletionClick(e, krItem, krIndex)}
													/>
												</Box>
											) : (
												<></>
											)}
										</Box>
									</Box>
								);
							})
						) : (
							<></>
						)}
					</Box>
					<Box className='create-deafult-okr-actions'>
						<OKRButton
							className='btn-link'
							id='save-as-draft'
							text={t('saveAsDraft')}
							disabled={showLoader}
							handleClick={handleDraftDefaultOkrClick}
						/>
						<OKRButton
							className='btn-link'
							id='save-publish-later'
							text={t('savePublishLater')}
							disabled={showLoader}
							handleClick={handleSaveAndPublishLaterDefaultOkrClick}
						/>
						<OKRButton
							className='btn-primary'
							id='default-obj-save-btn'
							text={t('publishLabel')}
							disabled={showLoader}
							handleClick={handlePublishDefaultOkrClick}
						/>
					</Box>
				</Box>
			)}
		</>
	);
};
