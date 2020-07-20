import React from 'react';
import { TextField } from '@material-ui/core';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';

export default function DatePicker(props) {
	const { value, handleDateChange, name, minDate, maxDate, error, helperText, format } = props;
	const TextFieldComponent = (props) => {
		return <TextField {...props} disable='true' />
	}
	return (
		<MuiPickersUtilsProvider utils={DateFnsUtils}>
			<KeyboardDatePicker
				disablePast
				disableToolbar
				autoOk
				variant='inline'
				format={format}
				id='end-date'
				label='Due Date'
				value={value ? value : null}
				onChange={(e) => handleDateChange(e, name)}
				KeyboardButtonProps={{
					'aria-label': 'change date',
				}}
				minDate={minDate ? minDate : new Date()}
				maxDate={maxDate ? maxDate : new Date('09/30/2020')}
				error={error}
				helperText={helperText}
				TextFieldComponent={TextFieldComponent}
			/>
		</MuiPickersUtilsProvider>
	);
}
