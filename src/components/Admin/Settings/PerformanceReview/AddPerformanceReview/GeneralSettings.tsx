import React, { Fragment, useState } from 'react';
import { Box, FormControlLabel, FormLabel, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CalendarIcon, EmailIdIcon, ErrorIcon, NameIcon } from '../../../../../config/svg/formElementIcons';
import { UserAvatarGroup } from '../../../CommonComponent/UserAvatarGroup';
import { RequestOneOnOneIcon } from '../../../../../config/svg/PersonalFeedbackSvg';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';
import { Enums } from '../../../../../config/enums';
import { formatDate } from '../../../../../config/utils';
import { getLocalStorageItem } from '../../../../../services/StorageService';

export const GeneralSettings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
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

	const validateForm = () => {
		if (!formData?.performanceReviewName) {
			setPerformanceReviewError({
				error: 'Please enter Performance Review name',
				helperText: 'Please enter Performance Review name',
				type: 'performanceReviewName',
			});
		}
	};

	const handleNameChange = (event: any) => {
		const { value, name } = event?.target;
		setFormData({ [name]: value });
	};

	console.log(curCycleData, formData);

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
							startDateValue={new Date()}
							endDateValue={new Date()}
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
							startDateValue={new Date()}
							endDateValue={new Date()}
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
					//handleAddUserClick={}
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
					<Typography variant='h6'>{t('excludeUsersNote')}</Typography>
				</Box>
			</Box>
		</Box>
	);
};
