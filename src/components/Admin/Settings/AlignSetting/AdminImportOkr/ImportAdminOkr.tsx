import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Collapse, Tab, Tabs, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';

export const ImportAdminOkr: React.FC<any> = (props) => {
	const { t } = useTranslation();

	function a11yMainProps(index: number) {
		return {
			id: `gen-okr-tabpanel-${index}`,
			'aria-controls': `gen-okr-tabpanel-${index}`,
		};
	}

	return (
		<>
			<Box className='drawer-input-field'>
				<Tabs
					className='okr-tabs drawer-tabs copy-okr-tab'
					//value={mainTabSelected}
					//onChange={handleMainTabChange}
					aria-label='Copy Tabs'
				>
					<Tab label={t('copyOKRs')} value={0} {...a11yMainProps(0)} />
				</Tabs>
			</Box>
			<Box className='drawer-tabs-panel default-copy-obj-drawer'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-form-fields'>
						<Box className='drawer-blue-bg-full'>Test</Box>
					</Box>
				</form>
			</Box>
		</>
	);
};
