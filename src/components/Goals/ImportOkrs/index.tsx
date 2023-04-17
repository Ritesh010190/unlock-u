import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs } from '@material-ui/core';
import { ImportOkrTabs, ImportOkrTabPanel } from './ImportOkrTabs';
import { OkrLibrary } from './OkrLibrary';
import { MyOkrs } from './MyOkrs';
import { PeopleSearch } from './PeopleSearch';
import { GenerateOKRs } from './GenerateOKRs';

export const ImportOKR: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const { okrKrSelectionData, tabSelected, setTabSelected, setModalProps, modalProps } = props;

	const handleTabChange = (event: any, newValue: any) => {
		if (Object.keys(okrKrSelectionData).length > 0) {
			setModalProps({
				...modalProps,
				open: true,
				message: t('unSavedImportAlert'),
				type: 'import',
				openType: 'tab',
				tabToOpen: newValue,
			});
			setTabSelected(tabSelected);
		} else {
			setTabSelected(newValue);
		}
	};
	const [mainTabSelected, setMainTabSelected] = useState<Number>(0);
	const handleMainTabChange = (event: any, newValue: Number) => {
		setMainTabSelected(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `gen-okr-tabpanel-${index}`,
			'aria-controls': `gen-okr-tabpanel-${index}`,
		};
	}
	return (
		<>
			<Tabs
				className='okr-tabs drawer-tabs'
				value={mainTabSelected}
				onChange={handleMainTabChange}
				aria-label='Copy Tabs'
			>
				<Tab label={t('Generate OKRs')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel generate-okr-tabpanel'>
				<ImportOkrTabs t={t} tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
				<Box className='import-okr-tabpanel'>
					<ImportOkrTabPanel value={tabSelected} index={0} className='generate-tab'>
						<GenerateOKRs {...props} />
					</ImportOkrTabPanel>
					<ImportOkrTabPanel value={tabSelected} index={1} className='my-okrs-tab'>
						<MyOkrs {...props} t={t} />
					</ImportOkrTabPanel>
					<ImportOkrTabPanel value={tabSelected} index={2} className='people-search-tab'>
						<PeopleSearch t={t} {...props} modalProps={modalProps} setModalProps={setModalProps} />
					</ImportOkrTabPanel>
					<ImportOkrTabPanel value={tabSelected} index={3} className='okr-library-tab'>
						<OkrLibrary {...props} t={t} />
					</ImportOkrTabPanel>
				</Box>
			</Box>
		</>
	);
};
