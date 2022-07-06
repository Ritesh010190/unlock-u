import React, { Fragment, useState } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import DateRangePicker from 'react-daterange-picker';
import { CycleDropdown } from './CycleDropdown';
import 'react-daterange-picker/dist/css/react-calendar.css';
import moment from 'moment';
import { formatDate, getEndDateForEveryMonthForQuarter } from '../../config/utils';
import { OKRPopover } from './OKRPopover';
import { getLocalStorageItem } from '../../services/StorageService';
import { Enums } from '../../config/enums';

const ToolbarComponent = ({ durationCycleDetailForRange, onChange, maximumDate }) => {
	return Boolean(durationCycleDetailForRange) && durationCycleDetailForRange.length ? (
		<Box className='calender-toolbar'>
			{durationCycleDetailForRange.map((item, index) =>
				item.isActive && module === 'goal' ? (
					<Button
						key={`objective-date-${index}`}
						disabled={!item.isActive}
						onClick={() => onChange(new Date(item.endOfMonthDate))}
					>
						{item.title}
					</Button>
				) : (
					item.isActive &&
					module !== 'goal' &&
					moment(new Date(formatDate(maximumDate))).diff(new Date(formatDate(item.endOfMonthDate))) >= 0 && (
						<Button
							key={`objective-date-${index}`}
							disabled={
								!item.isActive ||
								(module !== 'goal' &&
									moment(new Date(formatDate(maximumDate))).diff(new Date(formatDate(item.endOfMonthDate))) < 0)
							}
							onClick={() => onChange(new Date(item.endOfMonthDate))}
						>
							{item.title}
						</Button>
					)
				)
			)}
		</Box>
	) : (
		<Fragment />
	);
};

