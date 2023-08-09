import React, { Fragment, useEffect, useState } from 'react';
import { Box, Collapse, Link, TextField, Tooltip, Typography } from '@material-ui/core';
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
import { DeleteIcon, AddIconSvg } from '../../../../../config/svg/CommonSvg';
import { QuestionList } from './QuestionList';
import { getRemainingCharacter } from '../../../../../config/utils';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';

interface RatingFormDetailRequest {
	ratingFormDetailsId: number;
	questionsName: string | null;
	questionsType: number;
	performanceScaleId: number;
	isQuestionsMandatory: boolean;
	isCommentBoxAvailable: boolean;
	isCommentBoxMandatory: boolean;
	sequence: number;
	isSectionQuestionNameError?: boolean;
	sectionQuestionNameError?: string | null;
	isSectionQuestionTypeError?: boolean;
	sectionQuestionTypeError?: string | null;
}
interface RatingFormSectionRequest {
	ratingFormSectionId: number;
	name: string | null;
	description: string | null;
	sequence: number;
	isSectionEditable?: boolean;
	isDescriptionEditable?: boolean;
	isSectionNameError?: boolean;
	sectionNameErrorMessage?: string | null;
	isSectionDescriptionError?: boolean;
	sectionDescriptionErrorMessage?: string | null;
	ratingFormDetailRequest: RatingFormDetailRequest[];
}
interface AssessmentFormDetails {
	ratingFormId: number;
	isPublish: boolean;
	formName: string | null;
	isEditEnable: boolean;
	isFormNameError?: boolean;
	formNameError?: string | null;
	ratingFormSectionRequest: RatingFormSectionRequest[];
}

