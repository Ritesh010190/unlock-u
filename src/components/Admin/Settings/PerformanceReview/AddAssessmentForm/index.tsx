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
								<Typography variant='h6'>Remaining characters: 50</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='assessment-section-list-row'>
						<Box className='assessment-form-collapse full-rectangular-card'>
							<Box className={`assessment-section-head`}>
								<Box className='assessment-section-inner'>
									<Tooltip arrow title={t('collapseLabel')} placement={'top'}>
										<Box className={`rotating-arrow `}>
											<RightArrowIcon />
										</Box>
									</Tooltip>
									<Box className='assessment-section-head-inner'>
										<Box className='assessment-section-title'>
											<Box className='title-read-mode'>
												<Typography>{'Growth & Development'}</Typography>
											</Box>
											<Box className='title-edit-mode'>
												<TextField
													id='section-title'
													className='helperText-bottom'
													maxRows={3}
													multiline
													placeholder={t('Growth & Development')}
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
													placeholder={t('Reflection on users growth & development since their last assessment.')}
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
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
							<Collapse className='assessment-section-content' in={true}>
								fsdfds
							</Collapse>
						</Box>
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
