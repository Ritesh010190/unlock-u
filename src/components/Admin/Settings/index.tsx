import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { PerformanceReview } from './PerformanceReview';
import { RecognizeSettings } from './Recognize/RecognizeSettings';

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
	} = props;
	const { t } = useTranslation();
	return (
		<>
			<PerformanceReview
				{...props}
				settingDropdownSelected={settingDropdownSelected}
				setSettingDropdownSelected={setSettingDropdownSelected}
				setOpenAssessmentForm={setOpenAssessmentForm}
				openAssessmentForm={openAssessmentForm}
				setAssessmentTabSelected={setAssessmentTabSelected}
				assessmentTabSelected={assessmentTabSelected}
			/>
			<RecognizeSettings
				{...props}
				setOpenRecognizeDrawer={setOpenRecognizeDrawer}
				openRecognizeDrawer={openRecognizeDrawer}
			/>
		</>
	);
};
