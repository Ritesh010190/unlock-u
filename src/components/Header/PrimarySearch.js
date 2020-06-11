import React from 'react';
import { IconButton } from '@material-ui/core';
import { ReactComponent as SearchIcon } from '../../images/search-icon.svg';
import GlobalSearch from '../Common/GlobalSearch';

export default function PrimarySearch(props) {
	return (
		<div className='primary-search-field' style={{ display: 'flex' }}>
			<IconButton type='button' aria-label='Search Employee'>
				<SearchIcon />
			</IconButton>
			<GlobalSearch {...props} />
		</div>
	);
}
