import React, { Fragment, useState } from 'react';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ExcludeManageUser } from './ExcludeManageUser';

export const ExcludeUserDrawer: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `competency-tabpanel-${index}`,
			'aria-controls': `competency-tabpanel-${index}`,
		};
	}
	return (
		<Fragment>
			<Tabs className='okr-tabs drawer-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
				<Tab label={t('manageUserLabel')} value={0} {...a11yProps(0)} />
				{/* <Tab label={t('UsersBulkUploadLabel')} value={1} {...a11yProps(1)} /> */}
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{tabSelected === 0 && (
						<Box className='exclude-mng-user'>
							<ExcludeManageUser {...props} />
						</Box>
					)}
				</form>
			</Box>
		</Fragment>
	);
};
