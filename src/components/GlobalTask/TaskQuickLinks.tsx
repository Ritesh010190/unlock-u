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

export const TaskQuickLinks: React.FC<any> = (props: any) => {
	const { isLaunchFormEdited, setIsLaunchFormEdited, formDetails, setFormDetails } = props;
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
				<TaskDelegatePopper />
			</Box>
			<Box className='links-col due-on-links'>
				<Box className='due-timeline-area'>
					<ReactDateRangePicker
						type={'GlobalTask'}
						calendarTitle={t('dueDateCalenderTitle')}
						startDateValue={null}
						selectedCycleDetails={{}}
						minimumDate={new Date()}
						maximumDate={new Date()}
						handleDateSelection={() => {}}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={Enums.ONE}
						selectionType={'single'}
						selectedDateRange={() => {}}
						setSelectedDateRange={() => {}}
						placeholderText={t('selectedDate')}
						isDatePickerDisable={false}
						isResetButtonVisible={false}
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
