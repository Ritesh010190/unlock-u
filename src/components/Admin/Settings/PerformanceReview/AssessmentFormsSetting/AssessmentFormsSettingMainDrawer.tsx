import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, Grid, Popper, Switch, Tab, Tabs, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { FormSelectPopper } from './FormSelectPopper';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import { PointIcon, ReportsTooltipIcon, WeightageIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { AssessmentFormsSettingDrawer } from './AssessmentFormsSettingDrawer';
import { set } from 'lodash';

export const AssessmentFormsSettingMainDrawer: React.FC<any> = (props: any) => {
	const {
		openAssessmentSettingForm,
		setOpenAssessmentSettingForm,
		assessmentSettingTabSelected,
		setAssessmentSettingTabSelected,
		loader,
		assessmentFormSetting,
		setAssessmentFormSetting,
		setIsPerformanceFormEdited
	} = props;
	const { t } = useTranslation();
	const [formObjectData, setFormObjectData] = useState<any>({
		ratingFormId: 0,
		ratingFormName: '',
		ratingFormSectionResponse: [],
	});
	const [toggleClick, setToggleClick] = useState<boolean>(false);
	const [errorMsg, setErrorMsg] = useState<boolean>(false);


	useEffect(() => {
		if (
			assessmentFormSetting &&
			assessmentFormSetting[openAssessmentSettingForm.data.performanceRoleId] &&
			assessmentFormSetting[openAssessmentSettingForm.data.performanceRoleId][openAssessmentSettingForm.type]
		) {
			let copyObj = Object.assign(
				{},
				assessmentFormSetting[openAssessmentSettingForm.data.performanceRoleId][openAssessmentSettingForm.type]
			);
			setFormObjectData({ ...formObjectData, ...copyObj });
			setToggleClick(copyObj.isScoreCalculatedWithWeightage);
		}
	}, []);

	const handleDrawerAssessmentClose = (event: any, type: string) => {
		if (type === 'save') {
			setIsPerformanceFormEdited(true)
						let weightage = 0;
		formObjectData.ratingFormSectionResponse.forEach((element: any) => {
			weightage = weightage + element.weightagePercentage;

		});
		if(weightage !== 100){
			setErrorMsg(true);
			return false;
		}			let roleId = openAssessmentSettingForm.data.performanceRoleId;
			let roleName = openAssessmentSettingForm.data.performanceRoleName;
			let selectionType = openAssessmentSettingForm.type;
			let dataToSet: any = {};
			let assessmentFormSettingCopy = Object.assign({}, assessmentFormSetting);
			if (assessmentFormSettingCopy[openAssessmentSettingForm.data.performanceRoleId]) {
				dataToSet = Object.assign({}, assessmentFormSettingCopy[openAssessmentSettingForm.data.performanceRoleId]);
			}
			dataToSet[selectionType] = {
				performanceRoleLinkedFormId: 0,
				performanceRoleId: openAssessmentSettingForm.data.performanceRoleId,
				ratingFormId: formObjectData.ratingFormId,
				assessmentType: selectionType,
				ratingFormName: formObjectData.ratingFormName,
				totalSectionsCount: formObjectData.totalSectionsCount,
				totalQuestionsCount: formObjectData.totalQuestionsCount,
				isScoreCalculatedWithWeightage: toggleClick,
				ratingFormSectionResponse: formObjectData.ratingFormSectionResponse.map(
					(item: any) => {
						return {
							ratingFormSectionId: item.ratingFormSectionId,
							weightagePercentage: item.weightagePercentage,
							name: item.name,
						};
					}
				),
			};
			assessmentFormSettingCopy[openAssessmentSettingForm.data.performanceRoleId] = dataToSet;
			setAssessmentFormSetting(assessmentFormSettingCopy);
			setOpenAssessmentSettingForm({ open: false });
		} else {
			setOpenAssessmentSettingForm({ open: false });
		}
	};
	return (
		<MainDrawer
			open={openAssessmentSettingForm?.open}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('assessmentFormLevel')}
			//loader={ratingFormLoader}
			children={
				<Box className='drawer-inner-content'>
					<AssessmentFormsSettingDrawer
						{...props}
						assessmentSettingTabSelected={assessmentSettingTabSelected}
						setAssessmentSettingTabSelected={setAssessmentSettingTabSelected}
						openAssessmentSettingForm={openAssessmentSettingForm}
						formObjectData={formObjectData}
						setFormObjectData={setFormObjectData}
						toggleClick={toggleClick}
						setToggleClick={setToggleClick}
						errorMsg={errorMsg} 
			setErrorMsg={setErrorMsg}
					/>
				</Box>
			}
			saveButtonText={t('Done')}
			rightCloseBtn={false}
			isSaveDraft={false}
			isSaveButtonDisabled={loader}
			isDraftButtonDisabled={loader}
			handleDrawerClose={(event: any) => handleDrawerAssessmentClose(event, 'close')}
			handleSaveClick={(event: any) => handleDrawerAssessmentClose(event, 'save')}
			handleCancelClick={(event: any) => handleDrawerAssessmentClose(event, 'cancel')}
			
		/>
	);
};
