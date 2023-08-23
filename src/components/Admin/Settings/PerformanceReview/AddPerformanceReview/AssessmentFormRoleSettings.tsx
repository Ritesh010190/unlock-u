import React, { useState } from 'react';
import { Box, FormControlLabel, List, ListItem, Switch, Tab, Tabs, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import {
	ChangeTemplateIcon,
	CoreValuesIcon,
	PerformReviewRolesIcon,
	SortingIcon,
	TemplateIcon,
} from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { Visibility } from '../../../../../config/svg/ProfileSvg';
import { useDispatch, useSelector } from 'react-redux';
import { updateCompetencyRatingSettingTabValue } from '../../../../../action/adminSettings';
import { Enums } from '../../../../../config/enums';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';

// export const AssessmentFormSettings: React.FC<any> = (props: any) => {
// 	const { children, value, index, ...other } = props;
// 	return (
// 		<Box
// 			role='tabpanel'
// 			hidden={value !== index}
// 			id={`competency-tab-${index}`}
// 			aria-labelledby={`competency-tab-${index}`}
// 			{...other}
// 		>
// 			{value === index && <Box p={0}>{children}</Box>}
// 		</Box>
// 	);
// };

// CompetencyTabPanel.propTypes = {
// 	children: PropTypes.node,
// 	index: PropTypes.any.isRequired,
// 	value: PropTypes.any.isRequired,
// };

// function a11yProps(index: number) {
// 	return {
// 		id: `competency-tabpanel-${index}`,
// 		'aria-controls': `competency-tabpanel-${index}`,
// 	};
// }

export const AssessmentFormRoleSettings: React.FC<any> = (props: any) => {
	const { performanceReviewRoleList, assessmentFormSetting, performanceFormData, setToggleCoreClick, toggleCoreClick, setAssessmentFormSetting } =
		props;
	const { t } = useTranslation();
	const { setOpenAssessmentSettingForm } = props;
	const coreRecord:any = {performanceRoleId:0}
	const handleClick = (record: any, type: number) => {
		setOpenAssessmentSettingForm({ open: true, data: record, type });
	};

	const getAssementFormLabel = (record: any, type: number) => {
		if (
			assessmentFormSetting &&
			assessmentFormSetting[record.performanceRoleId] &&
			assessmentFormSetting[record.performanceRoleId][type]
		) {
			return assessmentFormSetting[record.performanceRoleId][type].ratingFormName;
		}
		return (
			<>
				{t('selectedRatingForm')}
				<sup>*</sup>
			</>
		);
	};
	const isSelfRatingOn = () => {
		return performanceFormData.isSelfRatingPercentage;
	};
	const isThreeSixtyOn = () => {
		return performanceFormData.isThreeSixtyEnabled;
	};
	const HandleCoreToggleChange = (e: any) => {
		setAssessmentFormSetting({})
		setToggleCoreClick(e.target.checked);

	};
	return (
		<>
			<Box className='assessment-form-role-settings'>
				<Box className='perform-score-switch'>
					<FormControlLabel
						control={
							<Switch name='isVisibleIfEachCompleted' checked={toggleCoreClick} onChange={HandleCoreToggleChange} />
						}
						label={t('isAssessmentReqMssg')}
					/>
				</Box>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='assessment-form-role-col1'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-name'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('roleLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						{isSelfRatingOn() && (
							<ListItem className='assessment-form-role-col2'>
								<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-self'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('selfAssessmentForm')}</span> <SortingIcon />
									</span>
								</Typography>
							</ListItem>
						)}
						<ListItem className='assessment-form-role-col3'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-manager'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('managerAssessmentForm')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						{isThreeSixtyOn() && (
							<ListItem className='assessment-form-role-col4'>
								<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-360'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('threeSixtyAssessmentForm')}</span> <SortingIcon />
									</span>
								</Typography>
							</ListItem>
						)}
					</List>
				</Box>
				<Box className='assessment-form-role-listing'>
					{toggleCoreClick ? (
						<Box className='assessment-form-role-item'>
							{/*error-row class for error */}
							<List disablePadding>
								<ListItem className='assessment-form-role-col1'>
									<Box>
										<Typography>{'All Employees'}</Typography>
										<Typography variant='h6'>{'All Employees included in performance cycle'}</Typography>
									</Box>
								</ListItem>
								{isSelfRatingOn() && (
									<ListItem className='assessment-form-role-col2'>
										{/* 								error class name error-btn  helperText-bottom
										 */}{' '}
										<Box className=''>
											<OKRButton
												className='btn-link'
												icon={<TemplateIcon />}
												text={<>{getAssementFormLabel(coreRecord, 1)}</>}
												handleClick={() => {
													handleClick(coreRecord, 1);
												}}
											/>
											{/* <Typography className='error-field'>
										<ErrorIcon /> {t('addAssessmentForm')}
									</Typography> */}
										</Box>
									</ListItem>
								)}
								<ListItem className='assessment-form-role-col3'>
									<Box>
										<OKRButton
											className='btn-link'
											icon={<TemplateIcon />}
											text={<>{getAssementFormLabel(coreRecord, 2)}</>}
											handleClick={() => {
												handleClick(coreRecord, 2);
											}}
										/>
									</Box>
								</ListItem>
								{isThreeSixtyOn() && (
									<ListItem className='assessment-form-role-col4'>
										<Box>
											<OKRButton
												className='btn-link'
												icon={<TemplateIcon />}
												text={<>{getAssementFormLabel(coreRecord, 3)}</>}
												handleClick={() => {
													handleClick(coreRecord, 3);
												}}
											/>
										</Box>
									</ListItem>
								)}
							</List>
						</Box>
					) : (
						performanceReviewRoleList?.entityList.map((record: any) => (
							<Box className='assessment-form-role-item'>
								{/*error-row class for error */}
								<List disablePadding>
									<ListItem className='assessment-form-role-col1'>
										<Box>
											<Typography>{record.performanceRoleName}</Typography>
											<Typography variant='h6'># of Assesses: {record.employeeCount}</Typography>
										</Box>
									</ListItem>
									{isSelfRatingOn() && (
										<ListItem className='assessment-form-role-col2'>
											{/* 								error class name error-btn  helperText-bottom
											 */}{' '}
											<Box className=''>
												<OKRButton
													className='btn-link'
													icon={<TemplateIcon />}
													text={<>{getAssementFormLabel(record, 1)}</>}
													handleClick={() => {
														handleClick(record, 1);
													}}
												/>
												{/* <Typography className='error-field'>
										<ErrorIcon /> {t('addAssessmentForm')}
									</Typography> */}
											</Box>
										</ListItem>
									)}
									<ListItem className='assessment-form-role-col3'>
										<Box>
											<OKRButton
												className='btn-link'
												icon={<TemplateIcon />}
												text={<>{getAssementFormLabel(record, 2)}</>}
												handleClick={() => {
													handleClick(record, 2);
												}}
											/>
										</Box>
									</ListItem>
									{isThreeSixtyOn() && (
										<ListItem className='assessment-form-role-col4'>
											<Box>
												<OKRButton
													className='btn-link'
													icon={<TemplateIcon />}
													text={<>{getAssementFormLabel(record, 3)}</>}
													handleClick={() => {
														handleClick(record, 3);
													}}
												/>
											</Box>
										</ListItem>
									)}
								</List>
							</Box>
						))
					)}
				</Box>
			</Box>
		</>
	);
};