export const AddAssessmentForm: React.FC<any> = (props: any) => {
	const {
		setLoader,
		loader,
		type,
		setIsAssessmentFormEdited,
		isAssessmentFormEdited,
		refObjectAssessmentForm,
		handleBacAssessmentFormButtonClick,
	} = props;
	const defaultAssessmentFormObject = {
		ratingFormId: 0,
		isPublish: false,
		formName: '',
		isEditEnable: true,
		isFormNameError: false,
		formNameError: '',
		ratingFormSectionRequest: [
			{
				ratingFormSectionId: 0,
				name: '',
				description: '',
				sequence: 1,
				isSectionEditable: true,
				isDescriptionEditable: true,
				isSectionNameError: false,
				sectionNameErrorMessage: '',
				isSectionDescriptionError: false,
				sectionDescriptionErrorMessage: '',
				ratingFormDetailRequest: [
					{
						ratingFormDetailsId: 0,
						questionsName: '',
						questionsType: 0,
						performanceScaleId: 0,
						isQuestionsMandatory: false,
						isCommentBoxAvailable: false,
						isCommentBoxMandatory: false,
						sequence: 1,
						isSectionQuestionNameError: false,
						sectionQuestionNameError: '',
						isSectionQuestionTypeError: false,
						sectionQuestionTypeError: '',
					},
				],
			},
		],
	};
	const { competencyRatingSettingTabValue } = useSelector((state: any) => state?.adminSettingReducer);
	const {
		performanceReviewRoleList,
		performanceReviewRoleError,
		performanceReviewCoreValueList,
		performanceReviewCoreValueError,
	} = useSelector((state: any) => state?.adminSettingReducer);
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const moment = extendMoment(Moment);
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);
	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};
	const staticData = {
		selectedUser: [],
		raisedForId: [],
	};

	const [open, setOpen] = useState(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });
	const [assessmentFormDetails, setAssessmentFormDetails] =
		useState<AssessmentFormDetails>(defaultAssessmentFormObject);
	const [assessmentFormNameError, setAssessmentFormNameError] = useState<any>({
		formName: false,
		errorMessage: '',
	});
	// const [isAssessmentFormEdited, setIsAssessmentFormEdited] = useState(false);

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

	const handleEditFormName = (event: any) => {
		// const updatedAssessmentFormDetails = { ...assessmentFormDetails };
		setAssessmentFormDetails({ ...assessmentFormDetails, isEditEnable: true });
	};
	const handleEditSectionName = (event: any, section: RatingFormSectionRequest, sectionIndex: number) => {
		const updatedAssessmentFormDetails = { ...assessmentFormDetails };
		updatedAssessmentFormDetails.ratingFormSectionRequest[sectionIndex].isSectionEditable = true;
		setAssessmentFormDetails({ ...updatedAssessmentFormDetails });
	};
	const handleEditSectionDescription = (event: any, section: RatingFormSectionRequest, sectionIndex: number) => {
		const updatedAssessmentFormDetails = { ...assessmentFormDetails };
		updatedAssessmentFormDetails.ratingFormSectionRequest[sectionIndex].isDescriptionEditable = true;
		setAssessmentFormDetails({ ...updatedAssessmentFormDetails });
	};
	const handleAssessmentFormNameChange = (event: any) => {
		try {
			const { name, value } = event?.target || {};
			setAssessmentFormDetails({ ...assessmentFormDetails, [name]: value, formNameError: '' });
			setIsAssessmentFormEdited(true);
		} catch (e) {
			setAssessmentFormDetails({ ...assessmentFormDetails, formName: '' });
			setIsAssessmentFormEdited(true);
			console.error(e);
		}
	};
	const updateFormSection = (section: RatingFormSectionRequest, key: string, value: any) => {
		try {
			const { ratingFormSectionRequest } = assessmentFormDetails;
			let copyRatingFormSectionRequest =
				ratingFormSectionRequest && ratingFormSectionRequest?.length ? [...ratingFormSectionRequest] : [];
			copyRatingFormSectionRequest = copyRatingFormSectionRequest.map((rec: RatingFormSectionRequest) => {
				if (rec?.sequence === section?.sequence) {
					if (key === 'name') {
						rec.name = value;
						rec.isSectionNameError = false;
						rec.sectionNameErrorMessage = '';
					}
					if (key === 'description') {
						rec.description = value;
						rec.isSectionDescriptionError = false;
						rec.sectionDescriptionErrorMessage = '';
					}
				}
				return rec;
			});
			setAssessmentFormDetails({
				...assessmentFormDetails,
				ratingFormSectionRequest: [...copyRatingFormSectionRequest],
			});
		} catch (error) {
			console.error(error);
		}
	};
	const handleFormSectionNameChange = (event: any, section: RatingFormSectionRequest) => {
		const { value } = event?.target || {};
		updateFormSection(section, 'name', value);
	};
	const handleFormSectionDescriptionChange = (event: any, section: RatingFormSectionRequest) => {
		const { value } = event?.target || {};
		updateFormSection(section, 'description', value);
	};

	console.log('assessmentFormDetails ===>', type, assessmentFormDetails);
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
							{!assessmentFormDetails?.isEditEnable ? (
								<Box className='title-read-mode' onClick={handleEditFormName}>
									<Typography variant='h4'>{assessmentFormDetails?.formName || ''}</Typography>
								</Box>
							) : (
								<></>
							)}
							{assessmentFormDetails?.isEditEnable ? (
								<Box className='title-edit-mode'>
									<TextField
										id='add-assessment-form-name'
										className='helperText-bottom'
										maxRows={3}
										multiline
										placeholder={t('addAssessmentFormName')}
										value={assessmentFormDetails?.formName || ''}
										name={'formName'}
										error={assessmentFormDetails?.isFormNameError || false}
										helperText={
											assessmentFormDetails?.isFormNameError && assessmentFormDetails?.formNameError ? (
												<>
													<ErrorIcon /> {assessmentFormDetails?.formNameError || ''}
												</>
											) : null
										}
										onChange={handleAssessmentFormNameChange}
										inputProps={{ maxLength: 50 }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('addAssessmentFormName'), disableUnderline: true }}
									/>
									<Typography variant='h6' className='input-label-pad'>
										{t('charactersRemaining')}: {getRemainingCharacter(assessmentFormDetails?.formName || '', 50)}
									</Typography>
								</Box>
							) : (
								<></>
							)}
						</Box>
					</Box>
					{/* assessment title end */}

					{/* assessment section start */}
					{assessmentFormDetails &&
					assessmentFormDetails?.ratingFormSectionRequest &&
					assessmentFormDetails?.ratingFormSectionRequest?.length ? (
						assessmentFormDetails?.ratingFormSectionRequest.map(
							(section: RatingFormSectionRequest, indexVal: number) => {
								return (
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
																{`Section ${indexVal} of ${assessmentFormDetails?.ratingFormSectionRequest?.length}`}
															</Typography>
															{!section?.isSectionEditable ? (
																<Box className='section-title-wrap'>
																	<Box
																		className='title-read-mode'
																		onClick={(e: any) => handleEditSectionName(e, section, indexVal)}
																	>
																		<Typography>{section?.name || ''}</Typography>
																	</Box>
																	<OKRButton icon={<DeleteIcon />} className={'editIcon'} title={t('delete')} />
																</Box>
															) : (
																<></>
															)}

															{section?.isSectionEditable ? (
																<Box className='title-edit-mode'>
																	<TextField
																		id='section-title'
																		className='helperText-bottom'
																		maxRows={3}
																		multiline
																		placeholder={t('Section Name - E.g. Growth and development/Company Value')}
																		value={section?.name || ''}
																		name={t('growthDevelopment')}
																		error={section?.isSectionNameError || false}
																		helperText={
																			section?.isSectionNameError && section?.sectionNameErrorMessage ? (
																				<>
																					<ErrorIcon /> {section?.sectionNameErrorMessage || ''}
																				</>
																			) : null
																		}
																		onChange={(e: any) => handleFormSectionNameChange(e, section)}
																		inputProps={{ maxLength: 50 }}
																		InputLabelProps={{
																			shrink: true,
																		}}
																		InputProps={{ 'aria-label': t('growthDevelopment'), disableUnderline: true }}
																	/>
																	<Typography variant='h6' className='input-label-pad'>
																		{t('charactersRemaining')}: {getRemainingCharacter(section?.name || '', 50)}
																	</Typography>
																</Box>
															) : (
																<></>
															)}
														</Box>
														<Box className='assessment-section-des'>
															{!section?.isDescriptionEditable ? (
																<Box
																	className='title-read-mode'
																	onClick={(e: any) => handleEditSectionDescription(e, section, indexVal)}
																>
																	<Typography variant='h5'>{section?.description || ''}</Typography>
																</Box>
															) : (
																<></>
															)}
															{section?.isDescriptionEditable ? (
																<Box className='title-edit-mode'>
																	<TextField
																		id='section-des'
																		className='helperText-bottom'
																		maxRows={3}
																		multiline
																		placeholder={t(
																			`Description - E.g. Reflection on users' growth and development/company values since their last assessment`
																		)}
																		value={section?.description || ''}
																		// name={t('sectionDes')}
																		error={section?.isSectionDescriptionError || false}
																		helperText={
																			section?.isSectionDescriptionError && section?.sectionDescriptionErrorMessage ? (
																				<>
																					<ErrorIcon /> {section?.sectionDescriptionErrorMessage || ''}
																				</>
																			) : null
																		}
																		onChange={(e: any) => handleFormSectionDescriptionChange(e, section)}
																		inputProps={{ maxLength: 50 }}
																		InputLabelProps={{
																			shrink: true,
																		}}
																		InputProps={{ 'aria-label': t('sectionDes'), disableUnderline: true }}
																	/>
																	<Typography variant='h6' className='input-label-pad'>
																		{t('charactersRemaining')}: {getRemainingCharacter(section?.description || '', 50)}
																	</Typography>
																</Box>
															) : (
																<></>
															)}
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
								);
							}
						)
					) : (
						<></>
					)}

					{/* assessment section start */}

					{/* assessment form action */}
					<Box className='add-assessment-action'>
						<Box className='dot-wrap'>
							<OKRButton className={'btn-link btn-preview'} id={'btn-preview'} text={t('preview')} />
						</Box>
						<OKRButton disabled={loader} className={'btn-link'} id={'btn-save-draft'} text={t('saveAsDraft')} />
						<OKRButton disabled={loader} className={'btn-primary'} id={'btn-publish'} text={t('submit')} />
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
