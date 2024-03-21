import React, { useEffect, useState } from 'react';
import { Box, Chip, InputAdornment, List, ListItem, TablePagination, TextField, Tooltip } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SettingsTabPanel } from '..';
import { AlignGoalsSettingsTab } from './AlignGoalsSettingsTab';
import '../../../../styles/pages/admin/settings/align-goals/createGoalForm.scss';
import '../../../../styles/pages/admin/settings/align-goals/createCycleForm.scss';
import { CreateGoalForm } from './GoalForm/CreateGoalForm';
import { GoalsFormsList } from './GoalForm/GoalFormListing/GoalsFormsList';
import { CreateCycleForm } from './GoalCycle/CreateCycleForm';
import { Enums } from '../../../../config/enums';
import { formatFeedbackDate } from '../../../../config/utils';
import { useSnackbar } from 'notistack';
import { addGoalCycle, setPaginationData, setHighlightGoalCycleId, exportGoalFormListReport } from '../../../../action/adminSettings';
import { useDispatch, useSelector } from 'react-redux';
import { GoalCyclesList } from './GoalCycle/GoalCycleListing/GoalCyclesList';
import LinearLoader from '../../../Common/Loader';
import { DownloadIcon, SearchIcon } from '../../../../config/svg/CommonSvg';
import { CrossIcon } from '../../../../config/svg/CommonSvgIcon';
import AlertDialog from '../../../Common/Dialog';
import { OKRButton } from '../../../Common/OKRButton';

