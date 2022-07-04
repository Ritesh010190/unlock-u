import React, { useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRPopover } from './OKRPopover';
import { OKRButton } from '../Common/OKRButton';
import DateRangePicker from 'react-daterange-picker';
import { CycleDropdown } from './CycleDropdown';
import 'react-daterange-picker/dist/css/react-calendar.css';

export default function ReactDateRangePicker(props) {
	const { isCustomStyle, popperAnchorOrigin, popperTransformOrigin, popperAnchorPosition } = props;
	const [calenderAnchorEl, setCalenderAnchorEl] = useState(null);
	const [openCalender, setOpenCalender] = useState(false);
	const handleCalenderToggle = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setCalenderAnchorEl(e.currentTarget);
		setOpenCalender((prev) => !prev);
	};
	const [value, setValue] = useState();

	const handleSelect = (range) => {
		setValue(range);
	};
	return (
		<>
			<input type='text' className='form-control' value={value} onClick={handleCalenderToggle} />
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
						<CycleDropdown />
					</Box>
					<Box className='calender-toolbar'>
						<OKRButton text='End of Jul, 2022' />
						<OKRButton text='End of Aug, 2022' />
						<OKRButton text='End of Sep, 2022' />
					</Box>
					<DateRangePicker
						numberOfCalendars={2}
						selectionType='range'
						singleDateRange
						initialFromValue
						minimumDate={new Date()}
						value={value}
						onSelect={handleSelect}
					/>
				</Box>
			</OKRPopover>
		</>
	);
}
