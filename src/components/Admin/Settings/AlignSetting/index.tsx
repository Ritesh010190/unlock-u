import React, { Fragment, useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';
import moment from 'moment';
import { AlignSettingIcon } from '../../../../config/svg/CommonSvg';
import LinearLoader from '../../../Common/Loader';
import { CreateOKRIcon } from '../../../../config/svg/MyGoalSvg';
import { SettingsTabPanel } from '..';
import { Align } from './Align';
import { DefaultOkr } from './DefaultOkr';
import { CreateDefaultOkr } from './DefaultOkr/CreateDefaultOkr';
import { CycleDropdown } from '../../../Common/CycleDropdown';
import { useDispatch } from 'react-redux';
import { setDefaultOkrName } from '../../../../action/common';

export const AlignSetting: React.FC<any> = (props: any) => {
	const {
		getCyclesData,
		cycleMasterData,
		parentOrganisation,
		handleTabChange,
		a11yProps,
		tabSelected,
		defaultOkrOpen,
		setDefaultOkrOpen,
		setTabSelected,
	} = props;
	const dispatch = useDispatch();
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
	const [defaultOkrTagNameError, setDefaultOkrTagNameError] = useState<any>({
		error: false,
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
			if (parentOrganisation?.defaultOkrTagName || '') {
				dispatch(setDefaultOkrName(parentOrganisation?.defaultOkrTagName || ''));
			}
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
		if (organisationDetails?.emailExecutionPeriod === 0 && organisationDetails?.isEmailExecutionPeriod) {
			setZeroNotAllowed(true);
			setEmailExecutionPeriodError({
				error: t('zeroNotAllowedText'),
				helperText: t('zeroNotAllowedText'),
				type: 'emailExecutionPeriod',
			});

			return false;
		}
		if (
			!organisationDetails?.defaultOkrTagName ||
			(organisationDetails?.defaultOkrTagName && organisationDetails?.defaultOkrTagName?.trim() === '')
		) {
			setDefaultOkrTagNameError({
				error: true,
				helperText: 'Please enter default okr name',
				type: 'defaultOkrTagName',
			});
			return false;
		}
		setShowLoader(true);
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
			defaultOkrTagName: organisationDetails?.defaultOkrTagName
				? organisationDetails?.defaultOkrTagName?.trim()
				: 'Default',
		};

		const response = await props.updateAlignSettings(orgData);
		if (response && response.data.status === 200) {
			setShowLoader(false);
			showApiMsgs(t('alignSettingsUpdatedSuccess'), 'success');
			setDefaultOkrTagNameError({
				error: '',
				helperText: '',
				type: '',
			});
			props.getParentOrganization();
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
	const handleDefaultOkrTagNameChange = (e: any) => {
		const { name, value } = e.target;
		let organisation = { ...organisationDetails };
		organisation[name] = value;
		setOrganisationDetails(organisation);
		setFormEdited(true);
		setDefaultOkrTagNameError({
			error: '',
			helperText: '',
			type: '',
		});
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

	const resetTabDetailsAndChange = (event: any, newValue: Number) => {
		handleTabChange(event, newValue);
	};

	return (
		<>
			{defaultOkrOpen ? (
				<CreateDefaultOkr {...props} setDefaultOkrOpen={setDefaultOkrOpen} setTabSelected={setTabSelected} />
			) : (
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
									<Tabs
										className='okr-tab-button'
										value={tabSelected}
										onChange={resetTabDetailsAndChange}
										aria-label='Align Tabs'
									>
										<Tab icon={<AlignSettingIcon />} label={`${t('alignSettingsLabel')}`} value={0} {...a11yProps(0)} />
										<Tab
											icon={<CreateOKRIcon />}
											label={
												<Box>
													{parentOrganisation?.defaultOkrTagName || ''}
													<CycleDropdown />
												</Box>
											}
											value={1}
											{...a11yProps(1)}
										/>
									</Tabs>
								</Box>
								<Box className='admin-tabpanel-head-right'></Box>
							</Box>
							<SettingsTabPanel value={tabSelected} index={0}>
								<Align
									{...props}
									setShowLoader={setShowLoader}
									onCycleSelect={onCycleSelect}
									selectedCycle={selectedCycle}
									setSelectedCycle={setSelectedCycle}
									cycleList={cycleList}
									setCycleList={setCycleList}
									setDate={setDate}
									selectedDate={selectedDate}
									formEdited={formEdited}
									setFormEdited={setFormEdited}
									setOrgOriginalData={setOrgOriginalData}
									zeroNotAllowed={zeroNotAllowed}
									emailPlanningPeriodError={emailPlanningPeriodError}
									emailExecutionPeriodError={emailExecutionPeriodError}
									handleAlignSettingsSave={handleAlignSettingsSave}
									handleAlignSettingReset={handleAlignSettingReset}
									handleOrganisationIndustryChange={handleOrganisationIndustryChange}
									handleOrganisationFieldsChange={handleOrganisationFieldsChange}
									handleOrganisationFieldsBlur={handleOrganisationFieldsBlur}
									handleOrganisationToggleChange={handleOrganisationToggleChange}
									defaultOkrTagNameError={defaultOkrTagNameError}
									setDefaultOkrTagNameError={setDefaultOkrTagNameError}
									handleDefaultOkrTagNameChange={handleDefaultOkrTagNameChange}
									organisationDetails={organisationDetails}
								/>
							</SettingsTabPanel>
							<SettingsTabPanel value={tabSelected} index={1}>
								<DefaultOkr {...props} />
							</SettingsTabPanel>
						</Box>
					</Box>
				</>
			)}
		</>
	);
};
