import React, { Fragment, useState } from 'react';
import { Box, FormControlLabel, FormLabel, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CalendarIcon, EmailIdIcon, ErrorIcon, NameIcon } from '../../../../../config/svg/formElementIcons';
import { UserAvatarGroup } from '../../../CommonComponent/UserAvatarGroup';
import { RequestOneOnOneIcon } from '../../../../../config/svg/PersonalFeedbackSvg';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';
import { Enums } from '../../../../../config/enums';
// import { formatDate, formatFeedbackDate } from '../../../../../config/utils';
// import { getLocalStorageItem } from '../../../../../services/StorageService';
// import { addPerformanceCycle } from '../../../../../action/adminSettings';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { ExcludeUserDrawer } from './ExcludeUserDrawer';

export const GeneralSettings: React.FC<any> = (props: any) => {
	const {
		performanceFormData,
		setPerformanceFormData,
		performanceReviewError,
		handlePerformanceReviewValueChange,
		selectedDateRange,
		setSelectedDateRange,
		completeByDate,
		setCompleteBy,
		// currentCycleDetails,
		curCycleData,
		cycleDurationError,
		completeByError,
		handleDateOverlapCheck,
	} = props;
	// console.log('GeneralSettings ===>', performanceFormData);

	const { t } = useTranslation();
	const staticData = {
		selectedUser: [],
		raisedForId: [],
	};

	const [excludedUseList, setExcludedUseList] = useState<any>(staticData);
	const [openUserDrawer, setOpenUserDrawer] = useState<boolean>(false);

	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'exclude') {
			setPerformanceFormData({
				...performanceFormData,
				excludedEmployeeId: excludedUseList?.raisedForId,
				excludedUsersList: excludedUseList?.selectedUser,
			});
		}
		setOpenUserDrawer(false);
	};
	const handleExcludeUserClick = (event: any) => {
		setOpenUserDrawer(true);
	};

	return (
		<Box className='col-full '>
			<Box className='col-half '>
				<Box className='perform-txt-field helperText-bottom'>
					<TextField
						id='perform-review-name'
						fullWidth
						className=''
						required
						label={
							<Fragment>
								<EmailIdIcon />
								{t('performanceReviewName')}
							</Fragment>
						}
						placeholder={t('reviewName')}
						value={performanceFormData.performanceReviewName || ''}
						name='performanceReviewName'
						// error={(performanceReviewError?.type === 'performanceReviewName' && performanceReviewError?.error) || ''}
						// helperText={
						// 	(performanceReviewError?.type === 'performanceReviewName' && performanceReviewError?.helperText && (
						// 		<>
						// 			<ErrorIcon />
						// 			{performanceReviewError?.helperText}
						// 		</>
						// 	)) ||
						// 	''
						// }
						onChange={handlePerformanceReviewValueChange}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{ 'aria-label': t('performanceReviewName'), disableUnderline: true }}
					/>
					{performanceReviewError?.type === 'performanceReviewName' && performanceReviewError?.helperText ? (
						<Typography className='error-field'>
							<ErrorIcon /> {performanceReviewError?.helperText}
						</Typography>
					) : (
						<></>
					)}
				</Box>

				<Box className='perform-txt-field drawer-date-field'>
					<Box className='field-col-2 helperText-bottom'>
						<Box className='helperText-bottom'>
							<FormLabel id='set-a-duration' component='legend'>
								<CalendarIcon />
								{t('setaDuration')}
							</FormLabel>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={curCycleData || {}}
								// startDateValue={undefined}
								// endDateValue={undefined}
								minimumDate={curCycleData?.cycleStartDate ? new Date(curCycleData?.cycleStartDate) : new Date()}
								maximumDate={curCycleData?.cycleEndDate ? new Date(curCycleData?.cycleEndDate) : new Date()}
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
							/>

							{cycleDurationError?.type === 'startDate' && cycleDurationError?.helperText ? (
								<Typography className='error-field'>
									<ErrorIcon /> {cycleDurationError?.helperText}
								</Typography>
							) : (
								<></>
							)}
						</Box>
					</Box>
					<Box className='field-col-2 '>
						<Box className='helperText-bottom'>
							<FormLabel id='set-a-duration' component='legend'>
								<CalendarIcon />
								{t('completeBy')}
							</FormLabel>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={curCycleData || {}}
								// startDateValue={undefined}
								// endDateValue={undefined}
								minimumDate={selectedDateRange?.end?._d ? new Date(selectedDateRange?.end?._d) : new Date()}
								maximumDate={curCycleData?.cycleEndDate ? new Date(curCycleData?.cycleEndDate) : new Date()}
								handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
									// console.log(new Date(formatDate(start)), range);
									range && setCompleteBy(range);
								}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.ONE}
								selectionType={'single'}
								selectedDateRange={completeByDate}
								setSelectedDateRange={setCompleteBy}
								placeholderText={t('selectedDate')}
							/>

							{completeByError?.type === 'reviewDate' && completeByError?.helperText ? (
								<Typography className='error-field'>
									<ErrorIcon /> {completeByError?.helperText}
								</Typography>
							) : (
								<></>
							)}
						</Box>
						<Typography variant='h6'>{t('completeByNote')}</Typography>
					</Box>
				</Box>
			</Box>

			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<NameIcon />
					<Typography>{t('excludeUsers')}</Typography>
				</Box>
				<UserAvatarGroup
					{...props}
					subTitle={' '}
					helpText={' '}
					handleAddUserClick={handleExcludeUserClick}
					isOnHoverVisible={false}
					assignedUserDetails={
						performanceFormData?.excludedUsersList &&
						performanceFormData?.excludedUsersList.length > 0 &&
						performanceFormData?.excludedUsersList.map((item: any, index: number) => item)
					}
					max={6}
				/>
				<Typography variant='h6'>{t('excludeUsersNote')}</Typography>
			</Box>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<RequestOneOnOneIcon />
					<Typography>{t('requestOnetoOne')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel
						control={
							<Switch
								name='isOneToOneReview'
								checked={Boolean(performanceFormData.isOneToOneReview)}
								onChange={handlePerformanceReviewValueChange}
							/>
						}
						label={t('settingRequest1on1')}
					/>
					<Typography variant='h6'>{t('requestDes')}</Typography>
				</Box>
			</Box>
			{openUserDrawer && (
				<MainDrawer
					open={openUserDrawer}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('excludeUsers')}
					// loader={loader}
					children={
						<Box className='drawer-inner-content'>
							<ExcludeUserDrawer {...props} excludedUseList={excludedUseList} setExcludedUseList={setExcludedUseList} />
						</Box>
					}
					saveButtonText={t('excludeLabel')}
					rightCloseBtn={false}
					drawerClassName={'main-drawer-panel '}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'exclude')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
				/>
			)}
		</Box>
	);
};
