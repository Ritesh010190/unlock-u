import React from 'react';
import NumberFormat from 'react-number-format';

export const NumberFormatComponent = (props: any) => {
	const { inputRef, onChange, ...other } = props;
	const handleValue = (value: any) => {
		const regexp = /^[0-9\b]+$/;
		if (value === '' || regexp.test(value)) {
			return value;
		}
		return props.value;
	};
	return (
		<NumberFormat
			{...other}
			getInputRef={inputRef}
			onValueChange={(values) => {
				onChange({
					target: {
						name: props.name,
						value: handleValue(values.value),
					},
				});
			}}
			thousandSeparator
			isNumericString
		/>
	);
};
