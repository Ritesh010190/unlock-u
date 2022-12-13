import React, { Fragment, useState } from 'react';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AssessmentManageForm } from './AssessmentManageForm';
import { AssessmentAddForm } from './AssessmentAddForm';

export const AssessmentFormsDrawer: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `assessment-tabpanel-${index}`,
			'aria-controls': `assessment-tabpanel-${index}`,
		};
	}
	return (
		<Fragment>
			<Tabs className='okr-tabs drawer-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
				<Tab label={t('manageForms')} value={0} {...a11yProps(0)} />
				<Tab label={t('addForms')} value={1} {...a11yProps(1)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{tabSelected === 0 && (
						<>
							<AssessmentManageForm {...props} />
						</>
					)}
					{tabSelected === 1 && (
						<>
							<AssessmentAddForm {...props} />
						</>
					)}
				</form>
			</Box>
		</Fragment>
	);
};
