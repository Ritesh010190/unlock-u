import React, { Fragment, useState } from 'react';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { PerformanceReview } from './PerformanceReview';
import { RecognizeSettings } from './Recognize/RecognizeSettings';
import PropTypes from 'prop-types';
import { CoreValuesIcon, PerformReviewRolesIcon } from '../../../config/svg/CommonSvgIcon';
import { updateCurrenTabSelection } from '../../../action/adminSettings';
import { useDispatch, useSelector } from 'react-redux';
import { checkSupportPermissionType } from '../../../config/utils';
import { supportModulePerform } from '../AdminConstant';
import { StrategicObjectiveSetting } from './StrategicObjective';
import { AlignSetting } from './AlignSetting';
import { EngageSetting } from './EngageSetting';

export const SettingsTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`settings-tab-${index}`}
			aria-labelledby={`settings-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

SettingsTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `settings-tabpanel-${index}`,
		'aria-controls': `settings-tabpanel-${index}`,
	};
}

export const Settings: React.FC<any> = (props: any) => {
	const {
		settingDropdownSelected,
		setSettingDropdownSelected,
		setOpenAssessmentForm,
		openAssessmentForm,
		setAssessmentTabSelected,
		assessmentTabSelected,
		setOpenRecognizeDrawer,
		openRecognizeDrawer,
		defaultOkrOpen,
		setDefaultOkrOpen,
		handleClickDefaultOkr,
		openImportOkr,
		setOpenImportOkr,
	} = props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(checkSupportPermissionType(supportModulePerform) ? 0 : 1);
	const dispatch = useDispatch();
	const { currentSettingTab } = useSelector((state: any) => state.commonReducer);

	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
		dispatch(updateCurrenTabSelection(newValue === 1 ? 'recognize' : 'performReview'));
	};
	return (
		<Box className='settings-page-area'>
			{/* {!settingDropdownSelected?.open && (
				<Tabs
					className='okr-tab-button settings-grey-tab'
					value={tabSelected}
					onChange={handleTabChange}
					aria-label='Admin Tabs'
				>
					{checkSupportPermissionType(supportModulePerform) ? (
						<Tab label={t('performReviewLevel')} value={0} {...a11yProps(0)} />
					) : (
						<></>
					)}
					<Tab label={t('recognition')} value={1} {...a11yProps(1)} />
				</Tabs>
			)} */}
			<Box className='settings-tab-panel-wrap'>
				{currentSettingTab === 'strategicObj' ? <StrategicObjectiveSetting {...props} /> : <></>}
				{currentSettingTab === 'align' ? (
					<AlignSetting
						{...props}
						tabSelected={tabSelected}
						handleTabChange={handleTabChange}
						defaultOkrOpen={defaultOkrOpen}
						setDefaultOkrOpen={setDefaultOkrOpen}
						a11yProps={a11yProps}
						setTabSelected={setTabSelected}
						handleClickDefaultOkr={handleClickDefaultOkr}
						openImportOkr={openImportOkr}
						setOpenImportOkr={setOpenImportOkr}
					/>
				) : (
					<></>
				)}
				{currentSettingTab === 'engage' ? <EngageSetting {...props} /> : <></>}

				{checkSupportPermissionType(supportModulePerform) ? (
					currentSettingTab === 'performReview' ? (
						<PerformanceReview
							{...props}
							settingDropdownSelected={settingDropdownSelected}
							setSettingDropdownSelected={setSettingDropdownSelected}
							setOpenAssessmentForm={setOpenAssessmentForm}
							openAssessmentForm={openAssessmentForm}
							setAssessmentTabSelected={setAssessmentTabSelected}
							assessmentTabSelected={assessmentTabSelected}
							tabSelected={tabSelected}
						/>
					) : (
						<></>
					)
				) : (
					<></>
				)}
				{currentSettingTab === 'recognition' ? (
					<RecognizeSettings
						{...props}
						setOpenRecognizeDrawer={setOpenRecognizeDrawer}
						openRecognizeDrawer={openRecognizeDrawer}
					/>
				) : (
					<></>
				)}
			</Box>
		</Box>
	);
};
