import React from 'react';
import { InputBase, IconButton } from '@material-ui/core';
import { ReactComponent as SearchIcon } from '../../images/search-icon.svg';

export default function PrimarySearch() {
    return (
        <div className="primary-search-field">
            <IconButton type="button" aria-label="Search Employee">
                <SearchIcon />
            </IconButton>
            <InputBase
                placeholder="Search Employee(s)"
                inputProps={{ 'aria-label': 'search' }}
            />
        </div>
    );
}
