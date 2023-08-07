import React, { Fragment, useState } from 'react';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { FormSelectPopper } from './FormSelectPopper';

export const AssessmentFormsSettingDrawer: React.FC<any> = (props: any) => {
	const { assessmentSettingTabSelected, setAssessmentSettingTabSelected } = props;
	const { t } = useTranslation();
	const handleTabChange = (event: any, newValue: Number) => {
		setAssessmentSettingTabSelected({ activeTab: newValue });
	};
	function a11yProps(index: number) {
		return {
			id: `assessment-tabpanel-${index}`,
			'aria-controls': `assessment-tabpanel-${index}`,
		};
	}

	return (
		<Fragment>
			<>
				<Tabs className='okr-tabs drawer-tabs' value={0} onChange={handleTabChange} aria-label='Admin Tabs'>
					<Tab label={t('settingsLabel')} value={0} {...a11yProps(0)} />
				</Tabs>
				<Box className='drawer-tabs-panel'>
					<form className='drawer-form-fields' noValidate autoComplete='off'>
						<FormSelectPopper {...props} />
					</form>
				</Box>
			</>
		</Fragment>
	);
};
