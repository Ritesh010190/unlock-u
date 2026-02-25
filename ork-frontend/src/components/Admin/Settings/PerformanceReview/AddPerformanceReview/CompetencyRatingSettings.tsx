import React from 'react';
import { Box, List, ListItem, Tab, Tabs, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import {
	ChangeTemplateIcon,
	CoreValuesIcon,
	PerformReviewRolesIcon,
	TemplateIcon,
} from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { Visibility } from '../../../../../config/svg/ProfileSvg';
import { useDispatch, useSelector } from 'react-redux';
import { updateCompetencyRatingSettingTabValue } from '../../../../../action/adminSettings';
import { Enums } from '../../../../../config/enums';

export const CompetencyTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;
	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`competency-tab-${index}`}
			aria-labelledby={value === index ? `competency-tab-${index}` : undefined}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

CompetencyTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `competency-tabpanel-${index}`,
		'aria-controls': `competency-tabpanel-${index}`,
	};
}

export const CompetencyRatingSettings: React.FC<any> = (props: any) => {
	const {
		// performanceFormData,
		performanceReviewRoleList,
		// performanceReviewRoleError,
		performanceReviewCoreValueList,
		// performanceReviewCoreValueError,
		selectedTemplateDetails,
		selectedCoreValueTemplateDetails,
		handlePerformanceReviewRoleTemplate,
		handlePerformanceCoreValueTemplate,
		handlePreviewRatingFormClick,
		// handlePerformNoTemplateClick,
		// setSelectedCoreValueTemplateDetails,
		// setSelectedTemplateDetails,
		type,
		editableDetails,
	} = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { competencyRatingSettingTabValue } = useSelector((state: any) => state?.adminSettingReducer);

	// const [tabSelected, setTabSelected] = useState<Number>(competencyRatingSettingTabValue);

	const handleTabChange = (event: any, newValue: Number) => {
		// if (newValue === 0) {
		// 	setSelectedCoreValueTemplateDetails([]);
		// } else if (newValue === 1) {
		// 	setSelectedTemplateDetails([]);
		// }
		dispatch(updateCompetencyRatingSettingTabValue(newValue));
		// setTabSelected(newValue);
	};

	const checkSelectedTemplate = (type: string, record: any, returnType: string) => {
		if (returnType === 'check') {
			if (type === 'role') {
				const data =
					selectedTemplateDetails && selectedTemplateDetails.length > 0
						? selectedTemplateDetails.find(
								(item: any) => item.performanceRoleId === record.performanceRoleId && item?.ratingFormDetails
						  )
						: null;
				return data ? true : false;
			} else if (type === 'core') {
				const data =
					selectedCoreValueTemplateDetails && selectedCoreValueTemplateDetails.length > 0
						? selectedCoreValueTemplateDetails.find(
								(item: any) => item.performanceRoleId === record.performanceRoleId && item?.ratingFormDetails
						  )
						: null;
				return data ? true : false;
			} else {
				return false;
			}
		} else if (returnType === 'data') {
			if (type === 'role') {
				const roleData =
					selectedTemplateDetails && selectedTemplateDetails.length > 0
						? selectedTemplateDetails.find(
								(roleItem: any) =>
									roleItem.performanceRoleId === record.performanceRoleId && roleItem?.ratingFormDetails
						  )
						: null;
				return roleData || {};
			} else if (type === 'core') {
				const coreData =
					selectedCoreValueTemplateDetails && selectedCoreValueTemplateDetails.length > 0
						? selectedCoreValueTemplateDetails.find(
								(coreItem: any) =>
									coreItem.performanceRoleId === record.performanceRoleId && coreItem?.ratingFormDetails
						  )
						: null;
				return coreData || {};
			}
		}
	};

	return (
		<Box className='competency-rating'>
			<Tabs
				className='okr-tab-button'
				value={competencyRatingSettingTabValue}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab
					icon={<PerformReviewRolesIcon />}
					disabled={type === 'View' || (type === 'Edit' && editableDetails?.status === Enums.TWO) ? true : false}
					label={t('gradeLabel')}
					value={0}
					{...a11yProps(0)}
				/>
				<Tab
					icon={<CoreValuesIcon />}
					disabled={type === 'View' || (type === 'Edit' && editableDetails?.status === Enums.TWO) ? true : false}
					label={t('coreValues')}
					value={1}
					{...a11yProps(1)}
				/>
			</Tabs>
			<Box className='settings-tab-panel-wrap'>
				<CompetencyTabPanel value={competencyRatingSettingTabValue} index={0}>
					<Box className='perform-review-role-listing'>
						{Boolean(performanceReviewRoleList) &&
						performanceReviewRoleList?.entityList &&
						performanceReviewRoleList?.entityList.length > 0 ? (
							performanceReviewRoleList?.entityList.map((record: any) => (
								<Box className='perform-role-item' key={`performance_role_${record.performanceRoleId}`}>
									<List disablePadding>
										<ListItem className='col-1'>
											<Box>
												<Typography>{record?.performanceRoleName || ''}</Typography>
												<Typography variant='h6'>{t('roleLabel')}</Typography>
											</Box>
										</ListItem>
										<ListItem className='col-2'>
											{selectedTemplateDetails && checkSelectedTemplate('role', record, 'check') ? (
												<>
													<Box className='rating-form-name'>
														<Typography>
															{checkSelectedTemplate('role', record, 'data')?.ratingFormDetails?.name || ''}
														</Typography>
														<Typography variant='h6'>Rating Form</Typography>
													</Box>
													<Box className='action-btn-wrap'>
														<OKRButton
															className='action-btn'
															icon={<Visibility />}
															title={t('preview')}
															handleClick={(e: any) =>
																handlePreviewRatingFormClick(e, checkSelectedTemplate('role', record, 'data'))
															}
														/>
														<OKRButton
															className='action-btn'
															icon={<ChangeTemplateIcon />}
															disabled={
																type === 'Add' || type === 'Clone'
																	? false
																	: type === 'Edit' && editableDetails?.status === 1
																	? false
																	: type === 'Clone'
																	? false
																	: true
															}
															buttonType={'disableButtonTooltip'}
															title={
																type === 'Add' || type === 'Clone'
																	? t('changeRatingForm')
																	: type === 'Edit' && editableDetails?.status === 1
																	? t('changeRatingForm')
																	: type === 'Clone'
																	? t('changeRatingForm')
																	: t('performNoTemplate')
															}
															handleClick={(e: any) => handlePerformanceReviewRoleTemplate(e, record)}
														/>
													</Box>
												</>
											) : (
												<Box>
													<OKRButton
														disabled={type === 'View' ? true : false}
														handleClick={(e: any) => handlePerformanceReviewRoleTemplate(e, record)}
														className={'btn-link'}
														icon={<TemplateIcon />}
														text={t('selectAssessmentTemplateLevel')}
													/>
												</Box>
											)}
										</ListItem>
										<ListItem className='col-3'>
											{selectedTemplateDetails && checkSelectedTemplate('role', record, 'check') ? (
												<Box>
													{type === 'Add' ? (
														<Typography>{record?.employeeCount || ''}</Typography>
													) : (
														<Typography>{checkSelectedTemplate('role', record, 'data')?.employeeCount || 0}</Typography>
													)}
													{(record?.employeeCount && type === 'Add') ||
													checkSelectedTemplate('role', record, 'data')?.employeeCount ? (
														<Typography variant='h6'>Assessees</Typography>
													) : (
														<></>
													)}
												</Box>
											) : (
												<></>
											)}
										</ListItem>
									</List>
								</Box>
							))
						) : (
							<></>
						)}
					</Box>
				</CompetencyTabPanel>
				<CompetencyTabPanel value={competencyRatingSettingTabValue} index={1}>
					<Box className='perform-review-role-listing'>
						{Boolean(performanceReviewCoreValueList) &&
						performanceReviewCoreValueList?.entityList &&
						performanceReviewCoreValueList?.entityList.length > 0 ? (
							performanceReviewCoreValueList?.entityList.map((record: any) => (
								<Box className='perform-role-item' key={`performance_core_value_${record.performanceRoleId}`}>
									<List disablePadding>
										<ListItem className='col-1'>
											<Box>
												<Typography>{record?.performanceRoleName || ''}</Typography>
												<Typography variant='h6'>{t('allEmployeesDes')}</Typography>
											</Box>
										</ListItem>

										<ListItem className='col-2'>
											{selectedCoreValueTemplateDetails && checkSelectedTemplate('core', record, 'check') ? (
												<>
													<Box className='rating-form-name'>
														<Typography>
															{checkSelectedTemplate('core', record, 'data')?.ratingFormDetails?.name || ''}
														</Typography>
														<Typography variant='h6'>Rating Form</Typography>
													</Box>
													<Box className='action-btn-wrap'>
														<OKRButton
															className='action-btn'
															icon={<Visibility />}
															title={t('preview')}
															handleClick={(e: any) =>
																handlePreviewRatingFormClick(e, checkSelectedTemplate('core', record, 'data'))
															}
														/>
														<OKRButton
															className='action-btn'
															icon={<ChangeTemplateIcon />}
															disabled={
																type === 'Add' || type === 'Clone'
																	? false
																	: type === 'Edit' && editableDetails?.status === 1
																	? false
																	: true
															}
															buttonType={'disableButtonTooltip'}
															title={
																type === 'Add' || type === 'Clone'
																	? t('changeRatingForm')
																	: type === 'Edit' && editableDetails?.status === 1
																	? t('changeRatingForm')
																	: t('performNoTemplate')
															}
															handleClick={(e: any) => handlePerformanceCoreValueTemplate(e, record)}
														/>
													</Box>
												</>
											) : (
												<Box>
													<OKRButton
														handleClick={(e: any) => handlePerformanceCoreValueTemplate(e, record)}
														className={'btn-link'}
														icon={<TemplateIcon />}
														text={t('selectAssessmentTemplateLevel')}
													/>
												</Box>
											)}
										</ListItem>
										<ListItem className='col-3'>
											{selectedCoreValueTemplateDetails && checkSelectedTemplate('core', record, 'check') ? (
												<Box>
													{type === 'Add' ? (
														<Typography>{record?.employeeCount || ''}</Typography>
													) : (
														<Typography>{checkSelectedTemplate('core', record, 'data')?.employeeCount || 0}</Typography>
													)}
													{(record?.employeeCount && type === 'Add') ||
													checkSelectedTemplate('core', record, 'data')?.employeeCount ? (
														<Typography variant='h6'>Assessees</Typography>
													) : (
														<></>
													)}
												</Box>
											) : (
												<></>
											)}
										</ListItem>
									</List>
								</Box>
							))
						) : (
							<></>
						)}
					</Box>
				</CompetencyTabPanel>
			</Box>
		</Box>
	);
};
