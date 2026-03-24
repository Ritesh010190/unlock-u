import React, { useEffect, useState } from 'react';
import DOMPurify from 'dompurify';
import PropTypes from 'prop-types';
import { NativeTabs as Tabs, NativeTab as Tab, NativeTooltip as Tooltip } from '../utils/NativeMui';
import { Enums } from '../config/enums';
import { OKRButton } from '../common/GoalsButton';
import { CalendarIcon, EmojiDoneIcon } from '../assets/icons/CommonSvgIcon';
import ReactDateRangePicker from '../bridges/ReactDateRangePicker';
import { useTranslation } from 'react-i18next';
import { getUserDetails } from '../utils/goalUtils';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';

export const WeekRangeTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`scrollable-auto-tabpanel-${index}`}
			aria-labelledby={value === index ? `scrollable-auto-tab-${index}` : undefined}
			{...other}
		>
			{value === index && <div>{children}</div>}
		</div>
	);
};

WeekRangeTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any,
	value: PropTypes.any,
};

function a11yProps(index: number, item: any) {
	return {
		id: item.checkInWeekType === 1 ? 'week-future-tab' : `weekrange-tabpanel-${index}`,
		'aria-controls': `weekrange-tabpanel-${index}`,
	};
}

export const WeekRangeTabs: React.FC<any> = (props) => {
	const {
		handleTabChange = {},
		tabSelected,
		checkInDates,
		handleSelectDate,
		selectedUser,
		totalWeeksCount,
		getCheckInWeekDate,
		checkinNewChip,
		showFutureWeekMessage = '',
		checkInFutureDates = [],
	} = props;
	const [showCheckinsTooltip, setShowCheckinsTooltip] = useState(false);
	const [completeByDate, setCompleteBy] = useState<any>(null);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);
	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 6);
	const { t } = useTranslation();
	const userDetail: any = getUserDetails();

	const checkWeekType: any = (checkInDates: any) => {
		checkInDates &&
			checkInDates.length > 0 &&
			checkInDates.some((element: any) => {
				if (element.checkInWeekType === -1) {
					return true;
				} else {
					return false;
				}
			});
	};

	const scrollTabs = () => {
		if (checkInDates && checkInDates.length > 0) {
			setTimeout(() => {
				const selectedEl = document.getElementById('week-future-tab');
				if (selectedEl) {
					selectedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' });
				}
			}, 400);
		}
	};

	useEffect(() => {
		scrollTabs();
	}, [checkInDates]);

	useEffect(() => {
		scrollTabs();
	}, []);

	useEffect(() => {
		if (showFutureWeekMessage) {
			setShowCheckinsTooltip(true);
		}
		const timer = setTimeout(() => {
			setShowCheckinsTooltip(false);
		}, 10000);

		return () => clearTimeout(timer);
	}, [showFutureWeekMessage]);

	const moment = extendMoment(Moment);
	const [stateDefinitions, setStateDefinitions] = useState<any>(null);
	const [dateRanges, setDateRanges] = useState<any>([]);
	// {
	// 	state: 'unavailable',
	// 	range: moment.range(moment().add(3, 'weeks'), moment().add(3, 'weeks').add(5, 'days')),
	// },
	useEffect(() => {
		if (checkInFutureDates && checkInFutureDates.length) {
			let futureDate: any = [];
			[...checkInFutureDates]?.forEach((rec: any) => {
				if (rec?.startDate && rec?.endDate) {
					futureDate.push({
						state: 'enquire',
						range: moment.range(new Date(rec?.startDate), new Date(rec?.endDate)),
					});
				}
			});
			if (futureDate && futureDate?.length) {
				setDateRanges([...futureDate]);
				setStateDefinitions({
					available: {
						color: null,
						label: 'Available',
					},
					enquire: {
						color: '#0CBC74',
						label: 'Enquire',
					},
					// unavailable: {
					// 	selectable: false,
					// 	color: '#78818b',
					// 	label: 'Unavailable',
					// },
				});
			} else {
				setDateRanges([]);
				setStateDefinitions(null);
			}
		} else {
			setDateRanges([]);
			setStateDefinitions(null);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [checkInFutureDates]);

	return (
		<>
			<div className='tab-scroller'>
				{checkWeekType && totalWeeksCount > 2 && <span className='accomplished-text'>Accomplished Weeks</span>}

				<Tabs
					value={tabSelected}
					onChange={handleTabChange}
					indicatorColor='primary'
					textColor='primary'
					variant='scrollable'
					scrollButtons='on'
					aria-label='scrollable auto tabs example'
				>
					{checkInDates &&
						checkInDates.length > 0 &&
						checkInDates.map((item: any, index: number) => (
							<Tooltip
								key={index}
								arrow
								title={`${item.checkInStatusDetails}`}
								classes={{ popper: 'tooltip-layout-margin' }}
							>
								<Tab
									label={
										<>
											<span
												className={`week-status ${
													item.checkInStatus === Enums.CHECKED_IN_MISSED
														? 'checked-in-missed'
														: item.checkInStatus === Enums.NOT_YET_CHECKED_IN
														? 'not-yet-checked'
														: item.checkInStatus === Enums.STATUS_CHECKED_ID
														? 'checked-in'
														: item.checkInStatus === Enums.CHECKED_IN_NO_DATA
														? 'checked-no-data'
														: ''
												}`}
											></span>
											<span>{item.displayDate}</span>
										</>
									}
									className={
										item.checkInWeekType === -1
											? 'accomplished-tab'
											: item.checkInWeekType === 1
											? 'future-plan-tab planning-tab'
											: 'exc-plan-tab planning-tab'
									}
									{...a11yProps(index, item)}
									onClick={(e) => handleSelectDate(e, item)}
								/>
							</Tooltip>
						))}
				</Tabs>
				<div className='select-checkin'>
					{/* <OKRButton className='select-week-btn' icon={<CalendarIcon />} title='Select Week' /> */}
					{!checkinNewChip ? (
						!showFutureWeekMessage ? (
							<div className='select-week-btn'>
								<ReactDateRangePicker
									type={'FutureCheckIns'}
									startDateValue={null}
									selectedCycleDetails={{}}
									minimumDate={minDateValue}
									maximumDate={maxDateValue}
									handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
										if (range) {
											getCheckInWeekDate(range, start);
										}
									}}
									isDateRangeTextFieldVisible={false}
									isOnlyDueDateVisible={true}
									allCycleDetails={[]}
									isCycleVisible={false}
									isEndOfMonthVisible={false}
									numberOfCalendars={Enums.ONE}
									selectionType={'single'}
									selectedDateRange={completeByDate}
									setSelectedDateRange={setCompleteBy}
									placeholderText={'View Check-in weeks'}
									isDatePickerDisable={false}
									extraParams={
										dateRanges && dateRanges.length
											? { stateDefinitions: stateDefinitions, dateStates: dateRanges, defaultState: 'available' }
											: {}
									}
									popperClassName={'calender-control-popover future-checkins-calender'}
								/>
							</div>
						) : (
							<Tooltip
								open={showCheckinsTooltip}
								title={
									<div className='tooltip-text'>
										<EmojiDoneIcon />
										<span dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(showFutureWeekMessage) }}></span>
									</div>
								}
								placement='top'
								arrow
								classes={{ popper: 'checkins-future-week-tooltip' }}
							>
								<div className='select-week-btn'>
									<ReactDateRangePicker
										type={'FutureCheckIns'}
										startDateValue={null}
										selectedCycleDetails={{}}
										minimumDate={minDateValue}
										maximumDate={maxDateValue}
										handleDateSelection={(
											range: any,
											start: any,
											end: any,
											selectionType: any,
											isCycleChanged: any
										) => {
											if (range) {
												getCheckInWeekDate(range, start);
											}
										}}
										isDateRangeTextFieldVisible={false}
										isOnlyDueDateVisible={true}
										allCycleDetails={[]}
										isCycleVisible={false}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.ONE}
										selectionType={'single'}
										selectedDateRange={completeByDate}
										setSelectedDateRange={setCompleteBy}
										placeholderText={'View Check-in weeks'}
										isDatePickerDisable={false}
										extraParams={
											dateRanges && dateRanges.length
												? { stateDefinitions: stateDefinitions, dateStates: dateRanges, defaultState: 'available' }
												: {}
										}
									/>
								</div>
							</Tooltip>
						)
					) : (
						<ReactDateRangePicker
							type={'FutureCheckIns'}
							startDateValue={null}
							selectedCycleDetails={{}}
							minimumDate={minDateValue}
							maximumDate={maxDateValue}
							handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
								if (range) {
									getCheckInWeekDate(range, start);
								}
							}}
							isDateRangeTextFieldVisible={false}
							isOnlyDueDateVisible={true}
							allCycleDetails={[]}
							isCycleVisible={false}
							isEndOfMonthVisible={false}
							numberOfCalendars={Enums.ONE}
							selectionType={'single'}
							selectedDateRange={completeByDate}
							setSelectedDateRange={setCompleteBy}
							placeholderText={'View Check-in weeks'}
							isDatePickerDisable={false}
							extraParams={
								dateRanges && dateRanges.length
									? { stateDefinitions: stateDefinitions, dateStates: dateRanges, defaultState: 'available' }
									: {}
							}
							futureCheckInsDisplayDate={checkinNewChip.displayDate}
							futureCheckInsIcon={
								<span
									className={`week-status ${
										checkinNewChip.checkInStatus === Enums.CHECKED_IN_MISSED
											? 'checked-in-missed'
											: checkinNewChip.checkInStatus === Enums.NOT_YET_CHECKED_IN
											? 'not-yet-checked'
											: checkinNewChip.checkInStatus === Enums.STATUS_CHECKED_ID
											? 'checked-in'
											: checkinNewChip.checkInStatus === Enums.CHECKED_IN_NO_DATA
											? 'checked-no-data'
											: ''
									}`}
								></span>
							}
						/>
					)}
				</div>
			</div>
		</>
	);
};
