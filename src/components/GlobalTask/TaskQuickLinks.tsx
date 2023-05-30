import React, { Fragment, useState } from 'react';
import { Avatar, Box, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { DueDateIcon, LinkIcon, LowPriorityIcon, NoUserIcon } from '../../config/svg/CommonSvg';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';
import { TaskPriorityPopper } from './TaskPriorityPopper';
import { Enums } from '../../config/enums';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { TaskDelegatePopper } from './TaskDelegatePopper';
import { getLocalStorageItem } from '../../services/StorageService';

export const TaskQuickLinks: React.FC<any> = (props: any) => {
	const {
		isLaunchFormEdited,
		setIsLaunchFormEdited,
		formDetails,
		setFormDetails,
		handleAddTaskDueDateChange,
		curCycleData,
		startDateValue,
		maxDateValue,
		completeByDate,
		setCompleteBy,
		handleResetButtonClick,
		onSelectedUser,
		handleRemoveAssignee,
	} = props;
	const { t } = useTranslation();

	return (
		<Box className='quick-links-btn'>
			<Box className='links-col priority-links'>
				<TaskPriorityPopper {...props} />
			</Box>
			<Box className='links-col delegate-to-links'>
				{/* <OKRButton className='blue-btn' icon={<NoUserIcon />} title={t('delegateTo')} />
				<Box className='selected-item selected-delegate'>
					<Tooltip arrow title={'Smrita Gupta'}>
						<Avatar>SG</Avatar>
					</Tooltip>
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				</Box> */}
				<TaskDelegatePopper
					formDetails={formDetails}
					onSelectedUser={onSelectedUser}
					handleRemoveAssignee={handleRemoveAssignee}
				/>
			</Box>
			<Box className='links-col due-on-links'>
				<Box className='due-timeline-area'>
					<ReactDateRangePicker
						type={'GlobalTask'}
						calendarTitle={t('dueDateCalenderTitle')}
						startDateValue={formDetails?.taskDueDate ? new Date(formDetails?.taskDueDate) : null}
						selectedCycleDetails={curCycleData || {}}
						minimumDate={startDateValue ? new Date(startDateValue) : new Date()}
						maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
						handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
							range && setCompleteBy(range);
							start && handleAddTaskDueDateChange(start);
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
						isDatePickerDisable={false}
						isResetButtonVisible={true}
						handleResetButtonClick={handleResetButtonClick}
					/>
				</Box>
			</Box>
			<Box className='links-col kr-linking'>
				<OKRButton className='blue-btn link-icon-btn' icon={<LinkIcon />} title={t('linkKR')} />
				<Box className='selected-item selected-kr-linking'>
					<Box className='kr-linking-name'>
						<LinkIcon />
						<Typography variant='h6'>name</Typography>
					</Box>
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				</Box>
			</Box>
		</Box>
	);
};
