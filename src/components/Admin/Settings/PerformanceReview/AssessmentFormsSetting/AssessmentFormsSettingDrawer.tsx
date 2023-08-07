import React, { Fragment, useState } from 'react';
import { Box, Grid, Switch, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { FormSelectPopper } from './FormSelectPopper';
import { NoRecord } from '../../../CommonComponent/NoRecord';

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
						<Box className=' drawer-input-field'>
							<FormSelectPopper {...props} />
						</Box>
						<Box className='drawer-blue-bg-full'>
							<Box className='form-setting-parameter'>
								<Box className='score-status-field'>
									<Grid component='label' container>
										<Grid item>
											<Box>
												<Switch
													id='performanceScore'
													name='performanceScore'
													//disabled={customScaleType === 'View' ? true : false}
													//checked={customScaleDetails?.isScaleActive || false}
													//onChange={handleScaleActiveToggleClick}
													inputProps={{ 'aria-label': 'controlled' }}
												/>
											</Box>
										</Grid>
										<Grid item>{t('Performance score calculation with weightage')}</Grid>
									</Grid>
								</Box>
							</Box>
						</Box>
						<NoRecord {...props} noRecordMessage={t('assessmentFormHead1')} subHead={t('assessmentFormSubHead')} />
					</form>
				</Box>
			</>
		</Fragment>
	);
};