export const AlignGoalsSetting: React.FC<any> = (props: any) => {
	const {
		type,
		handleTabChange,
		a11yProps,
		setTabSelected,
		tabSelected,
		goalFormOpen,
		setGoalFormOpen,
		handleGoalFormOpen,
		goalCycleOpen,
		setGoalCycleOpen,
		handleGoalCycleOpen,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();

	const goalCycleObj = {
		performanceGoalCycleId: Enums.ZERO,
		name: '',
		startDate: null,
		endDate: null,
		settingDurationStartDate: null,
		settingDurationEndDate: null,
		isAssignToAllEmployee: true,
		status: 1,
		assignedEmployeeIds: [],
	};
	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const [loader, setLoader] = useState<any>(false);

	const [selectedTimeframeDateRange, setSelectedTimeframeDateRange] = useState<any>(null);
	const [selectedDurationDateRange, setSelectedDurationDateRange] = useState<any>(null);
	const [goalCycleData, setGoalCycleData] = useState(goalCycleObj);
	const [goalCycleNameError, setGoalCycleNameError] = useState<any>(staticErrorObj);
	const [goalCycleTimeframeError, setGoalCycleTimeframeError] = useState<any>(staticErrorObj);
	const [goalCycleDurationError, setGoalCycleDurationError] = useState<any>(staticErrorObj);
	const [goalCycleFormType, setGoalCycleFormType] = useState<string>('Add');
	const [isGoalCycleFormEdited, setIsGoalCycleFormEdited] = useState<boolean>(false);
	const [goalCycleModalProps, setGoalCycleModalProps] = useState<any>({
		open: false,
		message: '',
		details: '',
		type: '',
	});

	const [pageIndex, setPageIndex] = useState<any>(1);
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);

	const [goalCycleSearchValue, setGoalCycleSearchValue] = useState<string>('');
	const [goalCycleSearchTextArray, setGoalCycleSearchTextArray] = useState<string>('');
	const { paginationData, highlightGoalCycleId } = useSelector((state: any) => state?.adminSettingReducer);

	// ==============================================================================
	//                Goal Cycle List Start
	// ===============================================================================

	const handleGoalCycleChange = (e: any) => {
		setGoalCycleSearchValue(e.target.value);
	};

	const goalCycleSearchClicked = (e: any) => {
		if (e.key === 'Enter') {
			if (e.target.value && e.target.value.trim() !== '') {
				handleGoalCycleSearch(e.target.value);
			}
			setGoalCycleSearchValue('');
		}
	};

	const handleGoalCycleSearch = (value: any) => {
		setPageIndex(1);
		setGoalCycleSearchTextArray(value);
		setLoader(true);
	};

	const clearGoalCycleSearch = () => {
		setPageIndex(1);
		setGoalCycleSearchTextArray('');
	};

	const handleGoalCycleChangePage = (event: any, newPage: number) => {
		newPage = newPage + 1;
		setPageIndex(newPage);
	};

	const handleGoalCycleChangeRowsPerPage = async (event: any) => {
		const pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
	};

	const resetSearchAndPagination = () => {
		setPageSize(Enums.TEN);
		setPageIndex(1);
		setGoalCycleSearchTextArray('');
	};

	// ==============================================================================
	//                Goal Cycle List End
	// ===============================================================================
	// ==============================================================================
	//                Goal Cycle Create/Edit Start
	// ===============================================================================

	const handleGoalCycleBackButtonOnClick = () => {
		if (isGoalCycleFormEdited) {
			setGoalCycleModalProps({ open: true, message: t('taskUnsavedChanges'), details: '', type: '' });
		} else {
			goalCycleBackButtonClick();
		}
	};

	const goalCycleBackButtonClick = () => {
		resetSearchAndPagination();
		setGoalCycleOpen(false);
		setGoalCycleData(goalCycleObj);
		setGoalCycleFormType('Add');
		setTabSelected(0);
		setGoalCycleNameError(staticErrorObj);
		setGoalCycleTimeframeError(staticErrorObj);
		setGoalCycleDurationError(staticErrorObj);
	};

	const handleCloseGoalCycleModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			goalCycleBackButtonClick();
		} else {
			if (goalCycleModalProps.type === 'goalCycleCreate') {
				setIsGoalCycleFormEdited(true);
			}
		}
		setGoalCycleModalProps({ open: false, message: '', details: '', type: '' });
	};

	const handleGoalCycleValueChange = (event: any) => {
		const { value, name, checked } = event?.target;
		if (name === 'name' && value) {
			setGoalCycleNameError({
				error: '',
				helperText: '',
				type: '',
			});

			setIsGoalCycleFormEdited(true);
			setGoalCycleData({ ...goalCycleData, [name]: value });
		} else {
			setGoalCycleData({ ...goalCycleData, [name]: '' });
		}
	};

	const saveGoalCycleAsDraft = (e: any) => {
		submitGoalCycleCreateRequest(1);
	};

	const saveGoalCycleAsSubmit = (e: any) => {
		submitGoalCycleCreateRequest(2);
	};

	const validateForm = (statusType: number) => {
		let returnFlag: boolean = true;
		if (!goalCycleData?.name) {
			setGoalCycleNameError({
				error: t('goalCycleNameErrorMsg'),
				helperText: t('goalCycleNameErrorMsg'),
				type: 'name',
			});
			returnFlag = false;
		}
		if (statusType === 2) {
			if (!selectedTimeframeDateRange) {
				setGoalCycleTimeframeError({
					error: t('goalCycleTimeframeErrorMsg'),
					helperText: t('goalCycleTimeframeErrorMsg'),
					type: 'timeframeDate',
				});
				returnFlag = false;
			}
			if (!selectedDurationDateRange) {
				setGoalCycleDurationError({
					error: t('goalCycleDurationErrorMsg'),
					helperText: t('goalCycleDurationErrorMsg'),
					type: 'settingDurationDate',
				});
				returnFlag = false;
			}
		}
		return returnFlag;
	};

	const submitGoalCycleCreateRequest = async (statusType: number) => {
		if (validateForm(statusType)) {
			setIsGoalCycleFormEdited(false);
			setGoalCycleNameError(staticErrorObj);
			setGoalCycleTimeframeError(staticErrorObj);
			setGoalCycleDurationError(staticErrorObj);

			const startDate = selectedTimeframeDateRange?.start?._d || '';
			const endDate = selectedTimeframeDateRange?.end?._d || '';
			const settingDurationStartDate = selectedDurationDateRange?.start?._d || '';
			const settingDurationEndDate = selectedDurationDateRange?.end?._d || '';

			const requestPayload: any = {
				performanceGoalCycleId: goalCycleData?.performanceGoalCycleId ? goalCycleData.performanceGoalCycleId : 0,
				name: goalCycleData?.name ? goalCycleData.name.trim() : '',
				startDate: startDate ? formatFeedbackDate(startDate) : null,
				endDate: endDate ? formatFeedbackDate(endDate) : null,
				settingDurationStartDate: settingDurationStartDate ? formatFeedbackDate(settingDurationStartDate) : null,
				settingDurationEndDate: settingDurationEndDate ? formatFeedbackDate(settingDurationEndDate) : null,
				isAssignToAllEmployee: true,
				status: statusType,
				assignedEmployeeIds: [],
			};
			handleGoalCycleForm(requestPayload, type);
		}
	};

	const handleGoalCycleForm = async (requestPayload: any, type: string) => {
		setLoader(true);
		const updatedRequestPayload = { ...requestPayload };
		let response: any = null;
		if (type === 'Edit') {
			//response = await dispatch(UpdateGoalCycle(updatedRequestPayload));
		} else {
			response = await dispatch(addGoalCycle(updatedRequestPayload));
		}
		setLoader(false);
		if (response) {
			if (response?.data && response?.data?.status === 200) {
				const { messageList, isSuccess, entity } = response.data;
				if (isSuccess) {
					dispatch(setHighlightGoalCycleId(entity));
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(
						messages && messages.length > 0
							? messages
							: `Goal cycle ${
									type === 'Edit' && updatedRequestPayload.status === 2
										? 'created'
										: type === 'Edit'
										? 'updated'
										: 'created'
							  } successfully`,
						{
							variant: 'success',
							autoHideDuration: 3000,
						}
					);
					//setLoader(true);
					setPageIndex(1);
					goalCycleBackButtonClick();
				} else {
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Error occurred while adding performance review', {
						variant: 'error',
						autoHideDuration: 3000,
					});
				}
			} else {
				const { messageList } = response.data;
				const keys = Object.keys(messageList);
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || 'Error occurred while adding performance review', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
		}
	};

	// ==============================================================================
	//                Goal Cycle Create/Update End
	// ===============================================================================

	const handleGoalFormAction = (record: any, isEdit = false, type: string) => {
		setGoalFormOpen({ open: true, data: record, type });
	};
	const handleExportGoalFormReport = async () => {
		try {
			const response: any = await dispatch(exportGoalFormListReport(''));
			if (response) {
				const defaultName = 'goalFormList.xlsx';
				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				const matches = filenameRegex.exec(response.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : defaultName);
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			}
			// setListLoading(false);
		} catch (error) {
			console.error(error);
		}
	};
	return (
		<>
			{loader && (
				<Box className='loader-wrap-type1'>
					<LinearLoader />
				</Box>
			)}

			{goalFormOpen && goalFormOpen.open ? (
				<CreateGoalForm {...props} goalFormOpen={goalFormOpen} />
			) : goalCycleOpen ? (
				<CreateCycleForm
					{...props}
					minDateValue={minDateValue}
					maxDateValue={maxDateValue}
					handleGoalCycleBackButtonOnClick={handleGoalCycleBackButtonOnClick}
					selectedTimeframeDateRange={selectedTimeframeDateRange}
					setSelectedTimeframeDateRange={setSelectedTimeframeDateRange}
					selectedDurationDateRange={selectedDurationDateRange}
					setSelectedDurationDateRange={setSelectedDurationDateRange}
					goalCycleData={goalCycleData}
					setGoalCycleData={setGoalCycleData}
					handleGoalCycleValueChange={handleGoalCycleValueChange}
					goalCycleNameError={goalCycleNameError}
					setGoalCycleNameError={setGoalCycleNameError}
					goalCycleTimeframeError={goalCycleTimeframeError}
					setGoalCycleTimeframeError={setGoalCycleTimeframeError}
					goalCycleDurationError={goalCycleDurationError}
					setGoalCycleDurationError={setGoalCycleDurationError}
					saveGoalCycleAsDraft={saveGoalCycleAsDraft}
					saveGoalCycleAsSubmit={saveGoalCycleAsSubmit}
					setIsGoalCycleFormEdited={setIsGoalCycleFormEdited}
				/>
			) : (
				<Box className='align-settings'>
					<Box className='admin-tabpanel-inner'>
						<Box className='admin-tabpanel-head'>
							<Box className='admin-tabpanel-head-left'>
								<AlignGoalsSettingsTab
									a11yProps={a11yProps}
									tabSelected={tabSelected}
									handleTabChange={(event: any, newValue: Number) => {
										resetSearchAndPagination();
										handleTabChange(event, newValue);
									}}
								/>
							</Box>
							<Box className='admin-tabpanel-head-right'>
								<>
									{paginationData && paginationData.totalRecords && (
										<Box>
											<TablePagination
												component='div'
												className='user-list-pagination'
												count={paginationData.totalRecords}
												page={pageIndex > 1 ? pageIndex - 1 : 0}
												onPageChange={handleGoalCycleChangePage}
												rowsPerPage={pageSize}
												onRowsPerPageChange={handleGoalCycleChangeRowsPerPage}
												SelectProps={{
													MenuProps: {
														PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
													},
												}}
											/>
										</Box>
									)}
									<Box className='user-search'>
										<TextField
											className='search-text-field'
											id='user-src-field'
											placeholder={t('cycleSearchPlaceHolder')}
											fullWidth
											value={goalCycleSearchValue}
											onChange={(e) => handleGoalCycleChange(e)}
											onKeyDown={(e) => goalCycleSearchClicked(e)}
											InputProps={{
												startAdornment: (
													<InputAdornment position='start'>
														<SearchIcon />
													</InputAdornment>
												),
											}}
										/>
										{goalCycleSearchTextArray && (
											<Box className='user-search-chip'>
												<List>
													<ListItem>
														{goalCycleSearchTextArray.length > 20 ? (
															<Tooltip title={goalCycleSearchTextArray} arrow>
																<Chip
																	label={goalCycleSearchTextArray.substring(0, 20) + '...'}
																	onDelete={clearGoalCycleSearch}
																	deleteIcon={
																		<span>
																			<CrossIcon />
																		</span>
																	}
																/>
															</Tooltip>
														) : (
															<Chip
																label={goalCycleSearchTextArray}
																onDelete={clearGoalCycleSearch}
																deleteIcon={
																	<span>
																		<CrossIcon />
																	</span>
																}
															/>
														)}
													</ListItem>
												</List>
											</Box>
										)}
									</Box>
									{tabSelected === 1 && paginationData.totalRecords > 0 && (
										<Box className='default-okr-list-head-right'>
											<OKRButton
												className='btn-circle-white download-btn'
												icon={<DownloadIcon />}
												title={t('Download Goal forms details')}
												handleClick={handleExportGoalFormReport}
											></OKRButton>
										</Box>
									)}
								</>
							</Box>
						</Box>
						<SettingsTabPanel value={tabSelected} index={0}>
							<GoalCyclesList
								{...props}
								goalCycleSearchTextArray={goalCycleSearchTextArray}
								pageIndex={pageIndex}
								pageSize={pageSize}
								setLoader={setLoader}
								setPaginationData={setPaginationData}
								highlightGoalCycleId={highlightGoalCycleId}
								setHighlightGoalCycleId={setHighlightGoalCycleId}
								setPageIndex={setPageIndex}
							/>
						</SettingsTabPanel>
						<SettingsTabPanel value={tabSelected} index={1}>
							<GoalsFormsList
								goalCycleSearchTextArray={goalCycleSearchTextArray}
								clearGoalCycleSearch={clearGoalCycleSearch}
								pageIndex={pageIndex}
								pageSize={pageSize}
								handleGoalFormAction={handleGoalFormAction}
							/>
						</SettingsTabPanel>
					</Box>
				</Box>
			)}

			{goalCycleModalProps && goalCycleModalProps.open && (
				<AlertDialog
					module='goalCycleCreate'
					isCancel={false}
					message={goalCycleModalProps?.message || ''}
					handleCloseModal={handleCloseGoalCycleModal}
					modalOpen={goalCycleModalProps.open}
				/>
			)}
		</>
	);
};
