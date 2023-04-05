import React, { Fragment, useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SearchSoTabPanel, SearchSoTabs } from './SearchSOTabs';
import { SearchSOMyOkr } from './SearchSOMyOkr';
import { SearchSOPeopleOkr } from './SearchSOPeopleOkr';

export const SearchSO: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const { searchSoTabSelected, setSearchSoTabSelected } = props;

	const handleTabChange = (event: any, newValue: any) => {
		setSearchSoTabSelected(newValue);
	};
	const getLinkedKeyResultCount = (list: any) => {
		let selectedKRCount = 10;
		console.log(list);
		return selectedKRCount;
	};

	return (
		<Box className='search-so-tab'>
			<SearchSoTabs t={t} tabSelected={searchSoTabSelected} handleTabChange={handleTabChange} {...props} />
			<Box className='drawer-tabs-panel import-okr-tabpanel'>
				<SearchSoTabPanel value={searchSoTabSelected} index={0} className='my-okrs-tab'>
					<SearchSOMyOkr {...props} getLinkedKeyResultCount={getLinkedKeyResultCount} />
				</SearchSoTabPanel>
				<SearchSoTabPanel value={searchSoTabSelected} index={1} className='people-search-tab'>
					<SearchSOPeopleOkr {...props} getLinkedKeyResultCount={getLinkedKeyResultCount} />
				</SearchSoTabPanel>
			</Box>
		</Box>
	);
};
