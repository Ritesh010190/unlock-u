import * as React from 'react';
import { Box, TextField } from '@material-ui/core';
import { OKRTextFieldProps } from './dataTypes';

export const OKRTextField: React.FC<OKRTextFieldProps> = (props) => {
	const { label, variant, customClass, textColor } = props;
	console.log(textColor);

	return (
		<React.Fragment>
			<Box className={`${customClass}`}>
				<TextField label={label || 'My Custom Label'} variant={variant || 'standard'} />
			</Box>
		</React.Fragment>
	);
};
