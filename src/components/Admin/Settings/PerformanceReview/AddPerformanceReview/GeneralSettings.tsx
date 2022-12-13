import React, { Fragment, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box, FormControlLabel, FormLabel, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CalendarIcon, EmailIdIcon, ErrorIcon, NameIcon } from '../../../../../config/svg/formElementIcons';
import { UserAvatarGroup } from '../../../CommonComponent/UserAvatarGroup';
import { RequestOneOnOneIcon } from '../../../../../config/svg/PersonalFeedbackSvg';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';
import { Enums } from '../../../../../config/enums';
import { formatDate, formatFeedbackDate } from '../../../../../config/utils';
import { getLocalStorageItem } from '../../../../../services/StorageService';
import { addPerformanceCycle } from '../../../../../action/adminSettings';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { ExcludeUserDrawer } from './ExcludeUserDrawer';

export const GeneralSettings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};

	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [completeByDate, setCompleteBy] = useState<any>(null);
	const [formData, setFormData] = useState<any>({});
	const [performanceReviewError, setPerformanceReviewError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [openUserDrawer, setOpenUserDrawer] = useState<boolean>(false);
	console.log(completeByDate, selectedDateRange);

	const validateForm = () => {
		if (!formData?.performanceReviewName) {
			setPerformanceReviewError({
				error: 'Please enter Performance Review name',
				helperText: 'Please enter Performance Review name',
				type: 'performanceReviewName',
			});
			return false;
		} else {
			return true;
		}
	};

	const submitPerformanceReviewCreateRequest = async () => {
		if (validateForm()) {
			const startDate = selectedDateRange?.start?._d || new Date();
			const endDate = selectedDateRange?.end?._d || new Date();
			const reviewDate = completeByDate?._d || new Date();
			const requestPayload = {
				name: formData?.performanceReviewName || '',
				startDate: formatFeedbackDate(startDate),
				endDate: formatFeedbackDate(endDate),
				reviewDate: formatFeedbackDate(reviewDate),
				isOneToOneReview: false,
				isOkrProgressPercentage: true,
				okrProgressPercentage: 0,
				isSelfRatingPercentage: true,
				selfRatingPercentage: 0,
				managerRatingPercentage: 0,
				ratingFormType: 1,
				performanceRoleLinkedFormRequest: [
					{
						performanceRoleLinkedFormId: 0,
						performanceRoleId: 0,
						ratingFormId: 0,
						ratingFormName: 'string',
					},
				],
				excludedEmployeeId: [0],
			};
			console.log(requestPayload);
			// const response: any = await dispatch(addPerformanceCycle(requestPayload));
			// if(response) {}
		}
	};

	const handleNameChange = (event: any) => {
		const { value, name } = event?.target;

		setFormData({ [name]: value?.trim() });

		if (name === 'performanceReviewName' && value) {
			setPerformanceReviewError({
				error: '',
				helperText: '',
				type: '',
			});
		}
	};
	const handleDrawerClose = (event: any, type: string) => {
		setOpenUserDrawer(false);
	};
	const handleExcludeUserClick = (event: any) => {
		setOpenUserDrawer(true);
	};
	return (
		<Box className='col-full '>
			<Box className='col-half '>
				<Box className='perform-txt-field'>
					<TextField
						id='perform-review-name'
						fullWidth
						className='helperText-bottom'
						required
						label={
							<Fragment>
								<EmailIdIcon />
								{t('performanceReviewName')}
							</Fragment>
						}
						placeholder={t('reviewName')}
						value={formData.performanceReviewName || ''}
						name='performanceReviewName'
						error={(performanceReviewError?.type === 'performanceReviewName' && performanceReviewError?.error) || ''}
						helperText={
							(performanceReviewError?.type === 'performanceReviewName' && performanceReviewError?.helperText && (
								<>
									<ErrorIcon />
									{performanceReviewError?.helperText}
								</>
							)) ||
							''
						}
						onChange={handleNameChange}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{ 'aria-label': t('performanceReviewName'), disableUnderline: true }}
					/>
				</Box>
				<Box className='perform-txt-field drawer-date-field'>
					<Box className='field-col-2'>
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
								range && setSelectedDateRange(range);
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
						/>
					</Box>
					<Box className='field-col-2'>
						<FormLabel id='set-a-duration' component='legend'>
							<CalendarIcon />
							{t('completeBy')}
						</FormLabel>
						<ReactDateRangePicker
							type={'ContributorList'}
							selectedCycleDetails={curCycleData || {}}
							// startDateValue={undefined}
							// endDateValue={undefined}
							minimumDate={curCycleData?.cycleStartDate ? new Date(curCycleData?.cycleStartDate) : new Date()}
							maximumDate={curCycleData?.cycleEndDate ? new Date(curCycleData?.cycleEndDate) : new Date()}
							handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
								console.log(new Date(formatDate(start)), range);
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
						/>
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
					//assignedUserDetails={assignedUser.length > 0 && assignedUser.map((item: any, index: number) => item)}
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
					<FormControlLabel control={<Switch name='settingRequest1on1' />} label={t('settingRequest1on1')} />
					<Typography variant='h6'>{t('requestDes')}</Typography>
				</Box>
			</Box>
           {openUserDrawer && (
					<MainDrawer
						open={openUserDrawer}
						transitionDuration={{ enter: 500, exit: 1000 }}
						headerTitle={'Exclude Users'}
				       // loader={loader}
						children={
							<Box className='drawer-inner-content'>
								<ExcludeUserDrawer {...props} />
							</Box>
						}
						saveButtonText={t('Exclude')}
						rightCloseBtn={false}						
						drawerClassName={'main-drawer-panel '}
						handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
						handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
						handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
					/>
			)}
		</Box>
	);
};
