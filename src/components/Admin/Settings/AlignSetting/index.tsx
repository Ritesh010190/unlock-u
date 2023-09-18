import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, Grow, List, ListItem, Paper, Popper, Tab, Tabs } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';
import { AlignSettingIcon } from '../../../../config/svg/CommonSvg';
import LinearLoader from '../../../Common/Loader';
import { CreateOKRIcon } from '../../../../config/svg/MyGoalSvg';
import { SettingsTabPanel } from '..';
import { Align } from './Align';
import { DefaultOkr } from './DefaultOkr';
import { CreateDefaultOkr } from './DefaultOkr/CreateDefaultOkr';
import { CycleDropdown } from '../../../Common/CycleDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { setDefaultOkrName } from '../../../../action/common';
import { getLocalStorageItem } from '../../../../services/StorageService';
import { getCycleDefaultSelection } from '../../../../config/utils';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import { Enums } from '../../../../config/enums';
import {
	getDefaultOkrCycleDetails,
	getDefaultOkrDesignation,
	getDefaultOkrPerformanceRole,
} from '../../../../action/adminDefaultOkr';
import { CopyOkrMainDrawer } from './AdminCopyOkr/CopyOkrMainDrawer';
import { CycleDropdownData } from '../../../Common/CycleDropdownData';
import { getOkrMasterData } from '../../../../action/myGoal';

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
	const {
		cycleDetailsForDefaultOkr,
		designationDetailsForDefaultOkr,
		performanceRoleDetailsForDefaultOkr,
		openCopyOkr,
	} = useSelector((state: any) => state.adminDefaultOkrReducer);
	const { okrMasterData } = useSelector((state: any) => state.okrReducer);
	const moment = extendMoment(Moment);
	// const allCycleDetails = getLocalStorageItem('cycleDetail') && JSON.parse(getLocalStorageItem('cycleDetail') || '');
	const cycleId = getLocalStorageItem('cycleId') ? parseInt(getLocalStorageItem('cycleId') || '0') : 0;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const currentCycleYear = getLocalStorageItem('year') || null;
	// const defaultGoalKeyAssignMappingsObject = {
	// 	defaultGoalKeyAssignMappingId: Enums.ZERO,
	// 	assignId: Enums.ZERO,
	// 	defaultGoalKeyId: Enums.ZERO,
	// 	defaultGoalObjectiveAssignMappingId: Enums.ZERO,
	// 	weight: Enums.ZERO,
	// 	startValue: Enums.ZERO,
	// 	targetValue: Enums.ZERO,
	// };
	const defaultGoalKeyObject = {
		defaultGoalKeyId: Enums.ZERO,
		name: '',
		startDate: null,
		endDate: null,
		metricType: Enums.ZERO,
		currencyId: Enums.ZERO,
		isAddContributorAllow: true,
		weight: Enums.ONE,
		startValue: Enums.ZERO,
		targetValue: Enums.ZERO,
		isWeightSame: true,
		isTargetSame: true,
		status: Enums.ZERO, // Draft = 1, Publish = 2, Unpublish = 3, UpdateNotPublish = 4
		defaultGoalKeyAssignMappings: [], // [defaultGoalKeyAssignMappingsObject],
		isKrEdited: false,
	};
	const defaultOkrDetailsObj = {
		defaultGoalObjectiveId: Enums.ZERO,
		teamCycleDetailId: Enums.ZERO,
		name: '',
		startDate: null,
		endDate: null,
		assignType: Enums.ZERO, // All = Enums.ZERO,  Designation = 1, JobLevel = 2, Users = 3, AllEmployees = 4
		natureTypeId: Enums.ZERO, // Aspiration = 1, Committed = 2
		status: Enums.ZERO, // Draft = 1, Publish = 2, Unpublish = 3, UpdateNotPublish = 4
		assignIds: [], // { defaultGoalObjectiveAssignMappingId: Enums.ZERO, assignId: Enums.ZERO },
		selectedListDetails: [], // For UI Use
		defaultGoalKeys: [defaultGoalKeyObject],
	};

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
	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
	// const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	// ==========================================================================================
	const [defaultOkrFormDetails, setDefaultOkrFormDetails] = useState(defaultOkrDetailsObj);
	const [defaultOkrDesignationDetails, setDefaultOkrDesignationDetails] = useState([]);
	const [defaultOkPerformanceRoleDetails, setDefaultOkrPerformanceDetails] = useState([]);

	// const [openDefaultObjDrawer, setOpenDefaultObjDrawer] = useState<boolean>(false);
	// const [selectedAssignTab, setSelectedAssignTab] = useState<any>(0);

	useEffect(() => {
		if (
			cycleDetailsForDefaultOkr &&
			cycleDetailsForDefaultOkr.cycleDetails &&
			cycleDetailsForDefaultOkr.cycleDetails.length
		) {
			let currentQuarterDetails: any = getCycleDefaultSelection(cycleDetailsForDefaultOkr.cycleDetails, cycleId);
			if (currentQuarterDetails) {
				setSelectedCycleDetails({ ...currentQuarterDetails });
				setIsCurrentCycle({ ...currentQuarterDetails });
				// setCurrentSelectedCycleYear(currentQuarterDetails?.year || currentCycleYear);
				setCurrentCycleId(currentQuarterDetails?.organisationCycleId || currentCycleId);
				const { startDate, endDate } = currentQuarterDetails;
				setSelectedDateRange(moment().range(new Date(startDate), new Date(endDate)));
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [cycleDetailsForDefaultOkr]);

	useEffect(() => {
		setShowLoader(true);
		props.getParentOrganization();
		if (!cycleMasterData.length) {
			getCyclesData();
		}
		dispatch(getDefaultOkrCycleDetails());
		dispatch(getDefaultOkrDesignation());
		dispatch(getDefaultOkrPerformanceRole());
		if (!Boolean(okrMasterData)) {
			dispatch(getOkrMasterData());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (designationDetailsForDefaultOkr && performanceRoleDetailsForDefaultOkr) {
			setDefaultOkrDesignationDetails(designationDetailsForDefaultOkr);
			setDefaultOkrPerformanceDetails(performanceRoleDetailsForDefaultOkr);
			setShowLoader(false);
		}
	}, [designationDetailsForDefaultOkr, performanceRoleDetailsForDefaultOkr]);

	useEffect(() => {
		if (parentOrganisation && parentOrganisation.teamId) {
			setOrganisationDetails(parentOrganisation);
			setOrgOriginalData(parentOrganisation);
			setDate(parentOrganisation.cycleStartDate);
			if (parentOrganisation?.defaultOkrTagName || '') {
				dispatch(setDefaultOkrName(parentOrganisation?.defaultOkrTagName || ''));
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [parentOrganisation]);

	useEffect(() => {
		if (cycleMasterData.length && parentOrganisation.teamId) {
			// setShowLoader(false);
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

	const handleTabClick = (event: any, newValue: Number) => {
		event.preventDefault();
		event.stopPropagation();
		handleTabChange(event, newValue);
	};
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<any>({ show: false, type: null });
	const handleClick = (event: any, tabId: any) => {
		event.stopPropagation();
		setOpen({ show: true, type: tabId });
		setAnchorEl(event.currentTarget);
	};

	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpen({ show: false, type: null });
	};
	const handleCycleChange = (id: any, quarterData: any, year: any) => {
		// console.log(id, quarterData, year);
		setOpen(false);
		setSelectedCycle({
			organisationCycleId: quarterData?.organisationCycleId || currentCycleId,
			currentCycleYear: year || currentSelectedCycleYear,
			cycleDuration: quarterData?.cycleDuration || cycleDuration,
		});
		setSelectedCycleDetails({
			...quarterData,
			year: year || currentSelectedCycleYear,
		});
		handleTabChange({}, 1);
	};

	return (
		<>
			{showLoader && (
				<Box className='loader-wrap'>
					<LinearLoader />
				</Box>
			)}
			{defaultOkrOpen ? (
				<CreateDefaultOkr
					{...props}
					defaultOkrDetailsObj={defaultOkrDetailsObj}
					setDefaultOkrOpen={setDefaultOkrOpen}
					setTabSelected={setTabSelected}
					allCycleDetails={cycleDetailsForDefaultOkr}
					cycleId={cycleId}
					defaultGoalKeyObject={defaultGoalKeyObject}
					defaultOkrFormDetails={defaultOkrFormDetails}
					setDefaultOkrFormDetails={setDefaultOkrFormDetails}
					defaultOkrDesignationDetails={defaultOkrDesignationDetails}
					defaultOkPerformanceRoleDetails={defaultOkPerformanceRoleDetails}
					selectedCycleDetailsInTab={selectedCycleDetails}
					mode={'Add'}
					showLoader={showLoader}
					setShowLoader={setShowLoader}
				/>
			) : (
				<>
					<Box className='align-settings'>
						<Box className='admin-tabpanel-inner'>
							<Box className='admin-tabpanel-head'>
								<Box className='admin-tabpanel-head-left'>
									<Tabs className='okr-tab-button' value={tabSelected} aria-label='Align Tabs'>
										<Tab
											icon={<AlignSettingIcon />}
											label={`${t('alignSettingsLabel')}`}
											onClick={(e) => handleTabClick(e, 0)}
											value={0}
											{...a11yProps(0)}
										/>
										<Tab
											icon={<CreateOKRIcon />}
											label={
												<Box className='cycle-dropdown'>
													{parentOrganisation?.defaultOkrTagName || ''}
													{`${t('cycle')} : ${
														selectedCycleDetails
															? `${selectedCycleDetails?.symbol}, ${
																	selectedCycleDetails?.year || currentSelectedCycleYear
															  }`
															: ''
													}`}
												</Box>
											}
											onClick={(e) => handleClick(e, 1)}
											value={1}
											{...a11yProps(1)}
										/>
									</Tabs>
									<CycleDropdown
										allCycleDetails={cycleDetailsForDefaultOkr}
										currentCycleId={currentCycleId}
										currentSelectedCycleYear={currentSelectedCycleYear}
										cycleDuration={cycleDuration}
										handleCycleChange={handleCycleChange}
										selectedCycleDetails={selectedCycleDetails}
										currentCycleYear={currentCycleYear}
										isCurrentCycle={isCurrentCycle}
										isCycleDisable={false}
										editModee={false}
										setEditModee={() => {}}
										resToUseInCalendar={() => {}}
									/>
								</Box>

								{open.show && open.type === 1 ? (
									<Popper
										className={'popper-menu tabs-dropdown-menu'}
										open={open.show ? true : false}
										anchorEl={anchorEl}
										placement={'bottom-end'}
										modifiers={{
											preventOverflow: {
												enabled: false,
												boundariesElement: window,
											},

											flip: {
												enabled: false, // true by default
											},
										}}
										transition
									>
										{({ TransitionProps }) => (
											<Grow {...TransitionProps}>
												<Paper>
													<ClickAwayListener
														onClickAway={(e) => {
															handleClose(e);
														}}
													>
														<Box className='tenure-list' id='cycle-dropdown-wrapper'>
															<Box className='cycle-dropdown'>
																<CycleDropdownData
																	allCycleDetails={cycleDetailsForDefaultOkr}
																	currentCycleId={currentCycleId}
																	handleChange={() => {}}
																	redirectTo={(id: any, quarterData: any, year: any) => {
																		handleCycleChange(id, quarterData, year);
																	}}
																	selectedCycle={selectedCycle}
																/>
															</Box>
														</Box>
													</ClickAwayListener>
												</Paper>
											</Grow>
										)}
									</Popper>
								) : null}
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

			{openCopyOkr && <CopyOkrMainDrawer open={openCopyOkr} />}
		</>
	);
};
