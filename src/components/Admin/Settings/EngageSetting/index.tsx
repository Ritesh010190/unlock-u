import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, FormLabel, InputAdornment, Switch, TextField, Typography } from '@material-ui/core';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { ErrorIcon, TimerIcon } from '../../../../config/svg/formElementIcons';
import { OKRButton } from '../../../Common/OKRButton';
import { CheckInsIcon } from '../../../../config/svg/MyGoalSvg';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { Enums } from '../../../../config/enums';

export const EngageSetting: React.FC<any> = (props: any) => {
	const { openEditOrgDrawer, handleClose, getCyclesData, cycleMasterData, parentOrganisation, getCheckinMasterData } =
		props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();

	const [showLoader, setShowLoader] = useState(false);
	const [checkinVisiblityList, setCheckinVisiblityList] = useState([]);
	const [selectedCheckinVisiblityOption, setSelectedCheckinVisiblityOption] = useState<any>({});
	const [checkinsVisible, setCheckinsVisible] = useState(false);
	const [selectedCycle, setSelectedCycle] = useState({});
	const [cycleList, setCycleList] = useState([]);
	const [organisationDetails, setOrganisationDetails] = useState<any>({});
	const [orgOriginalData, setOrgOriginalData] = useState<any>({});
	const [selectedDate, setDate] = useState(moment('2020-12-12'));
	const [image, setImage] = useState<any>(null);
	const [assignedUser, setAssignedUser] = useState<any>([]);
	const [assignedUsersCopy, setAssignedUsersCopy] = useState<any>([]);
	const [zeroNotAllowed, setZeroNotAllowed] = useState<boolean>(false);
	const [formEdited, setFormEdited] = useState<boolean>(false);
	const [cadenceDaysError, setCadenceDaysError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});

	useEffect(() => {
		props.getParentOrganization();
	}, []);

	useEffect(() => {
		if (!cycleMasterData.length || !props.checkinMasterData.length) {
			setShowLoader(true);
			getCyclesData();
			getCheckinMasterData();
		} else {
			setShowLoader(false);
		}
	}, []);

	useEffect(() => {
		if (parentOrganisation.teamId && props.checkinMasterData.length) {
			let data = props.checkinMasterData.map((data: any) => {
				return {
					...data,
					label: data.checkInVisibilityName,
					value: data.checkInVisibilityId,
				};
			});
			let selectedCheckinOption = data.filter(
				(item: any) => item.checkInVisibilityId === parentOrganisation.checkInVisibilty
			);
			setCheckinVisiblityList(data);
			setSelectedCheckinVisiblityOption(selectedCheckinOption[0]);
		}
	}, [props.checkinMasterData, parentOrganisation]);

	useEffect(() => {
		if (parentOrganisation && parentOrganisation.teamId) {
			setOrganisationDetails(parentOrganisation);
			setOrgOriginalData(parentOrganisation);
			setCheckinsVisible(parentOrganisation.isChangeCheckInVisibilty);
			let updateList = [];
			updateList =
				parentOrganisation.assignedUsers.length > 0
					? parentOrganisation.assignedUsers.map((item: any) => {
							return { ...item, alreadyAssigned: true };
					  })
					: [];
			if (parentOrganisation.logoImagePath) {
				setImage(parentOrganisation.logoImagePath);
			}
			setDate(parentOrganisation.cycleStartDate);
			setAssignedUser(updateList);
			setAssignedUsersCopy(JSON.parse(JSON.stringify(updateList)));
		} else {
			setShowLoader(true);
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

	const checkinVisibilityList = [
		{
			checkInVisibilityId: 1,
			checkInVisibilityName: 'Visible to All',
		},
		{
			checkInVisibilityId: 2,
			checkInVisibilityName: 'Visible to Reporting Manager',
		},
	];

	const onCheckinSettingChange = (value: any) => {
		setSelectedCheckinVisiblityOption(value);
		setOrganisationDetails({
			...organisationDetails,
			checkInVisibilty: value[0].value,
			isChangeCheckInVisibilty:
				organisationDetails.checkInVisibilty === value[0].value ? organisationDetails.isChangeCheckInVisibilty : false,
		});
		setFormEdited(true);
	};

	const handleOrganisationToggleChange = (e: any) => {
		const { name, checked } = e.target;
		let organisation = { ...organisationDetails };
		organisation[name] = checked;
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

	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};

	const handleEngageSettingsSave = async () => {
		debugger;

		if (organisationDetails?.cadenceDays === 0) {
			setZeroNotAllowed(true);
			setCadenceDaysError({
				error: t('zeroNotAllowedText'),
				helperText: t('zeroNotAllowedText'),
				type: 'cadenceDays',
			});

			return false;
		}
		setShowLoader(true);

		let orgData = {
			teamId: organisationDetails.teamId,
			cadenceDays: organisationDetails.cadenceDays,
			checkInVisibilty: organisationDetails.checkInVisibilty,
			isChangeCheckInVisibilty: organisationDetails?.isChangeCheckInVisibilty,
		};

		const response = await props.updateEngageSettings(orgData);
		if (response && response.data.status === 200) {
			setShowLoader(false);
			showApiMsgs(t('engageSettingsUpdatedSuccess'), 'success');
		} else {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages}`, 'error');
			setShowLoader(false);
		}
	};

	const handleEngageSettingReset = async () => {
		setOrganisationDetails(orgOriginalData);
	};

	return (
		<>
			<Box className='align-settings'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='admin-tabpanel-head-left'>
							<Typography variant='h2'>{t('engageSettingsLabel')}</Typography>
						</Box>
						<Box className='admin-tabpanel-head-right'></Box>
					</Box>
					<Box className='engage-setting-card full-rectangular-card'>
						<Box className='so-setting-head'>
							<Box>
								<Typography variant='h4' className='font-weight-normal'>
									{t('checkInsLabel')}
								</Typography>
							</Box>
						</Box>
						<Box className='so-setting-card-row'>
							<Box className='so-setting-card-col'>
								<Box className='perform-txt-field drawer-date-field'>
									<Box className='field-col-2'>
										<TextField
											id='cadencsNotification'
											className=''
											fullWidth
											label={
												<Fragment>
													<TimerIcon />
													{t('cadencsNotificationLabel')}
												</Fragment>
											}
											placeholder={t('cadencsNotificationPlaceholdar')}
											value={organisationDetails?.cadenceDays}
											name='cadenceDays'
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
																<span className='days-short-text'>{t('max30Days')}</span>
															</>
														}
													</InputAdornment>
												),
											}}
											onChange={(e) => {
												let value = parseInt(e.target.value) || 0;
												value >= 0 &&
													value <= Enums.MAX_CADENCE_FOR_CHECKIN_NOTIFICATON &&
													handleOrganisationFieldsChange(e);
											}}
											onBlur={(e) => {
												handleOrganisationFieldsBlur(e);
											}}
											error={
												(cadenceDaysError?.type === 'cadenceDays' &&
													zeroNotAllowed === true &&
													cadenceDaysError?.error) ||
												''
											}
											helperText={
												(cadenceDaysError?.type === 'cadenceDays' &&
													zeroNotAllowed === true &&
													cadenceDaysError?.helperText && (
														<>
															<ErrorIcon />
															{cadenceDaysError?.helperText}
														</>
													)) ||
												''
											}
										/>
										<Typography variant='h6' className='cadencs-notes-txt'>
											{t('cadencsNotificationShortText')}
										</Typography>
									</Box>
									<Box className='field-col-2'>
										<FormLabel>
											<CheckInsIcon />
											{t('checkinVisibilitySetting')}
										</FormLabel>
										<MultiSelect
											key={'checkInVisibility'}
											id='checkInVisibility'
											selectedOptions={selectedCheckinVisiblityOption}
											optionsList={checkinVisiblityList}
											onSelectOption={(value: any) => {
												onCheckinSettingChange(value);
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
											selectClassName={`dropdown-default-wrapper checkin-visibility-dropdown`}
											selectClassNamePrefix={'dropdown-default'}
											disableSearch={true}
										/>
									</Box>
								</Box>
								<Box className='engage-setting-switch'>
									<FormControlLabel
										control={
											<Switch
												id='isChangeCheckInVisibilty'
												name='isChangeCheckInVisibilty'
												checked={Boolean(organisationDetails?.isChangeCheckInVisibilty)}
												onChange={handleOrganisationToggleChange}
												inputProps={{ 'aria-label': 'controlled' }}
												disabled={organisationDetails.checkInVisibilty === 1}
											/>
										}
										label={t('checkinsVisibilitySwitch')}
										labelPlacement='start'
									/>
								</Box>
							</Box>
						</Box>
						<Box className='so-setting-card-col'></Box>
					</Box>
					<Box className='so-setting-card-actions'>
						<Box className='so-setting-card-actions-left'></Box>
						<Box className='so-setting-card-actions-right'>
							<OKRButton className='btn-link' handleClick={handleEngageSettingReset} text={t('cancelBtn')} />
							<OKRButton className='btn-primary' handleClick={handleEngageSettingsSave} text={t('saveBtn')} />
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
