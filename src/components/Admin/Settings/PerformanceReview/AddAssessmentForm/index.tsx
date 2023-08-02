import React, { Fragment, useEffect, useState } from 'react';
import { Box, Collapse, FormControlLabel, Link, Switch, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import { useSnackbar } from 'notistack';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import '../../../../../styles/pages/admin/settings/addAddAssessmentForm.scss';
import { useDispatch, useSelector } from 'react-redux';
import { getLocalStorageItem } from '../../../../../services/StorageService';
import AlertDialog from '../../../../Common/Dialog';
import { RightArrowIcon } from '../../../../../config/svg/ArrowSvg';
import { OKRButton } from '../../../../Common/OKRButton';
import { DeleteIcon, DraftIcon, AddIconSvg } from '../../../../../config/svg/CommonSvg';
import { QuestionList } from './QuestionList';

export const AddAssessmentForm: React.FC<any> = (props: any) => {
	const {
		setLoader,
		loader,
		setIsAssessmentFormEdited,
		isAssessmentFormEdited,
		refObjectAssessmentForm,
		handleBacAssessmentFormButtonClick,
	} = props;

	const { competencyRatingSettingTabValue } = useSelector((state: any) => state?.adminSettingReducer);
	const moment = extendMoment(Moment);
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);
	const [open, setOpen] = useState(false);

	const {
		performanceReviewRoleList,
		performanceReviewRoleError,
		performanceReviewCoreValueList,
		performanceReviewCoreValueError,
	} = useSelector((state: any) => state?.adminSettingReducer);

	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};
	const staticData = {
		selectedUser: [],
		raisedForId: [],
	};
	const currentCycleDetails = getLocalStorageItem('currentCycle');

	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });

	const handleBackButtonOnClick = () => {
		// console.log('handleBackButtonOnClick ===>', isPerformanceFormEdited);
		if (isAssessmentFormEdited) {
			setModalProps({ open: true, message: t('taskUnsavedChanges'), details: '' });
		} else {
			setIsAssessmentFormEdited(false);
			handleBacAssessmentFormButtonClick();
		}
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			setIsAssessmentFormEdited(false);
			handleBacAssessmentFormButtonClick();
			setModalProps({ open: false, message: '', details: '' });
		} else {
			setModalProps({ open: false, message: '', details: '' });
		}
	};
	const handleSectionClick = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setOpen(!open);
	};
	return (
		<>
			<div ref={refObjectAssessmentForm}>
				<Box className='add-assessment-form'>
					<Box className='admin-tabpanel-inner'>
						<Box className='admin-tabpanel-head'>
							<Box className='back-to-main'>
								<Typography variant='body2'>
									<Link id='back-btn' onClick={handleBackButtonOnClick}>
										<BackArrow /> {t('back')}
									</Link>
								</Typography>
							</Box>
							<Typography variant='h2'>{'Assessment Form'}</Typography>
						</Box>
					</Box>
					{/* assessment title start */}
					<Box className='assessment-card'>
						<Box className='assessment-form-title'>
							<Box className='title-read-mode'>
								<Typography variant='h4'>Performance Assessment and Rating Matrix</Typography>
							</Box>
							<Box className='title-edit-mode'>
								<TextField
									id='add-assessment-form-name'
									className='helperText-bottom'
									maxRows={3}
									multiline
									placeholder={t('addAssessmentFormName')}
									//value={getUserFieldData(userDataFields.firstName)}
									name={t('addAssessmentFormName')}
									//error={''}
									// helperText={
									// 	<>
									// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
									// 	</>
									// }
									// onChange={(e) => {

									// }}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{ 'aria-label': t('addAssessmentFormName'), disableUnderline: true }}
								/>
								<Typography variant='h6' className='input-label-pad'>
									Remaining characters: 50
								</Typography>
							</Box>
						</Box>
					</Box>
					{/* assessment title end */}

					{/* assessment section start */}
					<Box className='assessment-section-list-row'>
						<Box className={`assessment-form-collapse full-rectangular-card ${open ? 'expand-row' : ''}`}>
							<Box className={`assessment-section-head`} onClick={(e: any) => handleSectionClick(e)}>
								<Box className='assessment-section-inner'>
									<Tooltip arrow title={open ? t('collapseLabel') : t('expendLabel')} placement={'top'}>
										<Box className={`rotating-arrow `}>
											<RightArrowIcon />
										</Box>
									</Tooltip>
									<Box className='assessment-section-head-inner'>
										<Box className='assessment-section-title'>
											<Typography variant='subtitle2' className='section-count input-label-pad'>
												Section 1 of 2
											</Typography>
											<Box className='section-title-wrap'>
												<Box className='title-read-mode'>
													<Typography>{'Growth & Development'}</Typography>
												</Box>
												<OKRButton icon={<DeleteIcon />} className={'editIcon'} title={t('delete')} />
											</Box>

											<Box className='title-edit-mode'>
												<TextField
													id='section-title'
													className='helperText-bottom'
													maxRows={3}
													multiline
													placeholder={t('Add section name (e.g. Growth & Development)')}
													//value={getUserFieldData(userDataFields.firstName)}
													name={t('growthDevelopment')}
													//error={''}
													// helperText={
													// 	<>
													// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
													// 	</>
													// }
													// onChange={(e) => {

													// }}
													InputLabelProps={{
														shrink: true,
													}}
													InputProps={{ 'aria-label': t('growthDevelopment'), disableUnderline: true }}
												/>
												<Typography variant='h6' className='input-label-pad'>
													Remaining characters: 50
												</Typography>
											</Box>
										</Box>
										<Box className='assessment-section-des'>
											<Box className='title-read-mode'>
												<Typography variant='h5'>
													{'Reflection on users growth & development since their last assessment.'}
												</Typography>
											</Box>
											<Box className='title-edit-mode'>
												<TextField
													id='section-des'
													className='helperText-bottom'
													maxRows={3}
													multiline
													placeholder={t(
														'Add section description (e.g. Reflection on user’s growth & development since their last assessment.)'
													)}
													//value={getUserFieldData(userDataFields.firstName)}
													name={t('sectionDes')}
													//error={''}
													// helperText={
													// 	<>
													// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
													// 	</>
													// }
													// onChange={(e) => {

													// }}
													InputLabelProps={{
														shrink: true,
													}}
													InputProps={{ 'aria-label': t('sectionDes'), disableUnderline: true }}
												/>
												<Typography variant='h6' className='input-label-pad'>
													Remaining characters: 50
												</Typography>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
							<Collapse className='assessment-section-content' in={open} timeout='auto'>
								<Box className='assessment-section-content-inner'>
									<QuestionList {...props} />
									<Box className='section-actions'>
										<OKRButton
											className='btn-add-key'
											icon={<AddIconSvg />}
											text={t('addQuestion')}
											id={'add-ques-btn'}
										/>
										<OKRButton className='btn-text' text={t('addSectionLevel')} id={'add-section-btn'} />
									</Box>
								</Box>
							</Collapse>
						</Box>
					</Box>
					{/* assessment section start */}

					{/* assessment form action */}
					<Box className='add-assessment-action'>
						<Box className='dot-wrap'>
							<OKRButton className={'btn-link btn-preview'} id={'btn-preview'} text={t('preview')} />
						</Box>
						<OKRButton icon={<DraftIcon />} className={'btn-link'} id={'btn-save-draft'} text={t('saveDraft')} />
						<OKRButton className={'btn-primary'} id={'btn-publish'} text={t('publishLabel')} />
					</Box>
				</Box>
			</div>

			{modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
