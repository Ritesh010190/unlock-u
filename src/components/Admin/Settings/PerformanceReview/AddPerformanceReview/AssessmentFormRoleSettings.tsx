import React from 'react';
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
	const { t } = useTranslation();
	const { setOpenAssessmentSettingForm } = props;
	const handleClick = () => {
		setOpenAssessmentSettingForm({ open: true });
	};
	return (
		<>
			<Box className='assessment-form-role-settings'>
				<Box className='perform-score-switch'>
					<FormControlLabel
						control={<Switch name='isVisibleIfEachCompleted' checked={false} />}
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
						<ListItem className='assessment-form-role-col2'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-self'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('selfAssessmentForm')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='assessment-form-role-col3'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-manager'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('managerAssessmentForm')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='assessment-form-role-col4'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-360'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('threeSixtyAssessmentForm')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>
				<Box className='assessment-form-role-listing'>
					<Box className='assessment-form-role-item error-row'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box>
									<Typography>Top level management</Typography>
									<Typography variant='h6'># of Assesses: 80</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box className='helperText-bottom error-btn'>
									<OKRButton
										className='btn-link'
										icon={<TemplateIcon />}
										text={
											<>
												{t('selectedRatingForm')}
												<sup>*</sup>
											</>
										}
										handleClick={handleClick}
									/>
									<Typography className='error-field'>
										<ErrorIcon /> Because this form has changed, you must redeficate the section weightage.
									</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<Box>
									<OKRButton
										className='btn-link'
										icon={<TemplateIcon />}
										text={
											<>
												{t('selectedRatingForm')}
												<sup>*</sup>
											</>
										}
									/>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<OKRButton
										className='btn-link'
										icon={<TemplateIcon />}
										text={
											<>
												{t('selectedRatingForm')}
												<sup>*</sup>
											</>
										}
									/>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='assessment-form-role-item'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box>
									<Typography>Middle Management</Typography>
									<Typography variant='h6'># of Assesses: 80</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box>
									<OKRButton className='btn-link' icon={<TemplateIcon />} text={t('selectedRatingForm')} />
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<Box>
									<OKRButton className='btn-link' icon={<TemplateIcon />} text={t('selectedRatingForm')} />
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<OKRButton className='btn-link' icon={<TemplateIcon />} text={t('selectedRatingForm')} />
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='assessment-form-role-item'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box>
									<Typography>Middle Management Level - 2</Typography>
									<Typography variant='h6'># of Assesses: 80</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box>
									<OKRButton className='btn-link' icon={<TemplateIcon />} text={t('selectedRatingForm')} />
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<Box>
									<OKRButton className='btn-link' icon={<TemplateIcon />} text={t('selectedRatingForm')} />
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<OKRButton className='btn-link' icon={<TemplateIcon />} text={t('selectedRatingForm')} />
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</>
	);
};