export default function ReactDateRangePicker(props) {
	const {
		isCustomStyle,
		popperAnchorOrigin,
		popperTransformOrigin,
		popperAnchorPosition,
		bottomChildComponent = <></>, // This will be used to show any custom component in date range bottom part
		handleDateSelection,
		durationCycleDetail,
		minimumDate,
		maximumDate,
		satertDateValue,
		endDateValue,
		allCycleDetails,
		selectedCycleDetails,
		setSelectedCycleDetails,
		dueDaysDiff,
		setDueDaysDiff,
		isCurrectCycle,
		isCycleVisible = false,
		isEndOfMonthVisible = false,
	} = props;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const cycleId = getLocalStorageItem('cycleId') || null;
	const currentCycleYear = getLocalStorageItem('year') || null;

	const [selectedDateRange, setSelectedDateRange] = useState(
		moment().range(new Date(satertDateValue), new Date(endDateValue))
	);
	const [selectedMinDate, setSelectedMinDate] = useState(minimumDate);
	const [selectedMaxDate, setSelectedMaxDate] = useState(maximumDate);
	const [calenderAnchorEl, setCalenderAnchorEl] = useState(null);
	const [openCalender, setOpenCalender] = useState(false);
	const [durationCycleDetailForRange, setDurationCycleDetailForRange] = useState(durationCycleDetail);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);

	// useEffect(() => {
	// 	minimumDate && setSelectedMinDate(minimumDate);
	// }, [minimumDate]);

	// useEffect(() => {
	// 	maximumDate && setSelectedMaxDate(maximumDate);
	// }, [maximumDate]);

	// useEffect(() => {
	// 	durationCycleDetail && setDurationCycleDetailForRange(durationCycleDetail);
	// }, [durationCycleDetail]);

	/**
	 * @function handleCalenderToggle - this is used to open date range pop up
	 * @param {Event} e - This contains input on click event details
	 */
	const handleCalenderToggle = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setCalenderAnchorEl(e.currentTarget);
		setOpenCalender((prev) => !prev);
	};

	/**
	 * @function handleSelect - This is used to handle date range selection from calender
	 * @param {Object} range - This will conrains start and end date in moment format
	 */
	const handleSelect = (range) => {
		const startDT = formatDate(range?.start?._d);
		const endDT = formatDate(range?.end?._d);
		setSelectedDateRange(range);

		handleDateSelection(range, startDT, endDT);
		setOpenCalender(false);
	};
	/**
	 * @function onChange - This is used to handle end of month date selection
	 * @param {Date} maxDateRange - This will contain user selected end of month date
	 */
	const onChange = (maxDateRange) => {
		const momentDate = moment().range(new Date(selectedDateRange.start._d), new Date(maxDateRange));
		const startDT = formatDate(selectedDateRange?.start?._d);
		const endDT = formatDate(maxDateRange);
		setSelectedDateRange(momentDate);

		handleDateSelection(momentDate, startDT, endDT);
	};

	/**
	 * @function handleCycleChange - This is used to handle cycle change in date range picker
	 * @param {String} id - Not in Use
	 * @param {Object} quarterData - Selected cycle detils
	 * @param {Number} year - Current selected year
	 */
	const handleCycleChange = (id, quarterData, year) => {
		const durationForQuarter = getEndDateForEveryMonthForQuarter(
			quarterData?.startDate,
			quarterData?.endDate,
			year,
			cycleDuration
		);
		const momentDate = moment().range(new Date(quarterData?.startDate), new Date(quarterData?.endDate));
		durationForQuarter && setDurationCycleDetailForRange(durationForQuarter);
		quarterData?.startDate && setSelectedMinDate(new Date(quarterData?.startDate));
		quarterData?.endDate && setSelectedMaxDate(new Date(quarterData?.endDate));
		setSelectedDateRange(momentDate);
		updateDueDays(quarterData?.startDate, quarterData?.endDate);

		quarterData?.organisationCycleId && setCurrentCycleId(quarterData?.organisationCycleId);
		year && setCurrentSelectedCycleYear(year);
		setSelectedCycleDetails({ ...quarterData, year });

		handleDateSelection(momentDate, quarterData?.startDate, quarterData?.endDate);
	};
	const updateDueDays = (startDt, endDt) => {
		const satertDateValue = moment(startDt);
		const endDateValue = moment(endDt);
		setDueDaysDiff(endDateValue.diff(satertDateValue, 'days'));
	};

	return (
		<>
			<input
				type='text'
				className='form-control'
				readOnly={true}
				value={
					selectedDateRange && selectedDateRange.start && selectedDateRange.end
						? `${formatDate(selectedDateRange.start)} - ${formatDate(selectedDateRange.end)}`
						: ''
				}
				onClick={handleCalenderToggle}
			/>
			<OKRPopover
				open={openCalender}
				setOpen={setOpenCalender}
				anchorEl={calenderAnchorEl}
				setAnchorEl={setCalenderAnchorEl}
				popperClassName={'calender-control-popover'}
				popperInnerClass={'calender-control-inner'}
				handlePopperClose={() => {}}
				useCustomStyle={isCustomStyle}
				popperAnchorOrigin={popperAnchorOrigin}
				popperTransformOrigin={popperTransformOrigin}
				popperAnchorPosition={popperAnchorPosition}
				{...props}
			>
				<Box className='calender-control-area'>
					<Box className='date-range-header' id='mainCylceDiv'>
						<Typography>Set Dates</Typography>
						{isCycleVisible && (
							<CycleDropdown
								allCycleDetails={allCycleDetails}
								currentCycleId={currentCycleId}
								currentSelectedCycleYear={currentSelectedCycleYear}
								cycleDuration={cycleDuration}
								handleCycleChange={handleCycleChange}
								selectedCycleDetails={selectedCycleDetails}
								currentCycleYear={currentCycleYear}
								isCurrectCycle={isCurrectCycle}
							/>
						)}
					</Box>
					{isEndOfMonthVisible && (
						<ToolbarComponent
							durationCycleDetailForRange={durationCycleDetailForRange}
							onChange={onChange}
							maximumDate={selectedMaxDate}
						/>
					)}
					<DateRangePicker
						numberOfCalendars={Enums.TWO}
						selectionType='range' // single or range
						singleDateRange
						initialFromValue
						minimumDate={moment(new Date(selectedMinDate))}
						maximumDate={moment(new Date(selectedMaxDate))}
						value={selectedDateRange}
						onSelect={handleSelect}
					/>
					<Box className='calender-footer-bar'>
						<Typography>{bottomChildComponent}</Typography>
					</Box>
				</Box>
			</OKRPopover>
		</>
	);
}
