import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, Link, Radio, RadioGroup, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import exportFromJSON from 'export-from-json';
import { AssignUsersTab, AssignUsersTabPanel } from './AssignUsersTab';
import { GoalCycleAssignUsersList } from '../GoalCycle/GoalCycleAssignUsersList';
import { MultiSelect } from '../../../CommonComponent/MultiSelect';
import { OKRButton } from '../../../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../../../config/svg/Action';
import { Enums } from '../../../../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { assignUserSearchByName, validateManualAssignedUser } from '../../../../../action/adminSettings';
import { NoSearchRecord } from '../../../CommonComponent/NoSearchRecord';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';
import { DownloadIcon } from '../../../../../config/svg/CommonSvg';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';

export const AssignUsers: React.FC<any> = (props: any) => {
	const { setIsGoalCycleFormEdited, selectedUsersOptions, setSelectedUsersOptions, setLoader } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const [selectedAssignUsersTab, setSelectedAssignUsersTab] = useState<any>(0);
	const [selectedUser, setSelectedUser] = useState([]);
	const [userListOptions, setUserListOptions] = useState<any>([]);
	const [emptyRecords, setEmptyRecords] = useState<any>({
		user: false,
	});
	const [focussed, setFocussed] = React.useState<boolean>(false);
	const [errorLogMessage, setErrorLogMessage] = useState([]);
	const [errorRecordCount, setErrorRecordCount] = useState<any>({});

	const setTabValue = (newValue: Number) => {
		setSelectedAssignUsersTab(newValue);
	};

	const handleAssignUsersTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setTabValue(newValue);
	};

	// ==============================================================================
	//               User name Tab Start
	// ===============================================================================
	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};
	const onSelectedUser = (user: any) => {
		setSelectedUser(user);
		setUserListOptions([]);
		setIsGoalCycleFormEdited(true);
		setFocussed(true);
		setEmptyRecords({ ...emptyRecords, user: false });
	};

	const getUserListDetails = async (requestPayload: any) => {
		setLoader(true);
		const response: any = await dispatch(assignUserSearchByName(requestPayload));
		if (response) {
			setLoader(false);
			if (response && response.data && response.data.status === 200) {
				const { entity } = response.data;
				const { records } = entity;
				let optionsList = records.map((data: any) => {
					return {
						...data,
						label: data.firstName + ' ' + data.lastName,
						value: data.employeeId,
						secondaryText: data.emailId,
					};
				});
				setEmptyRecords({ ...emptyRecords, user: false });
				setUserListOptions(optionsList);
			} else {
				setEmptyRecords({ ...emptyRecords, user: true });
				setUserListOptions([]);
			}
		} else {
			setLoader(false);
		}
	};

	const validateManualAssignedUserList = async (requestPayload: any) => {
		setLoader(true);
		const response: any = await dispatch(validateManualAssignedUser(requestPayload));
		if (response) {
			setLoader(false);
			if (Boolean(response) && response.data && response.data && response.data.status === 200) {
				if (response.data.entity && response.data.entity.errorRecordCount > 0) {
					const errorDetail = response.data.entity.errors;
					setErrorLogMessage(errorDetail);
					setErrorRecordCount(response.data.entity.errorRecordCount);
					setUserListOptions([]);
				}

				if (response.data.entity && response.data.entity.assignedUserCount > 0) {
					const { entity } = response.data;
					setSelectedUsersOptions(entity?.performanceGoalCycleEmployeeResponse);
				}

				//setValidationInProgress(false);
				setLoader(false);
				//setUploadFileData({ ...uploadFileData, filePath: file.filePath, fileName: file.fileName, fileUploaded: true });
				//showApiMsgs(t('bulkEmailsSuccess'), 'success');
				//return response.data;
			}
		} else {
			setLoader(false);
		}
	};

	const handleUserSearch = async (data: string) => {
		if (data && data.length >= 3) {
			await getUserListDetails({
				finder: data,
				pageIndex: Enums.ONE,
				pageSize: Enums.MAX_USER_SIZE,
				sortingText: 'firstname',
				order: 'asc',
			});
		}
	};

	const handleUsersSave = async () => {
		if (selectedUser && selectedUser?.length) {
			const employeeIds = selectedUser.map((emp: any) => emp.employeeId);
			await validateManualAssignedUserList({
				employeeIds: employeeIds,
				performanceGoalCycleId: Enums.ZERO,
				settingDurationStartDate: null,
				settingDurationEndDate: null,
			});
		}
		setSelectedUser([]);
	};

	const handleUsersCancel = () => {
		setSelectedUser([]);
	};

	const exportToExcel = () => {
		const updatedErrorLogMessage = errorLogMessage.map((item: any) => {
			return {
				'Record Row & Name': item.key, // Replace 'key' with 'Record Row & Name'
				'Error Description': item.value, // Replace 'value' with 'Error Description'
			};
		});
		exportFromJSON({ data: updatedErrorLogMessage, fileName: 'error_report', exportType: 'csv' });
	};

	// ==============================================================================
	//               User name Tab End
	// ===============================================================================

	return (
		<Box className='full-rectangular-card assign-users-card'>
			<Box className='assign-users-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('assigneUser')}
				</Typography>
			</Box>
			<Box className='assign-users-tab-section'>
				<AssignUsersTab
					{...props}
					selectedAssignUsersTab={selectedAssignUsersTab}
					handleAssignUsersTabChange={handleAssignUsersTabChange}
				/>
			</Box>
			<Box className=''>
				<AssignUsersTabPanel value={selectedAssignUsersTab} index={0}>
					<Box className={`select-role-fields ${selectedUser && selectedUser?.length ? 'selected' : ''}`}>
						<MultiSelect
							key={'default_okr_assign_users_search'}
							id='default_okr_assign_users_search'
							selectedOptions={selectedUser}
							optionsList={userListOptions}
							onSelectOption={(value: any) => {
								onSelectedUser(value);
							}}
							blurCalled={(value: any) => {
								setUserListOptions([]);
							}}
							blurInputOnSelect={true}
							isMulti={true}
							customFilter={() => {}}
							setOptionsList={userListOptions}
							isLoadMore={false}
							placeHolder={t('userPlaceholder')}
							noOptionsMessage={t('userNotFound')}
							showNoOptions={emptyRecords.user === true}
							fetchAsyncData={true}
							isSingleSelection={false}
							closeMenuOnSelect={true}
							labelTemplate={'avatarLabel'}
							selectClassName={`select-search-dropdown select-search-icon ${
								selectedUser.length === 0 && focussed ? 'error' : ''
							}`}
							selectClassNamePrefix={'react-select'}
							onInputFocus={() => {}}
							performSearch={handleUserSearch}
							hideLoggedIn={true}
							loggedInUserIds={[]}
							emptyRecords={emptyRecords}
							setEmptyRecords={setEmptyRecords}
						/>

						{selectedUser && selectedUser?.length ? (
							<Box className='textfield-action-btn'>
								<OKRButton
									className='cancel-btn'
									id={'cancel-btn'}
									icon={<CancelIcon />}
									handleClick={handleUsersCancel}
								/>
								<OKRButton className='save-btn' id={'save-btn'} icon={<TickIcon />} handleClick={handleUsersSave} />
							</Box>
						) : (
							<></>
						)}
					</Box>
				</AssignUsersTabPanel>
				{/* <AssignUsersTabPanel value={selectedAssignUsersTab} index={1}></AssignUsersTabPanel> */}
				<AssignUsersTabPanel value={selectedAssignUsersTab} index={2}>
					<>
						<RadioGroup
							row
							aria-label='cycleDuration'
							name='cycleDuration'
							//value={`${orgData.cycleDuration}`}
							//onChange={(e) => handleChange(e, 'cycleDuration')}
						>
							<FormControlLabel value={'1'} control={<Radio />} label={t('inBetweenLabel')} />
							<FormControlLabel value={'2'} control={<Radio />} label={t('beforeLabel')} />
							<FormControlLabel value={'3'} control={<Radio />} label={t('afterLabel')} />
						</RadioGroup>

						<ReactDateRangePicker
							type={'ContributorList'}
							selectedCycleDetails={{}}
							minimumDate={
								//feedbackFormDetails?.timeframeStartDate
								//	? new Date(feedbackFormDetails?.timeframeStartDate)
								//	: minDateValue
								//	? new Date(minDateValue)
								//	: new Date()
								minDateValue
							}
							maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
							handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
								if (range) {
									//setSelectedEndDate(range);
									//updateFeedbackFormDetails('timeframeEndDate', range);
								}
							}}
							isDateRangeTextFieldVisible={true}
							isOnlyDueDateVisible={false}
							allCycleDetails={[]}
							isCycleVisible={false}
							isEndOfMonthVisible={false}
							numberOfCalendars={Enums.ONE}
							selectionType={'single'}
							//selectedDateRange={selectedEndDate || null}
							setSelectedDateRange={(range: any) => {
								if (range) {
									//updateFeedbackFormDetails('timeframeEndDate', range);
									//setSelectedEndDate(range);
								}
							}}
							placeholderText={t('selectedDate')}
							//isDatePickerDisable={isCreateTimeframe || !extendDateToggle}
						/>
					</>
				</AssignUsersTabPanel>

				{errorLogMessage && errorLogMessage.length > 0 && (
					<Box className='upload-result'>
						<Box className='no-error-mssg'>
							<ErrorIcon />
							<Typography variant='h5'>{errorRecordCount && t(`erroredRecords (${errorRecordCount})`)}</Typography>
							<p>{t('erroredRecordsNote')}</p>
						</Box>
						<Box className='download-error-link' onClick={exportToExcel}>
							<DownloadIcon />
							<Link>{t('downloadErrorReportsText')}</Link>
						</Box>
					</Box>
				)}
				<GoalCycleAssignUsersList {...props} selectedUsersOptions={selectedUsersOptions} />
			</Box>
		</Box>
	);
};
