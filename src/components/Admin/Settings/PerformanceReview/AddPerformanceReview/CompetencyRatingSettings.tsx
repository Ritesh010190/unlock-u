import React, { useState } from 'react';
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

export const CompetencyTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`competency-tab-${index}`}
			aria-labelledby={`competency-tab-${index}`}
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
		performanceFormData,
		performanceReviewRoleList,
		// performanceReviewRoleError,
		performanceReviewCoreValueList,
		// performanceReviewCoreValueError,
		selectedTemplateDetails,
		selectedCoreValueTemplateDetails,
		handlePerformanceReviewRoleTemplate,
		handlePerformanceCoreValueTemplate,
	} = props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};

	// console.log('CompetencyRatingSettings ===> ', performanceFormData);
	// console.log('CompetencyRatingSettings ===> ', performanceReviewRoleList);
	// console.log('CompetencyRatingSettings ===> ', performanceReviewCoreValueList);
	console.log('CompetencyRatingSettings  selectedTemplateDetails ===> ', selectedTemplateDetails);
	console.log('CompetencyRatingSettings  selectedCoreValueTemplateDetails ===> ', selectedCoreValueTemplateDetails);

	return (
		<Box className='competency-rating'>
			<Tabs className='okr-tab-button' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
				<Tab icon={<PerformReviewRolesIcon />} label={t('performReviewRoles')} value={0} {...a11yProps(0)} />
				<Tab icon={<CoreValuesIcon />} label={t('coreValues')} value={1} {...a11yProps(1)} />
			</Tabs>
			<Box className='competency-tab-panel-wrap'>
				<CompetencyTabPanel value={tabSelected} index={0}>
					<Box className='perform-review-role-listing'>
						{Boolean(performanceReviewRoleList) &&
						performanceReviewRoleList?.entityList &&
						performanceReviewRoleList?.entityList.length > 0 ? (
							performanceReviewRoleList?.entityList.map((record: any) => (
								<Box className='perform-role-item'>
									<List disablePadding>
										<ListItem className='col-1'>
											<Box>
												<Typography>{record?.performanceRoleName || ''}</Typography>
												<Typography variant='h6'>{t('roleLabel')}</Typography>
											</Box>
										</ListItem>
										<ListItem className='col-2'>
											{selectedTemplateDetails ? (
												<>
													<Box className='rating-form-name'>
														<Typography>360 Performance Review</Typography>
														<Typography variant='h6'>Rating Form</Typography>
													</Box>
													<Box className='action-btn-wrap'>
														<OKRButton
															className='action-btn'
															icon={<Visibility />}
															title={t('preview')}
															id={`preview-btn`}
														/>
														<OKRButton
															className='action-btn'
															icon={<ChangeTemplateIcon />}
															title={t('performNoTemplate')}
															id={`perform-no-temp-btn`}
															tooltipClassName='tooltip-layout3'
														/>
													</Box>
												</>
											) : (
												<Box>
													<OKRButton
														handleClick={(e: any) => handlePerformanceReviewRoleTemplate(e, record)}
														className={'btn-link'}
														icon={<TemplateIcon />}
														text={t('selectedRatingForm')}
													/>
												</Box>
											)}
										</ListItem>
										<ListItem className='col-3'>
											{selectedTemplateDetails ? (
												<Box>
													<Typography>{record?.employeeCount || ''}</Typography>
													{record?.employeeCount ? <Typography variant='h6'>Assessees</Typography> : <></>}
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
				<CompetencyTabPanel value={tabSelected} index={1}>
					<Box className='perform-review-role-listing'>
						{Boolean(performanceReviewCoreValueList) &&
						performanceReviewCoreValueList?.entityList &&
						performanceReviewCoreValueList?.entityList.length > 0 ? (
							performanceReviewCoreValueList?.entityList.map((record: any) => (
								<Box className='perform-role-item'>
									<List disablePadding>
										<ListItem className='col-1'>
											<Box>
												<Typography>{record?.performanceRoleName || ''}</Typography>
												<Typography variant='h6'>{t('allEmployeesDes')}</Typography>
											</Box>
										</ListItem>

										<ListItem className='col-2'>
											{selectedCoreValueTemplateDetails ? (
												<>
													<Box className='rating-form-name'>
														<Typography>360 Performance Review</Typography>
														<Typography variant='h6'>Rating Form</Typography>
													</Box>
													<Box className='action-btn-wrap'>
														<OKRButton
															className='action-btn'
															icon={<Visibility />}
															title={t('preview')}
															id={`preview-btn`}
														/>
														<OKRButton
															className='action-btn'
															icon={<ChangeTemplateIcon />}
															title={t('performNoTemplate')}
															id={`perform-no-temp-btn`}
															tooltipClassName='tooltip-layout3'
														/>
													</Box>
												</>
											) : (
												<Box>
													<OKRButton
														handleClick={(e: any) => handlePerformanceCoreValueTemplate(e, record)}
														className={'btn-link'}
														icon={<TemplateIcon />}
														text={t('selectedRatingForm')}
													/>
												</Box>
											)}
										</ListItem>
										<ListItem className='col-3'>
											{selectedCoreValueTemplateDetails ? (
												<Box>
													<Typography>{record?.employeeCount || ''}</Typography>
													{record?.employeeCount ? <Typography variant='h6'>Assessees</Typography> : <></>}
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

						{/* <Box className='perform-role-item'>
							<List disablePadding>
								<ListItem className='col-1'>
									<Box>
										<Typography>{t('allEmployees')}</Typography>
										<Typography variant='h6'>{t('allEmployeesDes')}</Typography>
									</Box>
								</ListItem>

								<ListItem className='col-2'>
									<Box className='rating-form-name'>
										<Typography>360 Performance Review</Typography>
										<Typography variant='h6'>Rating Form</Typography>
									</Box>
									<Box className='action-btn-wrap'>
										<OKRButton className='action-btn' icon={<Visibility />} title={t('preview')} id={`preview-btn`} />
										<OKRButton
											className='action-btn'
											icon={<ChangeTemplateIcon />}
											title={t('performNoTemplate')}
											id={`perform-no-temp-btn`}
											tooltipClassName='tooltip-layout3'
										/>
									</Box>
								</ListItem>
								<ListItem className='col-3'>
									<Box>
										<Typography>230</Typography>
										<Typography variant='h6'>Assessees</Typography>
									</Box>
								</ListItem>
							</List>
						</Box> */}
						{/* <Box className='perform-role-item before-selected-form'>
							<List disablePadding>
								<ListItem className='col-1'>
									<Box>
										<Typography>{t('allEmployees')}</Typography>
										<Typography variant='h6'>{t('allEmployeesDes')}</Typography>
									</Box>
								</ListItem>
								<ListItem className='col-2'>
									<Box>
										<OKRButton className={'btn-link'} icon={<TemplateIcon />} text={t('selectedRatingForm')} />
									</Box>
								</ListItem>
							</List>
						</Box> */}
					</Box>
				</CompetencyTabPanel>
			</Box>
		</Box>
	);
};
