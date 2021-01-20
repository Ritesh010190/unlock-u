import React from 'react';
import { TextField } from '@material-ui/core';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { getLocalStorageItem } from '../../services/StorageService';
import { CalenderIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';

export default function DatePicker(props) {
	const { value, handleDateChange, name, minDate, maxDate, error, helperText, format } = props;
	const { t } = useTranslation();
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || 0;
	const TextFieldComponent = (props) => {
		return <TextField {...props} inputProps={{ readOnly: true }} />;
	};
	return (
		<MuiPickersUtilsProvider utils={DateFnsUtils}>
			<KeyboardDatePicker
				disablePast
				disableToolbar
				autoOk
				variant='inline'
				format={format}
				id='end-date'
				label={t('commonDueDate')}
				value={value ? value : null}
				onChange={(e) => handleDateChange(e, name)}
				keyboardIcon={<CalenderIcon />}
				KeyboardButtonProps={{
					'aria-label': t('CommonChangeDate'),
				}}
				minDate={minDate ? minDate : new Date()}
				maxDate={maxDate ? maxDate : new Date(cycleEndDate)}
				error={error}
				helperText={helperText}
				TextFieldComponent={TextFieldComponent}
			/>
		</MuiPickersUtilsProvider>
	);
}
