import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs } from '@material-ui/core';
import { GenerateOkrHead } from './GenerateOkrHead';
import { GenerateKrList } from './GenerateKrList';

export const GenerateKr: React.FC<any> = (props) => {
	const { t } = useTranslation();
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
				<Tab label={t('keyResultTab')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel generate-okr-tabpanel'>
				<Box className='import-okr-tabpanel'>
					<GenerateOkrHead {...props} />
					<GenerateKrList {...props} />
				</Box>
			</Box>
		</>
	);
};
