import React, { useState, useEffect } from 'react';
import { Badge, Box, IconButton, Typography, Tooltip } from '@material-ui/core';
import moment from 'moment';
import Feedback from './Feedback';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { Enums } from '../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import { EngagementTabs } from './EngagementTabs';
import { EngagementTabPanel } from './EngagementTabs';
import WeeklyCheckIns from '../../containers/WeeklyCheckIns';
import { currentEngageTabs } from '../../action/common';
import '../../styles/pages/engagement/feedback.scss';
import { getUserDetails } from '../../config/utils';
import { Request1on1 } from './Request1on1';
import NotificationImage from '../../images/notification.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { NotificationIcon } from '../../config/svg/HeaderActionSvg';

export const Engagement = (props) => {
	const { userSelectedCycle, currentEngageTab } = useSelector((state) => state.commonReducer);
	const { checkInData } = useSelector((state) => state.okrReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentDate = new Date();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);

	const userDetail = getUserDetails();

	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [tabSelected, setTabSelected] = useState(1);

	const resetCalendarDate = () => {
		setSelectedDateRange(moment().range(new Date(startDateValue), new Date(currentDate)));
	};
	const handleTabChange = (event, newValue) => {
		resetCalendarDate();
		dispatch(currentEngageTabs(newValue));
		setTabSelected(newValue);
	};
	useEffect(() => {
		setTabSelected(currentEngageTab);
	}, [currentEngageTab]);

	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	const scrollPageHeader = (e) => {
		const objElement = document.getElementById('page-engagement-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
	};

	return (
		<>
			<Box className='page-subheader' id='page-engagement-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('engageLabel')}</Typography>
						</Box>
						<EngagementTabs tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
					<Box className='page-subheader-right'>
						<Box className='page-subheader-right-inner'>
							{userSelectedCycle && (tabSelected === 1 || tabSelected === 3) ? (
								<>
									<Box className='engage-calender'>
										<ReactDateRangePicker
											type={'ContributorList'}
											selectedCycleDetails={userSelectedCycle || {}}
											startDateValue={startDateValue || new Date()}
											endDateValue={currentDate || new Date()}
											minimumDate={
												userDetail && userDetail?.organisationCreatedOnDate
													? new Date(userDetail?.organisationCreatedOnDate)
													: startDateValue
													? new Date(startDateValue)
													: new Date()
											}
											maximumDate={currentDate ? new Date(currentDate) : new Date()}
											handleDateSelection={(range, start, end, selectionType, isCycleChanged) => {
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
									<OKRButton
										className='btn-circle-blue'
										icon={<ResetIcon />}
										title={'Reset Dates'}
										handleClick={resetCalendarDate}
									/>
								</>
							) : (
								<></>
							)}

							<Box className='notification-area'>
								<Tooltip title={t('notificationLabel')} arrow>
									<IconButton className={'notification-btn'} aria-label='open notification' id='notification-btn'>
										<Badge variant={'dot'} className='chat-bubble' color='secondary' overlap='rectangular'>
											<NotificationIcon />
											{/* <AnimatedIcon
											className=''
											width='16'
											type='image/svg+xml'
											alt='UserImage'
											imagePath={NotificationImage}
										/> */}
										</Badge>
									</IconButton>
								</Tooltip>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<EngagementTabPanel value={tabSelected} index={0}>
					<></>
				</EngagementTabPanel>
				<EngagementTabPanel value={tabSelected} index={1}>
					{selectedDateRange ? <Feedback {...props} selectedDateRange={selectedDateRange} /> : <></>}
				</EngagementTabPanel>
				<EngagementTabPanel value={tabSelected} index={2}>
					<WeeklyCheckIns checkInResult={checkInData} />
				</EngagementTabPanel>
				<EngagementTabPanel value={tabSelected} index={3}>
					{selectedDateRange ? <Request1on1 {...props} selectedDateRange={selectedDateRange} /> : <></>}
				</EngagementTabPanel>
			</Box>
		</>
	);
};
