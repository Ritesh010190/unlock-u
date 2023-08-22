import React, { Fragment, useState } from 'react';
import { Box, ClickAwayListener, Grid, Popper, Switch, Tab, Tabs, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { FormSelectPopper } from './FormSelectPopper';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import { PointIcon, ReportsTooltipIcon, WeightageIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';

export const AssessmentFormsSettingDrawer: React.FC<any> = (props: any) => {
	const { assessmentSettingTabSelected, setAssessmentSettingTabSelected } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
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
					<form className='drawer-form-fields assessment-setting-drawer' noValidate autoComplete='off'>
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
								<Box className='score-list-field'>
									<Box className='score-type-head'>
										<Box className='score-row'>
											<Box className='col-1'></Box>
											<Box className='col-2'>
												<Box className='weightage-head'>
													<Typography variant='h5'>
														<WeightageIcon />
														{t('sectionWeightage')}
													</Typography>
													<Box
														aria-owns={open ? 'mouse-over-popover' : undefined}
														aria-haspopup='true'
														onClick={handleOpen}
														//onMouseLeave={handleClose}
														component={'div'}
														className='filter-info-box'
													>
														<OKRButton id={'btnId'} icon={<ReportsTooltipIcon />} className={'info-icon'} />
														<Popper
															className={'role-description-popup point-tooltip'}
															open={open}
															anchorEl={anchorEl}
															transition
															placement={'bottom-end'}
														>
															<ClickAwayListener onClickAway={handleClose}>
																<Box className='textarea-expand generate-okr-filter-selected'>
																	<Typography variant='body1'>{t('pointsTooltip')}</Typography>
																</Box>
															</ClickAwayListener>
														</Popper>
													</Box>
												</Box>
											</Box>
										</Box>
									</Box>
									<Box className='score-type-content'>
										<Box className='score-row'>
											<Box className='col-1'>
												<Typography variant='h5'>Growth & Development</Typography>
											</Box>
											<Box className='col-2'>
												<Box className='weightage-wrap'>
													<TextField
														className='field-col2 '
														placeholder={t('points')}
														value={1}
														name={t('points')}
														//error={''}
														// helperText={
														// 	<>
														// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
														// 	</>
														// }
														// onChange={(e) => {

														// }}
														//inputProps={{ maxLength: ratingScaleNameMaxLength }}
														disabled={false}
														InputLabelProps={{
															shrink: true,
														}}
														InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='score-row'>
											<Box className='col-1'>
												<Typography variant='h5'>Company Values</Typography>
											</Box>
											<Box className='col-2'>
												<Box className='weightage-wrap'>
													<TextField
														className='field-col2 '
														placeholder={t('points')}
														value={1}
														name={t('points')}
														//error={''}
														// helperText={
														// 	<>
														// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
														// 	</>
														// }
														// onChange={(e) => {

														// }}
														//inputProps={{ maxLength: ratingScaleNameMaxLength }}
														disabled={false}
														InputLabelProps={{
															shrink: true,
														}}
														InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='score-row'>
											<Box className='col-1'>
												<Typography variant='h5'>Leadership Competencies</Typography>
											</Box>
											<Box className='col-2'>
												<Box className='weightage-wrap'>
													<TextField
														className='field-col2 '
														placeholder={t('points')}
														value={1}
														name={t('points')}
														//error={''}
														helperText={
															<>
																<ErrorIcon /> This new section has been added to the form; please provide the section
																weightage for this.
															</>
														}
														// onChange={(e) => {

														// }}
														//inputProps={{ maxLength: ratingScaleNameMaxLength }}
														disabled={false}
														InputLabelProps={{
															shrink: true,
														}}
														InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='score-row'>
											<Box className='col-1'>
												<Typography variant='h5'>Total Weightage</Typography>
											</Box>
											<Box className='col-2'>
												<Box className='weightage-wrap total-weightage'>
													<TextField
														className='field-col2 helperText-bottom'
														placeholder={t('points')}
														value={1}
														name={t('points')}
														//error={''}
														helperText={
															<>
																<ErrorIcon /> {t('weightageValidation')}
															</>
														}
														// onChange={(e) => {

														// }}
														//inputProps={{ maxLength: ratingScaleNameMaxLength }}
														disabled={true}
														InputLabelProps={{
															shrink: true,
														}}
														InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
													/>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='note-text'>
							<Typography variant='h6'>
								Note: These settings will apply only to this specific form assignment
							</Typography>
						</Box>
						<NoRecord {...props} noRecordMessage={t('assessmentFormHead1')} subHead={t('assessmentFormSubHead')} />
					</form>
				</Box>
			</>
		</Fragment>
	);
};
