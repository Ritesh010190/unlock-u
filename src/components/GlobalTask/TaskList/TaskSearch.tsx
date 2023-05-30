import React from 'react';
import { Box, InputAdornment, TextField } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { SearchIcon } from '../../../config/svg/CommonSvg';

export const TaskSearch: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='user-search'>
			<TextField
				className='search-text-field'
				id='user-src-field'
				placeholder={t('searchPeople')}
				fullWidth
				InputProps={{
					startAdornment: (
						<InputAdornment position='start'>
							<SearchIcon />
						</InputAdornment>
					),
				}}
			/>
		</Box>
	);
};
