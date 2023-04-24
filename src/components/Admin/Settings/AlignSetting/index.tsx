import React, { Fragment } from 'react';
import { Box, FormControlLabel, FormLabel, InputAdornment, Switch, TextField, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import ReactDateRangePicker from '../../../Common/ReactDateRangePicker';
import { EmailTriggerIcon, TimerIcon } from '../../../../config/svg/formElementIcons';
import { OKRButton } from '../../../Common/OKRButton';

export const AlignSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const cycleList = [
		{ cycleId: 1, cycleName: 'Monthly' },
		{ cycleId: 2, cycleName: 'Quarterly' },
		{ cycleId: 3, cycleName: 'Half Yearly' },
	];
	return (
		<>
			<Box className='align-settings'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='admin-tabpanel-head-left'>
							<Typography variant='h2'>{t('alignSettingsLabel')}</Typography>
						</Box>
						<Box className='admin-tabpanel-head-right'></Box>
					</Box>
					<Box className='align-setting-card full-rectangular-card'>
						<Box className='so-setting-head'>
							<Box>
								<Typography variant='h4' className='font-weight-normal'>
									{t('generalSettings')}
								</Typography>
							</Box>
						</Box>
						<Box className='so-setting-card-row'>
							<Box className='so-setting-card-col'>
								<Box className='perform-txt-field drawer-date-field'>
									<Box className='field-col-2'>
										<FormLabel id='set-a-duration' component='legend'>
											<CalendarIcon />
											{t('timeFrameLabel')}
										</FormLabel>
										<MultiSelect
											key={'alignCycleDropdown'}
											disabled={true}
											id='align-cycle-dropdown'
											optionsList={cycleList}
											placeHolder={t('timeFramePlaceholdar')}
											noOptionsMessage={<NoSearchRecord />}
											fetchAsyncData={false}
											isSingleSelection={false}
											performSearch={() => {}}
											closeMenuOnSelect={true}
											labelTemplate={'onlyLabel'}
											isMulti={false}
											selectClassName={`dropdown-default-wrapper`}
											selectClassNamePrefix={'dropdown-default'}
											disableSearch={true}
										/>
									</Box>
									<Box className='field-col-2'>
										<FormLabel id='set-a-duration' component='legend'>
											<CalendarIcon />
											{t('okrStartFrom')}
										</FormLabel>
										<TextField />
									</Box>
								</Box>
								<Box className='perform-txt-field drawer-date-field'>
									<Box className='field-col-2'>
										<TextField
											id='gracePeriod'
											className=''
											fullWidth
											label={
												<Fragment>
													<TimerIcon />
													{t('gracePeriodLabel')}
												</Fragment>
											}
											placeholder={t('gracePeriodPlaceholdar')}
											name='gracePeriod'
											InputLabelProps={{
												shrink: true,
											}}
											type='number'
											InputProps={{
												endAdornment: (
													<InputAdornment position='end'>
														{
															<>
																{t('daysLabel')}
																<span className='days-short-text'>{t('max90Days')}</span>
															</>
														}
													</InputAdornment>
												),
											}}
										/>
										<Typography variant='h6' className='grace-period-notes'>
											{t('gracePeriodNotes')}
										</Typography>
									</Box>
									<Box className='field-col-2'></Box>
								</Box>
							</Box>
						</Box>
						<Box className='so-setting-card-col'></Box>
					</Box>
					<Box className='so-setting-card-actions'>
						<Box className='so-setting-card-actions-left'></Box>
						<Box className='so-setting-card-actions-right'>
							<OKRButton className='btn-link' text={t('cancelBtn')} />
							<OKRButton className='btn-primary' text={t('saveBtn')} />
						</Box>
					</Box>
				</Box>
				<Box className='so-setting-card-col'></Box>
			</Box>
			<Box className='engage-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('triggerForEmail')}
						</Typography>
					</Box>
				</Box>
				<Box className='trigger-for-email'>
					<Box className='setting-blue-box committed-okr-box'>
						<Box className='setting-blue-box-head'>
							<Box className='head-left'>
								<EmailTriggerIcon />
								{t('planningPeriod')}
							</Box>
							<FormControlLabel
								control={
									<Switch
										id='isEmailPlanningPeriod'
										name='isEmailPlanningPeriod'
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								}
								label={''}
							/>
						</Box>

						<Box className='setting-user-action'>
							<Box className='setting-des perform-txt-field'>
								<TextField
									fullWidth
									className='helperText-bottom'
									label={
										<>
											<CalendarIcon /> {t('setDaysLabel')}
										</>
									}
									name='email-trigger'
									InputLabelProps={{
										shrink: true,
									}}
									type='number'
									InputProps={{
										endAdornment: (
											<InputAdornment position='end'>
												{
													<>
														<span className='days-short-text'>{t('max30Days')}</span>
													</>
												}
											</InputAdornment>
										),
									}}
								/>
							</Box>
						</Box>
						<Box className='committed-okr-des-box'>
							<Typography variant='h6'>{t('performCommittedOkr')}</Typography>
						</Box>
					</Box>
					<Box className='setting-blue-box committed-okr-box'>
						<Box className='setting-blue-box-head'>
							<Box className='head-left'>
								<EmailTriggerIcon />
								{t('executionPeriod')}
							</Box>
							<FormControlLabel
								control={
									<Switch
										id='isEmailPlanningPeriod'
										name='isEmailPlanningPeriod'
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								}
								label={''}
							/>
						</Box>

						<Box className='setting-user-action'>
							<Box className='setting-des perform-txt-field'>
								<TextField
									fullWidth
									className='helperText-bottom'
									label={
										<>
											<CalendarIcon /> {t('setDaysLabel')}
										</>
									}
									name='email-trigger'
									InputLabelProps={{
										shrink: true,
									}}
									type='number'
									InputProps={{
										endAdornment: (
											<InputAdornment position='end'>
												{
													<>
														<span className='days-short-text'>{t('max30Days')}</span>
													</>
												}
											</InputAdornment>
										),
									}}
								/>
							</Box>
						</Box>
						<Box className='committed-okr-des-box'>
							<Typography variant='h6'>{t('performCommittedOkr')}</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='so-setting-card-actions'>
				<Box className='so-setting-card-actions-left'></Box>
				<Box className='so-setting-card-actions-right'>
					<OKRButton className='btn-link' text={t('cancelBtn')} />
					<OKRButton className='btn-primary' text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
