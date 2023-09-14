import React from 'react';
import { Box, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkrCard.scss';
import { OKRButton } from '../../../../../Common/OKRButton';
import { Enums } from '../../../../../../config/enums';
import { DeleteIcon } from '../../../../../../config/svg/CommonSvg';
import { CalendarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { SettingsIcon } from '../../../../../../config/svg/MyGoalSvg';

export const CreateDefaultOkrDetails = (props: any) => {
	const { defaultOkrFormDetails, handleObjectiveNameChange, handleKrNameChange, handleKrDrawerOpen } = props;
	const { t } = useTranslation();

	return (
		<>
			{defaultOkrFormDetails?.assignType !== Enums.ZERO ? (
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
							/>
							<Box className='default-okr-field-actions'>
								<OKRButton
									className='delete-btn'
									id='objective-delete-btn'
									icon={<DeleteIcon />}
									text={t('delete')}
									title={t('delete')}
								/>
							</Box>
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
												value={krItem?.name || ''}
												onChange={(event) => handleKrNameChange(event, krItem, krIndex)}
											/>
											<Box className='default-okr-field-actions'>
												<Box className='set-timeline-area'>
													<Box className='timeline-field'>
														<Box className='calendar-btn'>
															<OKRButton
																title={t('blankSelection')}
																text={'Sep 30 (Q3, 2023'}
																icon={<CalendarIcon />}
																handleClick={(e) => {
																	handleKrDrawerOpen(e);
																}}
															/>
														</Box>
													</Box>
												</Box>
												<OKRButton
													className={'settings-btn'}
													id='default-obj-setting-btn'
													icon={<SettingsIcon />}
													handleClick={(e) => {
														handleKrDrawerOpen(e);
													}}
													text={t('attributesLabel')}
													title={t('okrHoverText')}
													tooltipClassName={'tooltip-layout3'}
												/>
												<OKRButton
													className='delete-btn'
													id='objective-delete-btn'
													icon={<DeleteIcon />}
													text={t('delete')}
													title={t('delete')}
												/>
											</Box>
										</Box>
									</Box>
								);
							})
						) : (
							<></>
						)}
					</Box>
					<Box className='create-deafult-okr-actions'>
						<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
						<OKRButton className='btn-link' id='save-publish-later' text={t('savePublishLater')} />
						<OKRButton className='btn-primary' id='default-obj-save-btn' text={t('publishLabel')} />
					</Box>
				</Box>
			)}
		</>
	);
};
