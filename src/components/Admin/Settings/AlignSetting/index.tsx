import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, FormLabel, InputAdornment, Switch, TextField, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';
import { CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { EmailTriggerIcon, ErrorIcon, TeamsIcon, TimerIcon } from '../../../../config/svg/formElementIcons';
import { OKRButton } from '../../../Common/OKRButton';
import moment from 'moment';
import { DatePickerField } from '../../CommonComponent/DatePickerField';
import { Enums } from '../../../../config/enums';
import { MeetingDays } from '../../../../config/svg/CommonSvg';
import LinearLoader from '../../../Common/Loader';

export const AlignSetting: React.FC<any> = (props: any) => {
	const { getCyclesData, cycleMasterData, parentOrganisation } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const [showLoader, setShowLoader] = useState(false);
	const [selectedCycle, setSelectedCycle] = useState({});
	const [cycleList, setCycleList] = useState([]);
	const [organisationDetails, setOrganisationDetails] = useState<any>({});
	const [orgOriginalData, setOrgOriginalData] = useState<any>({});
	const [selectedDate, setDate] = useState(moment('2020-12-12'));
	const [zeroNotAllowed, setZeroNotAllowed] = useState<boolean>(false);
	const [formEdited, setFormEdited] = useState<boolean>(false);
	const [emailPlanningPeriodError, setEmailPlanningPeriodError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [emailExecutionPeriodError, setEmailExecutionPeriodError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});

	useEffect(() => {
		props.getParentOrganization();
	}, []);

	useEffect(() => {
		if (!cycleMasterData.length) {
			setShowLoader(false);
			getCyclesData();
		} else {
			setShowLoader(false);
		}
	}, []);

	useEffect(() => {
		if (parentOrganisation && parentOrganisation.teamId) {
			setOrganisationDetails(parentOrganisation);
			setOrgOriginalData(parentOrganisation);
			setDate(parentOrganisation.cycleStartDate);
		}
	}, [parentOrganisation]);

	useEffect(() => {
		if (cycleMasterData.length && parentOrganisation.teamId) {
			setShowLoader(false);
			let cycles = cycleMasterData.map((cycle: any) => {
				return {
					...cycle,
					label: cycle.cycleName,
					value: cycle.cycleId,
				};
			});
			let currentCycle = cycles.filter((item: any) => item.cycleId === parentOrganisation.cycleId);
			setCycleList(cycles);
			setSelectedCycle(currentCycle[0]);
		}
	}, [cycleMasterData, parentOrganisation]);

	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};

	const handleAlignSettingsSave = async () => {
		setShowLoader(true);
		if (organisationDetails?.emailExecutionPeriod === 0 && organisationDetails?.isEmailExecutionPeriod) {
			setZeroNotAllowed(true);
			setEmailExecutionPeriodError({
				error: t('zeroNotAllowedText'),
				helperText: t('zeroNotAllowedText'),
				type: 'emailExecutionPeriod',
			});

			return false;
		}
		let orgData = {
			teamId: organisationDetails.teamId,
			cycleId: organisationDetails.cycleId,
			gracePeriod: organisationDetails.gracePeriod,
			cycleStartDate: organisationDetails.cycleStartDate,
			emailPlanningPeriod: organisationDetails.emailPlanningPeriod,
			emailExecutionPeriod: organisationDetails.emailExecutionPeriod,
			isEmailPlanningPeriod: organisationDetails.isEmailPlanningPeriod,
			isEmailExecutionPeriod: organisationDetails.isEmailExecutionPeriod,
			industryType: organisationDetails.industryType,
		};

		const response = await props.updateAlignSettings(orgData);
		if (response && response.data.status === 200) {
			setShowLoader(false);
			showApiMsgs(t('alignSettingsUpdatedSuccess'), 'success');
		} else {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages}`, 'error');
			setShowLoader(false);
		}
	};

	const handleAlignSettingReset = async () => {
		setOrganisationDetails(orgOriginalData);
	};

	const onCycleSelect = (value: any) => {
		setSelectedCycle(value);
	};

	const handleOrganisationIndustryChange = (e: any) => {
		const { name, value } = e.target;
		let organisation = { ...organisationDetails };
		organisation[name] = value;
		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	const handleOrganisationFieldsChange = (e: any) => {
		const { name, value } = e.target;
		if (e.target.value !== 0) {
			setZeroNotAllowed(false);
		}
		let organisation = { ...organisationDetails };
		organisation[name] = parseInt(value);
		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	const handleOrganisationFieldsBlur = (e: any) => {
		const { name, value } = e.target;
		let organisation = { ...organisationDetails };
		if (!value) {
			organisation[name] = 0;
		}
		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	const handleOrganisationToggleChange = (e: any) => {
		const { name, checked } = e.target;
		let organisation = { ...organisationDetails };
		organisation[name] = checked;

		if (name === 'isEmailPlanningPeriod' && !checked) {
			organisation['emailPlanningPeriod'] = 0;
		}

		if (name === 'isEmailExecutionPeriod' && !checked) {
			organisation['emailExecutionPeriod'] = 0;
		}

		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	return (
		<>
			{showLoader && (
				<Box className='loader-wrap'>
					<LinearLoader />
				</Box>
			)}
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
								<Box className='settings-fields'>
									<Box className='settings-fields-col'>
										<FormLabel id='set-a-duration' component='legend'>
											<CalendarIcon />
											{t('timeFrameLabel')}
										</FormLabel>
										<MultiSelect
											key={'alignCycleDropdown'}
											disabled={true}
											id='align-cycle-dropdown'
											selectedOptions={selectedCycle}
											optionsList={cycleList}
											onSelectOption={(value: any) => {
												onCycleSelect(value);
											}}
											customFilter={(option: any, searchText: any) => {
												if (option.label.toLowerCase().includes(searchText.toLowerCase())) {
													return true;
												}
											}}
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
									<Box className='settings-fields-col'>
										{/* <FormLabel id='set-a-duration' component='legend'>
											<CalendarIcon />
											{t('okrStartFrom')}
										</FormLabel>
										<TextField /> */}
										<DatePickerField {...props} selectedDate={selectedDate} label={t('okrStartFrom')} disabled={true} />
									</Box>
								</Box>
								<Box className='settings-fields'>
									<Box className='settings-fields-col'>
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
											value={organisationDetails.gracePeriod}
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
											onChange={(e) => {
												let value = parseInt(e.target.value) || 0;
												value >= 0 && value <= Enums.GRACE_PERIOD && handleOrganisationFieldsChange(e);
											}}
											onBlur={(e) => {
												handleOrganisationFieldsBlur(e);
											}}
										/>
										<Typography variant='h6' className='grace-period-notes'>
											{t('gracePeriodNotes')}
										</Typography>
									</Box>
									<Box className='settings-fields-col'>
										<TextField
											id='industryType'
											className=''
											fullWidth
											label={
												<Fragment>
													<TeamsIcon />
													{t('industryLabel')}
												</Fragment>
											}
											placeholder={t('industryLabelPlaceholdar')}
											value={organisationDetails.industryType}
											name='industryType'
											InputLabelProps={{
												shrink: true,
											}}
											type='string'
											onChange={(e) => {
												handleOrganisationIndustryChange(e);
											}}
										/>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='align-setting-card full-rectangular-card'>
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
												checked={Boolean(organisationDetails?.isEmailPlanningPeriod)}
												inputProps={{ 'aria-label': 'controlled' }}
												onChange={handleOrganisationToggleChange}
											/>
										}
										label={''}
									/>
								</Box>

								<Box className='setting-user-action'>
									<Box className='setting-des perform-txt-field'>
										<TextField
											id='emailPlanningPeriod'
											fullWidth
											className='helperText-bottom'
											label={
												<>
													<MeetingDays /> {t('setDaysLabel')}
												</>
											}
											name='emailPlanningPeriod'
											placeholder={t('planningPeriodLabel')}
											value={organisationDetails?.emailPlanningPeriod || Enums.ZERO}
											InputLabelProps={{
												shrink: true,
											}}
											type='number'
											InputProps={{
												disabled: !organisationDetails?.isEmailPlanningPeriod,
												endAdornment: (
													<InputAdornment position='end'>
														<>
															<span className='days-short-text'>{t('max30Days')}</span>
														</>
													</InputAdornment>
												),
											}}
											onChange={(e) => {
												let value = parseInt(e.target.value) || Enums.ZERO;
												value >= Enums.ZERO &&
													value <= Enums.MAX_PERIOD_FOR_EMAIL_TRIGGER &&
													handleOrganisationFieldsChange(e);
											}}
											onBlur={(e) => {
												handleOrganisationFieldsBlur(e);
											}}
											error={
												(emailPlanningPeriodError?.type === 'emailPlanningPeriod' &&
													zeroNotAllowed === true &&
													emailPlanningPeriodError?.error) ||
												''
											}
											helperText={
												(emailPlanningPeriodError?.type === 'emailPlanningPeriod' &&
													zeroNotAllowed === true &&
													emailPlanningPeriodError?.helperText && (
														<>
															<ErrorIcon />
															{emailPlanningPeriodError?.helperText}
														</>
													)) ||
												''
											}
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
												id='isEmailExecutionPeriod'
												name='isEmailExecutionPeriod'
												checked={Boolean(organisationDetails?.isEmailExecutionPeriod)}
												onChange={handleOrganisationToggleChange}
												inputProps={{ 'aria-label': 'controlled' }}
											/>
										}
										label={''}
									/>
								</Box>

								<Box className='setting-user-action'>
									<Box className='setting-des perform-txt-field'>
										<TextField
											id='emailExecutionPeriod'
											fullWidth
											className='helperText-bottom'
											label={
												<>
													<MeetingDays /> {t('setDaysLabel')}
												</>
											}
											placeholder={t('ExecutionPeriodLabel')}
											value={organisationDetails?.emailExecutionPeriod || Enums.ZERO}
											name='emailExecutionPeriod'
											InputLabelProps={{
												shrink: true,
											}}
											type='number'
											InputProps={{
												disabled: !organisationDetails?.isEmailExecutionPeriod,
												endAdornment: (
													<InputAdornment position='end'>
														<>
															<span className='days-short-text'>{t('max30Days')}</span>
														</>
													</InputAdornment>
												),
											}}
											onChange={(e) => {
												let value = parseInt(e.target.value) || Enums.ZERO;
												value >= Enums.ZERO &&
													value <= Enums.MAX_PERIOD_FOR_EMAIL_TRIGGER &&
													handleOrganisationFieldsChange(e);
											}}
											onBlur={(e) => {
												handleOrganisationFieldsBlur(e);
											}}
											error={
												(emailExecutionPeriodError?.type === 'emailExecutionPeriod' &&
													zeroNotAllowed === true &&
													emailExecutionPeriodError?.error) ||
												''
											}
											helperText={
												(emailExecutionPeriodError?.type === 'emailExecutionPeriod' &&
													zeroNotAllowed === true &&
													emailExecutionPeriodError?.helperText && (
														<>
															<ErrorIcon />
															{emailExecutionPeriodError?.helperText}
														</>
													)) ||
												''
											}
										/>
									</Box>
								</Box>
								<Box className='committed-okr-des-box'>
									<Typography variant='h6'>{t('performCommittedOkr')}</Typography>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='so-setting-card-actions'>
				<Box className='so-setting-card-actions-left'></Box>
				<Box className='so-setting-card-actions-right'>
					<OKRButton className='btn-link' handleClick={handleAlignSettingReset} text={t('cancelBtn')} />
					<OKRButton className='btn-primary' handleClick={handleAlignSettingsSave} text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
