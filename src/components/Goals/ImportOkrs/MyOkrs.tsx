import React from 'react';
import { Box } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';

export const MyOkrs: React.FC<any> = (props) => {
	const { t } = props;
	return (
		<Box className='drawer-form-fields'>
			<Box className='drawer-input-field'>
				<Box className='src-okr-head'>
					<SearchField />
					<CycleDropdownQuickLinks />
				</Box>
			</Box>
		</Box>
	);
};
