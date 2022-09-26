import React from 'react';
import NumberFormat from 'react-number-format';

export const NumberFormatComponent = (props: any) => {
	const { inputRef, onChange, ...other } = props;
	const handleValue = (values: any, value: any) => {
		if (value === '0' || value === '') {
			return value;
		} else {
			return values.floatValue;
		}
	};
	return (
		<NumberFormat
			{...other}
			getInputRef={inputRef}
			decimalScale={0}
			onValueChange={(values) => {
				onChange({
					target: {
						name: props.name,
						value: handleValue(values, values.value),
					},
				});
			}}
			thousandSeparator
			isNumericString
			allowNegative={false}
			allowLeadingZeros={true}
		/>
	);
};
