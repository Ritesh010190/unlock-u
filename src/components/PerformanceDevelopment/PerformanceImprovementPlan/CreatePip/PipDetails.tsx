import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, FormLabel, TextField, Tooltip, Typography } from '@material-ui/core';
import { SearchUserPopover } from '../../../Common/SearchUserPopover';
import { AddIconSvg, CalendarIcon, DocumentIcon, NameRenameIcon } from '../../../../config/svg/CommonSvgIcon';
import { UploadDocuments } from '../../Common/UploadDocuments';
import { MultiSelect } from '../../../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../../Admin/CommonComponent/NoSearchRecord';
import { useDispatch } from 'react-redux';
import { getPIPNomineeSearch } from '../../../../action/performanceImprovementPlan';
import { Enums } from '../../../../config/enums';
import { getRemainingCharacter, getUserDetails } from '../../../../config/utils';
import ReactDateRangePicker from '../../../Common/ReactDateRangePicker';
import { ErrorIcon } from '../../../../config/svg/formElementIcons';
import { LinkToFeedbackDropdown } from '../../Common/LinkToFeedbackDropdown';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { MeetingDays, UserCirclePlaceholderIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../Common/OKRButton';

export const PipDetails = (props: any) => {
	const {
		pipFormDetails,
		setPIPFormDetails,
		updatePipFormDetails,
		type = 'add',
		selectedDateRange,
		setSelectedDateRange,
		cycleDurationError,
	} = props;

	const { t } = useTranslation();
	const dispatch = useDispatch();
	const userDetail = getUserDetails();
	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 60);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 120);

	const [reportingToOptions, setReportingToOptions] = useState<any>([]);
	const [emptyRecords, setEmptyRecords] = useState<any>({
		reportingTo: false,
	});
	const [addReviewerAnchorEl, setAddReviewerAnchorEl] = useState<HTMLElement | null>(null);
	const [addReviewerOpen, setAddReviewerOpen] = useState<boolean>(false);

	const searchReportingTo = async (value: string) => {
		if (value.length >= 3) {
			const requestParam = `finder=${value}&pageIndex=1&pageSize=${Enums.MAX_USER_SIZE}`;
			const resp: any = await dispatch(getPIPNomineeSearch(requestParam));
			if (resp && resp?.data && resp.data?.status === Enums.STATUS_SUCCESS) {
				const { entityList } = resp?.data || {};
				let list = entityList && entityList?.length ? [...entityList] : [];
				list = list && list.filter((item: any) => item.employeeId !== userDetail.employeeId);
				if (list && list.length > 0) {
					setReportingToOptions(
						list.map((userData: any) => {
							return {
								...userData,
								label: userData.firstName + ' ' + userData.lastName,
								value: userData.employeeId,
								secondaryText: userData.designation,
							};
						})
					);
				} else {
					setReportingToOptions([]);
					setEmptyRecords({ ...emptyRecords, reportingTo: true });
				}
			}
		}
	};
	const handleDateOverlapCheck = async (range: any, start: any, end: any) => {
		if (range && start && end) {
			// console.log(range, start, end);
			setSelectedDateRange(range);
			updatePipFormDetails('timeFrameDates', { timeframeStartDate: start, timeframeEndDate: end });
		}
	};

	const handleAddReviewerClick = (event: any) => {
		setAddReviewerAnchorEl(addReviewerAnchorEl ? null : event.currentTarget);
		setAddReviewerOpen(true);
	};

	// console.log('pipFormDetails ===>', pipFormDetails, selectedDateRange);

	return (
		<Box className='pip-details-area'>
			<Box className='pip-details-left'>
				<Box className='pip-input-field helperText-bottom'>
					{/* <SearchUserPopover
						{...props}
						popperAddClassName={'user-quick-search-popover'}
						customId={'pip-search-field'}
					/> */}
					<MultiSelect
						id='pip_nominee_dropdown'
						selectedOptions={pipFormDetails?.nomineeInfo || null}
						optionsList={reportingToOptions}
						onSelectOption={(value: any) => {
							if (value && value.length > Enums.ZERO) {
								updatePipFormDetails('nomineeId', value);
							} else {
								updatePipFormDetails('nomineeId', null);
							}
							setReportingToOptions([]);
							setEmptyRecords({ ...emptyRecords, reportingTo: false });
						}}
						isMulti={true}
						customFilter={() => {}}
						placeHolder={t('Search Nominee')}
						noOptionsMessage={<NoSearchRecord />}
						showNoOptions={emptyRecords.reportingTo === true}
						fetchAsyncData={true}
						isSingleSelection={true}
						performSearch={searchReportingTo}
						closeMenuOnSelect={true}
						labelTemplate={'avatarLabel'}
						selectClassName={'select-search-dropdown select-search-icon pip-search-field '}
						selectClassNamePrefix={'react-select'}
						error={false}
						helperText={'Search Nominee'}
					/>
				</Box>
				<Box className='pip-input-field'>
					<TextField
						id='pip_title'
						label={
							<Fragment>
								<NameRenameIcon />
								{t('titleLabel')}
								<i style={{ color: 'red' }}>*</i>
							</Fragment>
						}
						className='helperText-bottom'
						maxRows={3}
						multiline
						placeholder={t('enterTitleText')}
						inputProps={{ maxLength: 50 }}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							'aria-label': t('titleLabel'),
							disableUnderline: true,
						}}
						name={'title'}
						value={pipFormDetails?.title || ''}
						onChange={(event: any) => {
							const { value, name } = event?.target || {};
							updatePipFormDetails(name, value || '');
						}}
					/>
					<Typography variant='h6' className='input-label-pad'>
						{getRemainingCharacter(pipFormDetails?.title || '', 50)} {t('charactersRemaining')}
					</Typography>
				</Box>
				<Box className='pip-input-field'>
					<TextField
						id='pip_summary'
						label={
							<Fragment>
								<DocumentIcon />
								{t('summaryLabel')}
							</Fragment>
						}
						className='helperText-bottom'
						maxRows={3}
						multiline
						placeholder={t('explainReasonText')}
						inputProps={{ maxLength: 150 }}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							'aria-label': t('summaryLabel'),
							disableUnderline: true,
						}}
						name={'summary'}
						value={pipFormDetails?.summary || ''}
						onChange={(event: any) => {
							const { value, name } = event?.target || {};
							updatePipFormDetails(name, value || '');
						}}
					/>
				</Box>
				<Box className='pip-input-field'>
					<FormLabel id='pip-timeframe' component='legend'>
						<CalendarIcon />
						{t('timeframeLabel')}
						<i style={{ color: 'red' }}>*</i>
					</FormLabel>
					<ReactDateRangePicker
						type={'ContributorList'}
						selectedCycleDetails={{}}
						startDateValue={pipFormDetails?.timeframeStartDate || null}
						endDateValue={pipFormDetails?.timeframeEndDate || null}
						minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
						maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
						handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
							range && handleDateOverlapCheck(range, start, end);
						}}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={Enums.TWO}
						selectionType={'range'}
						selectedDateRange={selectedDateRange}
						setSelectedDateRange={setSelectedDateRange}
						placeholderText={t('selectedDateRange')}
						isDatePickerDisable={false}
						// {
						// 	type === 'View' || (type === 'Edit' && pipFormDetails.performanceImprovementPlanStatusId === Enums.TWO)
						// 		? true
						// 		: false
						// }
					/>
					{cycleDurationError?.type === 'timeframeStartDate' && cycleDurationError?.helperText ? (
						<Typography className='error-field'>
							<ErrorIcon /> {cycleDurationError?.helperText}
						</Typography>
					) : (
						<></>
					)}
				</Box>
				<Box className='pip-input-field'>
					<FormLabel id='pip-review-dates' component='legend'>
						<CalendarIcon />
						{t('reviewDates')}
						<i style={{ color: 'red' }}>*</i>
					</FormLabel>
					<Box className='review-date-area'>
						<Box className='review-date-box'>
							<Box className='set-timeline-area'>
								<Box className='calender-date'>
									<Box className='timeline-field'>
										<Box className='calendar-btn'>
											<OKRButton icon={<MeetingDays />} text={'Select date'} />
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='pip-add-reviewer'>
								<Box className='review-initiator'>
									<Tooltip arrow title={'Navin Pratap Sengar'}>
										<Avatar className='avatar-default' src='' />
									</Tooltip>
								</Box>
								<Box className='review-others'>
									<UserCirclePlaceholderIcon />
									<UserAvatarGroup
										{...props}
										contributorClassName={'contributor-details-popover'}
										isButtonVisible={true}
										handleAddUserClick={handleAddReviewerClick}
										isOnHoverVisible={true}
										assignedUserDetails={[]}
										max={4}
										//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
										//handleUserAvatarClick={handleUserAvatarClick}
										isDisabled={type === 'View' ? true : false}
									/>
									<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
								</Box>
							</Box>
						</Box>
						<Box className='review-date-box'>
							<Box className='set-timeline-area'>
								<Box className='calender-date'>
									<Box className='timeline-field'>
										<Box className='calendar-btn'>
											<OKRButton icon={<MeetingDays />} text={'Select date'} />
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='pip-add-reviewer'>
								<Box className='review-initiator'>
									<Tooltip arrow title={'Navin Pratap Sengar'}>
										<Avatar className='avatar-default' src='' />
									</Tooltip>
								</Box>
								<Box className='review-others'>
									<UserCirclePlaceholderIcon />
									<UserAvatarGroup
										{...props}
										contributorClassName={'contributor-details-popover'}
										isButtonVisible={true}
										handleAddUserClick={handleAddReviewerClick}
										isOnHoverVisible={true}
										assignedUserDetails={[]}
										max={4}
										//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
										//handleUserAvatarClick={handleUserAvatarClick}
										isDisabled={type === 'View' ? true : false}
									/>
									<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
								</Box>
							</Box>
						</Box>
						<Box className='review-date-box'>
							<Box className='set-timeline-area'>
								<Box className='calender-date'>
									<Box className='timeline-field'>
										<Box className='calendar-btn'>
											<OKRButton icon={<MeetingDays />} text={'Select date'} />
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='pip-add-reviewer'>
								<Box className='review-initiator'>
									<Tooltip arrow title={'Navin Pratap Sengar'}>
										<Avatar className='avatar-default' src='' />
									</Tooltip>
								</Box>
								<Box className='review-others'>
									<UserCirclePlaceholderIcon />
									<UserAvatarGroup
										{...props}
										contributorClassName={'contributor-details-popover'}
										isButtonVisible={true}
										handleAddUserClick={handleAddReviewerClick}
										isOnHoverVisible={true}
										assignedUserDetails={[]}
										max={4}
										//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
										//handleUserAvatarClick={handleUserAvatarClick}
										isDisabled={type === 'View' ? true : false}
									/>
									<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
								</Box>
							</Box>
						</Box>
						<Box className='review-date-box'>
							<Box className='set-timeline-area'>
								<Box className='calender-date'>
									<Box className='timeline-field'>
										<Box className='calendar-btn'>
											<OKRButton icon={<MeetingDays />} text={'Select date'} />
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='pip-add-reviewer'>
								<Box className='review-initiator'>
									<Tooltip arrow title={'Navin Pratap Sengar'}>
										<Avatar className='avatar-default' src='' />
									</Tooltip>
								</Box>
								<Box className='review-others'>
									<UserCirclePlaceholderIcon />
									<UserAvatarGroup
										{...props}
										contributorClassName={'contributor-details-popover'}
										isButtonVisible={true}
										handleAddUserClick={handleAddReviewerClick}
										isOnHoverVisible={true}
										assignedUserDetails={[]}
										max={4}
										//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
										//handleUserAvatarClick={handleUserAvatarClick}
										isDisabled={type === 'View' ? true : false}
									/>
									<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
								</Box>
							</Box>
						</Box>
						<Box className='review-date-box more-dates-box'>
							<OKRButton className='more-dates-btn' text={t('More Dates')} icon={<AddIconSvg />} />
						</Box>
						{addReviewerOpen && (
							<SearchUserPopover
								{...props}
								addContributorAnchorEl={addReviewerAnchorEl}
								addContributorOpen={addReviewerOpen}
								setAddContributorOpen={setAddReviewerOpen}
								setAddContributorAnchorEl={setAddReviewerAnchorEl}
								// isCustomStyle={customStyle}
								// onSelectedUser={onSelectedUser}
								// handleSearchUserInputChange={handleSearchUserInputChange}
								popperAddClassName={'user-quick-search-popover check-ins-quick-search'}
								customId={'role-card-src-field'}
								isOwnerSearch={true}
							/>
						)}
					</Box>
					<Box className='pip-reviewers-notes'>
						<Typography variant='h6'>
							Reviewers may change for each review, and both the initiator and reviewers can edit the performance
							improvement plan and add comments.
						</Typography>
					</Box>
				</Box>
			</Box>
			<Box className='pip-details-right'>
				<Box className='form-details-right'>
					<LinkToFeedbackDropdown {...props} />
					<UploadDocuments {...props} />
				</Box>
			</Box>
		</Box>
	);
};
