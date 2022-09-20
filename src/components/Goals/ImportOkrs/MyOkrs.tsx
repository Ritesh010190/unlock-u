import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';

export const MyOkrs: React.FC<any> = (props) => {
	const { t } = props;
	return (
		<Box className='drawer-form-fields'>
			<Box className='drawer-input-field'>
			    <Box className='src-okr-head'>
				   <SearchField />
				</Box>
			</Box>
		</Box>
	);
};
