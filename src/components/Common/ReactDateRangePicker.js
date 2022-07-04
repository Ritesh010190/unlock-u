import React, { Fragment, useEffect, useState } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import DateRangePicker from 'react-daterange-picker';
import { CycleDropdown } from './CycleDropdown';
import 'react-daterange-picker/dist/css/react-calendar.css';
import moment from 'moment';
import { formatDate } from '../../config/utils';
import { OKRPopover } from './OKRPopover';

export default function ReactDateRangePicker(props) {
	const {
		isCustomStyle,
		popperAnchorOrigin,
		popperTransformOrigin,
		popperAnchorPosition,
		currentCycle = <></>, // This will be used to show current cycle details
		bottomChildComponent = <></>, // This will be used to show any custom component in date range bottom part
		handleDateSelection,
		durationCycleDetail,
		minimumDate,
		maximumDate,
		satertDateValue,
		endDateValue,
		allCycleDetails,
	} = props;
	const [selectedDateRange, setSelectedDateRange] = useState(
		moment().range(new Date(satertDateValue), new Date(endDateValue))
	);
	const [selectedMinDate, setSelectedMinDate] = useState(minimumDate);
	const [selectedMaxDate, setSelectedMaxDate] = useState(maximumDate);
	const [calenderAnchorEl, setCalenderAnchorEl] = useState(null);
	const [openCalender, setOpenCalender] = useState(false);

	useEffect(() => {
		minimumDate && setSelectedMinDate(minimumDate);
	}, [minimumDate]);

	useEffect(() => {
		maximumDate && setSelectedMaxDate(maximumDate);
	}, [maximumDate]);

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
		setSelectedDateRange(range);
		handleDateSelection(range);
		setOpenCalender(false);
	};
	/**
	 * @function onChange - This is used to handle end of month date selection
	 * @param {Date} maxDateRange - This will contain user selected end of month date
	 */
	const onChange = (maxDateRange) => {
		// setSelectedMaxDate(maxDateRange);
		setSelectedDateRange(moment().range(new Date(selectedDateRange.start._d), new Date(maxDateRange)));
		setOpenCalender(false);
	};

	const handleCycleChange = (id, quarterData, year) => {
		console.log(id, quarterData, year);
	};

	const ToolbarComponent = (props) => {
		return Boolean(durationCycleDetail) && durationCycleDetail.length ? (
			<Box className='calender-toolbar' {...props}>
				{durationCycleDetail.map((item, index) =>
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
						<CycleDropdown allCycleDetails={allCycleDetails} handleCycleChange={handleCycleChange} />
					</Box>
					<Box className='calender-toolbar'>
						<ToolbarComponent />
					</Box>
					<DateRangePicker
						numberOfCalendars={2}
						selectionType='range'
						singleDateRange
						initialFromValue
						minimumDate={moment(new Date(selectedMinDate))}
						maximumDate={moment(new Date(selectedMaxDate))}
						value={selectedDateRange}
						onSelect={handleSelect}
					/>
					<Box className='calender-toolbar'>{bottomChildComponent}</Box>
				</Box>
			</OKRPopover>
		</>
	);
}
