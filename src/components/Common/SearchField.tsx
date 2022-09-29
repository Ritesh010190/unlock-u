import React, { useCallback, useState } from 'react';
import { Box, InputAdornment, TextField } from '@material-ui/core';
import { LinkDeleteIcon, SearchIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import _ from 'lodash';

export const SearchField: React.FC<any> = (props) => {
	const {performSearch, currentCycleSelection} = props;
	const { t } = useTranslation();
	const [searchOkr, setSearchOkr] = useState('');
	const [searchValue, setSearchValue] = useState<string>('');
	
	const _handleSearch = async (query: any, currentCycleSelection: any) => {
		if (query.trim().length >= 3 || query.trim() === '') {
			setSearchValue(query.trim());
			performSearch(query.trim(), currentCycleSelection);
		}
	};
	const delayedQuery = useCallback(
		_.debounce((q, currentCycleSelection) => _handleSearch(q, currentCycleSelection), 500),
		[]
	);
	const handleInputThrottled = (value: any, currentCycleSelection: any) => {
		setSearchValue(value);
		delayedQuery(value, currentCycleSelection);
	};
	return (
		<Box className='search-action-field'>
			<TextField
				className='src-field'
				id='src-field-okr'
				placeholder={t('searchOkrs')}
				fullWidth
				onChange={(e) => handleInputThrottled(e.target.value, currentCycleSelection)}
				value={searchValue}
				InputProps={{
					startAdornment: (
						<InputAdornment position='start' className='src-icon'>
							<SearchIcon />
						</InputAdornment>
					),
					endAdornment: (
						<>
							{Boolean(searchValue) && searchValue.trim() && (
								<InputAdornment
									position='start'
									onClick={(e) => {
										setSearchValue('');
										performSearch('', currentCycleSelection);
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
