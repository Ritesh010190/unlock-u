import React, { useState } from 'react';
import { Box, InputAdornment, TextField } from '@material-ui/core';
import { LinkDeleteIcon, SearchIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';

export const SearchField: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [searchOkr, setSearchOkr] = useState('');
	const handleSearchOkrChange = (e: any) => {
		const { value } = e.target;
		e.preventDefault();
		e.stopPropagation();
		setSearchOkr(value);
	};
	return (
		<Box className='search-action-field'>
			<TextField
				className='src-field'
				id='src-field-okr'
				placeholder={t('searchOkrs')}
				fullWidth
				onChange={(e) => handleSearchOkrChange(e)}
				value={searchOkr}
				InputProps={{
					startAdornment: (
						<InputAdornment position='start' className='src-icon'>
							<SearchIcon />
						</InputAdornment>
					),
					endAdornment: (
						<>
							{Boolean(searchOkr) && searchOkr.trim() && (
								<InputAdornment
									position='start'
									onClick={(e) => {
										setSearchOkr('');
									}}
									className='delete-icon'
								>
									<LinkDeleteIcon />
								</InputAdornment>
							)}
						</>
					),
				}}
			/>
		</Box>
	);
};
