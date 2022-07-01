import React, { useState } from 'react';
import DateRangePicker from 'react-daterange-picker';
import 'react-daterange-picker/dist/css/react-calendar.css';

const ReactDateRangePicker = () => {
	const [value, setValue] = useState();

	const handleSelect = (range) => {
		setValue(range);
	};

	return (
		<div>
			<input type='text' className='form-control' value={value} />
			<DateRangePicker
				numberOfCalendars={2}
				selectionType='range'
				singleDateRange
				initialFromValue
				minimumDate={new Date()}
				value={value}
				onSelect={handleSelect}
			/>
		</div>
	);
};

export default ReactDateRangePicker;
